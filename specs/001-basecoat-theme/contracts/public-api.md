# Contract: Public API

Anything not listed here is internal and may change.

```python
from starlette_admin_basecoat import BasecoatTheme

Admin(engine, theme=BasecoatTheme(style="vega", accent="teal", base="slate", radius="0.5rem"))
```

## `BasecoatTheme`, keyword arguments only

| Option | Type | Default | Meaning |
|---|---|---|---|
| `style` | `"vega"`, `"nova"`, `"maia"`, `"lyra"`, `"mira"`, `"luma"`, `"sera"`, `"rhea"` | `"vega"` | Style of Basecoat |
| `accent` | `str` | none | Tailwind colour for buttons, links and focus rings |
| `base` | `str` | none | Tailwind grey for backgrounds, text and borders |
| `radius` | `str` | that of the style | Corner radius as a CSS length |
| `tokens` | `{"light": {...}, "dark": {...}}` | none | Single tokens of Basecoat |
| `color_scheme` | `"auto"`, `"light"`, `"dark"` | `"auto"` | With `"auto"` each user chooses |

A wrong value raises `ThemeError`, a `ValueError`.

## For subclasses

`BasecoatClasses` (class map) and `BasecoatIcons` (icon set), returned by `get_class_map()` and `get_icon_set()`.

## Templates

The blocks of core's `base.html`, `layout.html` and `login.html` keep their names and their purpose.
