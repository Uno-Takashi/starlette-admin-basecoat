# Research: Basecoat theme for starlette-admin

Read on 2026-12-26: starlette-admin 1.0.5, basecoat-css 1.5.2, Tabler 1.4.

## R1. Two frameworks with the same class names

Thirteen class names mean something in both: `active`, `alert`, `avatar`, `badge`, `breadcrumb`, `btn`, `card`,
`card-title`, `dropdown-menu`, `empty`, `input-group`, `popover`, `table`. The markup behind them differs. A
`dropdown-menu` is the menu itself in Tabler, and the box around button and menu in Basecoat. Variants are classes in
Tabler (`btn-primary`) and attributes in Basecoat (`data-variant="primary"`), which a `ClassMap` cannot set. A `btn`
without a variant is quiet in Tabler and filled in Basecoat.

**Decision**: the class names of Basecoat never reach the page. The build compiles each style of Basecoat with Tailwind,
moves its rules to the class names of core with one table (`frontend/class-map.mjs`), and drops the rest.

| Basecoat | Core |
|---|---|
| `.btn[data-variant='outline']` | `.btn` |
| `.btn[data-variant='primary']` | `.btn-primary` |
| `.input` | `.form-control` |
| `.dropdown-menu > [data-popover]` | `.dropdown-menu` |
| `.dialog > *` | `.modal-content` |

**Rationale**: the eight styles have 224 selectors in common, so one table is enough for all of them. Heights, paddings,
corners, shadows and focus rings are then those of Basecoat, and not a copy that was written by hand.

**Alternatives considered**:

- *Cascade layers*, Basecoat below the compatibility styles. A layer only decides between two values of one property.
  Everything that the upper layer does not set would leak: `overflow` of a card, `inline-flex` of an input group, the
  height of a badge, and a different set for each style.
- *Scoping* Basecoat to the shell and the login page. Core's pages would then have the colours of Basecoat, but not its
  sizes, and the eight styles would look the same there.
- *A copy of core's templates* with Basecoat's markup. All of them would have to follow every release of core, and
  plugins that use Tabler's class names would stay without a style.

## R2. Layers

`theme, base, compat, basecoat, compat-utilities, admin`, from weak to strong.

- `compat` has the structure that Tabler's scripts and core's templates need, from the shared file.
- `basecoat` has the rules that the build moved.
- `compat-utilities` has `mb-0`, `p-2` and the like. They have to win over a component.
- `admin` has the shell and what neither of the two knows.

## R3. Scripts

Tabler's script stays, because core opens menus and dialogs through it. From Basecoat only the script of the sidebar is
used. It handles focus, `inert` and the drawer on narrow screens.

## R4. Icons

Core draws icons as `<i class="...">`. A stylesheet with one mask for each icon needs no change of a template. The
icons that core and the theme name are included, and those of `frontend/icons.txt` for applications.
