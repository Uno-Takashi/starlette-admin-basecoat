# Limits

## What still looks different from Basecoat

| | Why |
|---|---|
| Names in a cell with several relations have the space before the comma | The markup of starlette-admin |
| Icons of Font Awesome, which a view can still use, are a little heavier than those of Lucide | Two sets of icons |
| The bar of the JSON editor is dark in light mode | Its icons are white pictures |
| Charts have the colours of ApexCharts, unless the application sets others | starlette-admin gives the theme no say in them |
| Links in an open TinyMCE editor stay light blue after a switch from dark to light mode, until the page is loaded again | The text of the editor is a page of its own |
| Basecoat's font, Geist, is only used where the computer has it | No file comes from another server. An own stylesheet can bring a font and set `--font-sans` |

## What is not included

| Not included | Instead |
|---|---|
| Basecoat's own markup in templates, such as `data-variant` | The class names of starlette-admin, see [Installation](installation.md#own-templates) |
| Class names of Tabler and Bootstrap that starlette-admin does not use itself | An own stylesheet |
| A colour for every name of Tabler on a `badge` | `primary`, `success`, `info`, `warning` and `danger` have one, after `bg-` and after `text-bg-`. The others, such as `bg-green`, are shown as a grey badge |
| Styles for plugins | They work with the general styles as far as they use the class names of starlette-admin. None was tested |
| Languages that are written from right to left | starlette-admin has none and never sets `dir`. Not tested |
| A strict Content Security Policy | starlette-admin itself has scripts and styles in its pages |
| Pages without JavaScript | starlette-admin needs it. On a phone the menu needs it, too |

## What comes from starlette-admin

These are the same with its own theme:

- TinyMCE is loaded from cdn.jsdelivr.net, when a page has such a field.
- The fields for dates have no translation into traditional Chinese. The browser reports a missing file.
- axe finds faults in the markup of lists, forms and widgets, such as fields of Select2 and flatpickr without a name.
  The tests make sure that the theme adds none.

The theme is tested with starlette-admin 1.0.5. A later version can bring markup that the theme has no style for yet: such
parts work, and look plain.

Browsers older than those in [Installation](installation.md#requirements) are not supported.
