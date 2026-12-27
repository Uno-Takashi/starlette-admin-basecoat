# starlette-admin-basecoat

[![CI](https://github.com/Uno-Takashi/starlette-admin-basecoat/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Uno-Takashi/starlette-admin-basecoat/actions/workflows/ci.yml?query=branch%3Amain)
[![PyPI](https://img.shields.io/pypi/v/starlette-admin-basecoat)](https://pypi.org/project/starlette-admin-basecoat/)
[![Coverage](https://img.shields.io/endpoint?url=https://uno-takashi.github.io/starlette-admin-basecoat/coverage/badge.json)](https://uno-takashi.github.io/starlette-admin-basecoat/coverage/)

A theme for [starlette-admin](https://github.com/jowilf/starlette-admin), the admin of Starlette and FastAPI
applications, in the design of [Basecoat](https://basecoatui.com), which brings the looks of shadcn/ui to plain HTML.

**Works in Chrome, Firefox and Safari.** The browser tests run in the engines of all three.

![A list with a menu for each row](docs/images/list.png)

- **Nothing to rewrite.** Views, fields, actions, widgets and plugins stay as they are. The theme is one argument.
- **Eight styles.** All those of Basecoat: vega, nova, maia, lyra, mira, luma, sera and rhea.
- **starlette-admin only.** No other Python dependency, and no Node.js in your project: the stylesheets are in the package.
- **Light and dark.** The page follows the system, and each user can choose. It has its colours before it is drawn.
- **Light to load.** The stylesheets of Tabler are left out. Those of the theme are about 30 kB compressed, and no font
  comes from another server.
- **Eight languages.** All those of starlette-admin: English, Chinese (simplified and traditional), French, German,
  Portuguese, Russian and Turkish.
- **Tested versions.** starlette-admin 1.0.5 on Python 3.11 to 3.15.

**[Look at the preview](https://uno-takashi.github.io/starlette-admin-basecoat/)**: the example as static pages, in all
languages, light and dark. Saving and running actions need a server, so they do nothing there.

## Installation

```bash
pip install starlette-admin-basecoat
```

Give the theme to the admin:

```python
from fastapi import FastAPI
from starlette_admin.contrib.sqla import Admin, ModelView

from starlette_admin_basecoat import BasecoatTheme

app = FastAPI()
admin = Admin(engine, title="Bookshop", secret_key=SECRET_KEY, theme=BasecoatTheme())
admin.add_view(ModelView(Book, icon="lu lu-book"))
admin.mount_to(app)
```

That is all. The style and the colours are options:

```python
theme = BasecoatTheme(style="nova", accent="teal", base="slate", radius="0.5rem")
```

![The eight styles](docs/images/styles.png)

## What is in it

| | |
|---|---|
| **Look** | Basecoat's design on every page: lists, forms, details, dialogs, imports, the login and error pages |
| **Shell** | Basecoat's sidebar, a drawer on phones, menus for the user, the language, the time zone and the colours |
| **Fields** | All fields of starlette-admin, with Select2, flatpickr, TinyMCE and the JSON editor in the same style |
| **Dashboards** | All widgets of starlette-admin, such as figures, tables, tabs and charts |
| **Colours** | The 26 colours of Tailwind CSS by name, with text that can be read on them. Or single tokens |
| **Icons** | [Lucide](https://lucide.dev/), as `lu lu-NAME` also for your views. Font Awesome still works |

![A dashboard](docs/images/dashboard.png)

![A form in dark mode](docs/images/form-dark.png)

## Documentation

- [Installation](docs/installation.md): requirements, plugins and own templates
- [Options](docs/options.md): styles, colours, icons, colour scheme
- [How it works](docs/how-it-works.md): how Basecoat's rules get to the pages of starlette-admin
- [Limits](docs/limits.md): what looks different or is not included
- [Development](docs/development.md): the Dev Container, tests, architecture
- [Changelog](CHANGELOG.md)

## Licence

MIT. Basecoat, Lucide and parts of Tailwind CSS are included; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). This
project is not connected with Basecoat or starlette-admin.
