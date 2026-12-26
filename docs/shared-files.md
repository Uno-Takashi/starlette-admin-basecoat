# The files that several themes share

`static/css/tabler-compat.css` and `static/css/widgets-compat.css` style the templates of starlette-admin without
Tabler's stylesheet. They come from
[starlette-admin-oat](https://github.com/Uno-Takashi/starlette-admin-oat) and know nothing of Basecoat: all their values
are `--tblr-*` tokens, which `static/css/tokens.css` defines. What only Basecoat needs is in `static/css/theme.css`.

These are all the changes that this theme made to them. Each one also works for a theme that uses the files as they were.

| File | Change | Reason |
|---|---|---|
| `tabler-compat.css` | The utilities (`.mb-0`, `.p-2`, `.d-flex` ...) are in a layer of their own, `compat-utilities`, after `compat` | A theme with rules for the components puts them between the two. In one layer the theme would win over the utilities, and `card-body p-0` would have a padding |
| `tabler-compat.css` | The rules for icons in `.btn` and `.dropdown-item` moved into the new layer | They have to win over `.me-2` on the icon |
| `widgets-compat.css` | Height and text size of a Select2 field are `var(--tblr-control-height, 2.25rem)` and `var(--tblr-control-font-size, 0.875rem)` | The styles of Basecoat have fields of 28 to 40 pixels with texts of 12 to 16, and a Select2 field stands next to them |

A theme that does not name `compat-utilities` in its own order of layers gets it right after `compat`, because the file
declares the two in this order.
