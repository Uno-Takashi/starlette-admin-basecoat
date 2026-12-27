# Options

```python
from starlette_admin_basecoat import BasecoatTheme

theme = BasecoatTheme(
    style="nova",
    accent="teal",
    base="slate",
    radius="0.5rem",
    tokens={"light": {"primary": "#0f766e"}},
    color_scheme="auto",
)
```

| Option | Meaning |
|---|---|
| `style` | One of the eight styles of Basecoat, `"vega"` by default |
| `accent` | The colour of buttons, links and marks: a name from the list below |
| `base` | The colour of backgrounds, text and borders: a name from the list, usually a grey |
| `radius` | The corners, as a CSS length: `"0"`, `"6px"`, `"0.5rem"` |
| `tokens` | Single tokens for `"light"` and `"dark"`. They win over `accent` and `base` |
| `color_scheme` | `"auto"`: each user chooses between light, dark and the system. `"light"` or `"dark"`: fixed, without the menu |

Without options the theme has the style and the colours that Basecoat has by default. A value that is not known, or not
safe in a stylesheet, raises a `ThemeError` when the application starts.

## Styles

A style sets sizes, spaces, corners and shadows. The colours are the same in all of them.

| Style | |
|---|---|
| `vega` | The well-known look of shadcn/ui |
| `nova` | Like vega, with less space |
| `maia` | Round and roomy, with filled fields |
| `lyra` | Square, with small text |
| `mira` | The most compact one |
| `luma` | Round, with fields that have no border |
| `sera` | Square, with capital letters and fields on a line |
| `rhea` | Like luma, with less space |

`radius` changes the corners of the styles that have round ones. The corners of `lyra` and `sera` stay square.

## Colours

The names are those of Tailwind CSS: `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `emerald`, `teal`, `cyan`,
`sky`, `blue`, `indigo`, `violet`, `purple`, `fuchsia`, `pink`, `rose`, and the greys `slate`, `gray`, `zinc`,
`neutral`, `stone`, `mauve`, `olive`, `mist` and `taupe`.

An accent uses step 600 of its scale in light mode and step 500 in dark mode. The text on it becomes light or dark,
whichever has a contrast of at least 4.5:1. Links, and buttons under the pointer, take another step where the accent alone
cannot be read well enough.

With a colour as the base, texts and links can be read as well. The red of an error or the green of a success may not
stand out enough there, so a grey is the better choice.

## Tokens

The tokens are the CSS variables of [Basecoat](https://basecoatui.com/customization/), without the two dashes:
`background`, `foreground`, `card`, `card-foreground`, `popover`, `popover-foreground`, `primary`, `primary-foreground`,
`secondary`, `secondary-foreground`, `muted`, `muted-foreground`, `accent`, `accent-foreground`, `destructive`,
`border`, `input`, `ring`, `sidebar`, `sidebar-foreground`, `sidebar-primary`, `sidebar-primary-foreground`,
`sidebar-accent`, `sidebar-accent-foreground`, `sidebar-border` and `sidebar-ring`. The theme adds `destructive-text`,
`success`, `warning`, `info`, `link` and `primary-hover`, the colour of a filled button under the pointer.

A value is a colour with a name such as `teal`, a hexadecimal one, a `var()` without a fallback, or numbers in `rgb()`,
`hsl()`, `hwb()`, `lab()`, `lch()`, `oklab()`, `oklch()` or `color()`. Anything else, such as `color-mix()` or
`light-dark()`, raises a `ThemeError`.

In an own stylesheet they are `var(--primary)` and so on. The theme does not check whether text can be read on a colour
that is set this way, and a name that is not in this list raises no error.

## Icons

The theme draws the icons of starlette-admin with [Lucide](https://lucide.dev/icons/). For your views, about 130 of
them have a class:

```python
admin.add_view(ModelView(Book, icon="lu lu-book"))
```

The names are in [icons.txt](../frontend/icons.txt). Font Awesome, which starlette-admin brings along, still works:
`icon="fa fa-users"`.

To change single icons of starlette-admin, subclass the icon set:

```python
from starlette_admin_basecoat import BasecoatIcons, BasecoatTheme


class ShopIcons(BasecoatIcons):
    icons = {**BasecoatIcons.icons, "list.new": "lu lu-package"}


class ShopTheme(BasecoatTheme):
    def get_icon_set(self):
        return ShopIcons()
```

`BasecoatClasses`, the class names for buttons, tables and dialogs, can be changed in the same way with `get_class_map`.
