# The files that several themes share

`static/css/tabler-compat.css` styles the templates of starlette-admin without Tabler's stylesheet. It comes from
[starlette-admin-oat](https://github.com/Uno-Takashi/starlette-admin-oat) and knows nothing of Basecoat: all its values
are `--tblr-*` tokens, which `static/css/tokens.css` defines. What only Basecoat needs is in `static/css/theme.css`.

These are all the changes that this theme made to it. Each one also works for a theme that uses the file as it was.

| File | Change | Reason |
|---|---|---|
| `tabler-compat.css` | The utilities (`.mb-0`, `.p-2`, `.d-flex` ...) are in a layer of their own, `compat-utilities`, after `compat` | A theme with rules for the components puts them between the two. In one layer the theme would win over the utilities, and `card-body p-0` would have a padding |
| `tabler-compat.css` | The rules for icons in `.btn` and `.dropdown-item` moved into the new layer | They have to win over `.me-2` on the icon |

A theme that does not name `compat-utilities` in its own order of layers gets it right after `compat`, because the file
declares the two in this order.
