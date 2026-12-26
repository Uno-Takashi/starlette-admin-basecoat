# The files that several themes share

`tabler-compat.css` and `widgets-compat.css` style the templates of starlette-admin without Tabler's stylesheet. They
know nothing of Basecoat: all their values are `--tblr-*` tokens, which `tokens.css` defines. What only Basecoat needs is
in `theme.css`. Tests keep this up.

The same two files are in [starlette-admin-oat](https://github.com/Uno-Takashi/starlette-admin-oat) and
[starlette-admin-beercss](https://github.com/Uno-Takashi/starlette-admin-beercss), so a change of one belongs into all of them.

## For a theme on another library

- It defines every token that the files read without a fallback. `--tblr-control-height` and `--tblr-control-font-size`
  have one, for fields that are not 2.25rem high.
- `tabler-compat.css` has the layers `compat` and, for the utilities such as `mb-0` and `p-2`, `compat-utilities`. Rules
  for the components go between the two, so that `card-body p-0` has no padding. A theme that declares the order of its
  layers has to name both.
