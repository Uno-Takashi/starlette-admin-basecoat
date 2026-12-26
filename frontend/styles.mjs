// Compiles a style of Basecoat and moves its rules to the class names of core, as class-map.mjs says.
import { compile } from '@tailwindcss/node';
import postcss from 'postcss';
import { CLASS_MAP, REST_MAP } from './class-map.mjs';

export const STYLES = ['vega', 'nova', 'maia', 'lyra', 'mira', 'luma', 'sera', 'rhea'];

// From weak to strong. What each one is for: specs/001-basecoat-theme/research.md, R2.
const LAYERS = ['properties', 'theme', 'base', 'compat', 'basecoat', 'compat-utilities', 'admin'];

const squeeze = (selector) => selector.replaceAll('"', "'").replace(/\s+/g, ' ').trim();

// One selector per rule, without nesting: `visit` gets the at-rules around it, the selector and the declarations.
function walkFlat(container, visit, atRules = [], parent = null) {
  const own = [];
  const flush = () => {
    if (parent && own.length) visit(atRules, parent, own.splice(0));
  };
  for (const node of container.nodes ?? []) {
    if (node.type === 'decl') own.push(node);
    if (node.type === 'atrule' && node.nodes) {
      flush();
      walkFlat(node, visit, [...atRules, `@${node.name} ${node.params}`], parent);
    }
    if (node.type === 'rule') {
      flush();
      for (const selector of node.selectors.map(squeeze)) {
        const full = !parent ? selector : selector.includes('&') ? selector.replaceAll('&', parent) : `${parent} ${selector}`;
        walkFlat(node, visit, atRules, full);
      }
    }
  }
  flush();
}

// What follows a mapped name may be a state or an icon. Other parts of a component exist only in Basecoat's markup.
const STATE = /^(?:::?[\w-]+(?:\((?:[^()]|\([^()]*\))*\))?|\[aria-[^\]]+\])*$/;
const ICON = /^[\s>]*(?:> |\s)?svg(?![\w-])[^\s>]*$/;
const DARK = ':is(html.dark *)';
const fits = (rest, { deep, as }) => {
  if (as) return rest === '' || rest === DARK;
  return rest === '' || deep || (!rest.startsWith(':not([data-') && (STATE.test(rest) || ICON.test(rest)));
};

function targets(selector, used) {
  const candidates = CLASS_MAP.filter(({ from }) => selector.startsWith(from) && !/^[\w-]/.test(selector.slice(from.length)));
  const longest = Math.max(0, ...candidates.map(({ from }) => from.length));
  return candidates
    .filter(({ from }) => from.length === longest)
    .filter((entry) => fits(selector.slice(entry.from.length), entry))
    .map((entry) => {
      used.add(entry);
      if (entry.as) return { entry, selector: selector.endsWith(DARK) ? `${entry.to}.dark` : entry.to };
      const rest = REST_MAP.reduce((text, [from, to]) => text.replace(from, to), selector.slice(entry.from.length));
      return { entry, selector: `${entry.to}${rest}` };
    });
}

// `calc()` needs the unit.
const token = (prop, value) => ({ prop, value: value === '0' ? '0px' : value });

// Tailwind puts shadows and filters together from variables.
const PART_OF_SURFACE = /^--tw-(?:shadow|inset|ring|backdrop)/;

function choose(declarations, { only, drop = [], as = {} }) {
  const isChosen = ({ prop }) => {
    if (!only) return !drop.includes(prop);
    return only.includes(prop) || (only.includes('box-shadow') && PART_OF_SURFACE.test(prop));
  };
  return declarations
    .filter(isChosen)
    .map((node) => node.clone(as[node.prop] ? { ...token(as[node.prop], node.value), raws: {} } : { raws: {} }));
}

function append(root, atRules, selector, declarations) {
  const container = atRules.reduce((parent, header) => {
    const last = parent.last;
    if (last?.type === 'atrule' && `@${last.name} ${last.params}` === header) return last;
    const [, name, params] = header.match(/^@(\S+) (.*)$/s);
    const atRule = postcss.atRule({ name, params, nodes: [], raws: { between: ' ' } });
    parent.append(atRule);
    return atRule;
  }, root);
  const last = container.last;
  if (last?.type === 'rule' && last.selector === selector) last.append(declarations);
  else container.append(postcss.rule({ selector, nodes: declarations, raws: { between: ' ' } }));
}

// Basecoat imports some of its files twice. The last of two equal rules counts.
function dropRepeated(root) {
  const last = new Map();
  root.walkRules((rule) => {
    const headers = [];
    for (let parent = rule.parent; parent.type === 'atrule'; parent = parent.parent) headers.push(parent.params);
    const key = `${headers.join('|')}|${rule}`;
    last.get(key)?.remove();
    last.set(key, rule);
  });
}

function mapComponents(source, name) {
  const root = postcss.root();
  const used = new Set();
  walkFlat(source, (atRules, selector, declarations) => {
    if (!atRules[0]?.startsWith('@layer components')) return;
    for (const target of targets(selector, used)) {
      const chosen = choose(declarations, target.entry);
      if (chosen.length) append(root, ['@layer basecoat', ...atRules.slice(1)], target.selector, chosen);
    }
  });
  dropRepeated(root);
  const unused = CLASS_MAP.filter((entry) => !used.has(entry));
  if (unused.length) throw new Error(`Not in the style ${name}: ${unused.map(({ from }) => from).join(' | ')}`);
  return root;
}

// Tokens, the base layer and what Tailwind needs for its variables. The components come from `mapComponents`.
function dropComponents(source) {
  source.walkAtRules('layer', (node) => {
    if (!node.nodes || ['components', 'utilities'].includes(node.params)) node.remove();
  });
  source.walkComments((node) => node.remove());
}

// Variables, properties and animations that only the dropped components used.
function dropUnused(root) {
  const animated = root.toString();
  root.walkAtRules('keyframes', (node) => {
    if (!new RegExp(`animation[^;]*${node.params}`).test(animated)) node.remove();
  });
  for (let found = true; found; ) {
    found = false;
    const text = root.toString();
    const isRead = (name) => new RegExp(`var\\(${name}[,)\\s]`).test(text);
    root.walkAtRules('property', (node) => {
      if (!isRead(node.params)) found = Boolean(node.remove());
    });
    root.walkDecls(/^--(?:tw|text|container|color|animate|blur|leading|tracking|font-weight|ease|aspect|radius)-/, (node) => {
      if (!isRead(node.prop)) found = Boolean(node.remove());
    });
  }
}

function dropEmpty(root) {
  root.each(function visit(node) {
    node.each?.(visit);
    if (node.nodes?.length === 0) node.remove();
  });
}

export async function buildStyle(name, base) {
  const compiler = await compile(`@import "tailwindcss" source(none);\n@import "basecoat-css/${name}";\n`, {
    base,
    onDependency() {},
  });
  const root = postcss.parse(compiler.build([]));
  const components = mapComponents(root, name);
  dropComponents(root);
  root.append(components.nodes);
  dropUnused(root);
  dropEmpty(root);
  root.prepend(postcss.atRule({ name: 'layer', params: LAYERS.join(', ') }));
  return root.toString();
}
