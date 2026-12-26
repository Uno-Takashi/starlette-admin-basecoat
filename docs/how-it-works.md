# How it works

The pages of starlette-admin are written for [Tabler](https://tabler.io/), which builds on Bootstrap. This theme does not
copy them:

- **The shell, the login page and the error page** are templates of the theme.
- **All other pages** are those of starlette-admin. Their markup, and so the markup of plugins, keeps Tabler's class
  names.
- **Tabler's script stays.** Menus, dialogs and tooltips work as before. Its stylesheets are left out.

An update of starlette-admin therefore reaches the pages without a change here, as long as it uses class names that
have a style. A test finds new ones.

## Basecoat's rules on Tabler's markup

Basecoat and Tabler share thirteen class names and mean different things by them. A `btn` without a variant is filled in
Basecoat and quiet in Tabler; a `dropdown-menu` is the box around button and menu in one and the menu in the other.
Variants are attributes in Basecoat (`data-variant="primary"`) and classes in Tabler (`btn-primary`).

So Basecoat's names never reach the page. The build compiles each style with Tailwind CSS and moves its rules to the class
names of starlette-admin. [class-map.mjs](../frontend/class-map.mjs) is the one table for this:

```js
{ from: ".btn[data-variant='primary']", to: '.btn.btn-primary' },
{ from: '.dialog > *', to: '.modal-content', only: SURFACE },
```

What the table does not name is dropped. An entry that matches nothing in a style stops the build, so an update of
Basecoat cannot lose a rule without a sign. The other ways that were considered are in
[research.md](../specs/001-basecoat-theme/research.md).

## The files

| File | What it is | Layer |
|---|---|---|
| `styles/*.css` | The eight styles of Basecoat, built. A page loads one | `theme`, `base`, `basecoat` |
| `tokens.css` | Colours that Basecoat does not have, and its tokens under the names of Tabler | none |
| `tabler-compat.css` | The class names of Tabler and Bootstrap that Basecoat has nothing for | `compat`, `compat-utilities` |
| `colors.css` | The names of colours and buttons that the documentation of starlette-admin offers for widgets and actions | `compat`, `compat-utilities` |
| `theme.css` | The shell, the login page, and where Basecoat meets the markup of starlette-admin | `base`, `compat`, `basecoat`, `admin` |
| `lucide.css` | The icons, built | `base` |
| `widgets-compat.css` | Select2, flatpickr, the JSON viewer and editor, ApexCharts, TinyMCE | none |

From weak to strong the layers are `theme`, `base`, `compat`, `basecoat`, `compat-utilities`, `admin`. The utilities, such
as `p-0`, win over a component. The stylesheets of the widgets are in no layer, so the rules for them are in none either
and come last.

`tabler-compat.css` and `widgets-compat.css` know nothing of Basecoat and are shared with other themes. See
[shared-files.md](shared-files.md).
