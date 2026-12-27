# Changelog

The format follows [Keep a Changelog](https://keepachangelog.com/), the versions follow
[Semantic Versioning](https://semver.org/). Only a major version changes what the
[public interface](https://github.com/Uno-Takashi/starlette-admin-basecoat/blob/main/specs/001-basecoat-theme/contracts/public-api.md)
promises.

## 1.0.0 (2026-12-27)

### Changed

- The files of the theme are in a folder of their own, `static/starlette_admin_basecoat/`. A `css/theme.css` in the
  `static_dir` of an application does not replace the theme's any more. To replace it on purpose, put the file at
  `starlette_admin_basecoat/css/theme.css` in that folder
- Every version of starlette-admin 1 from 1.0.5 is accepted, not only 1.0
- An error about an option says which one it is, such as `tokens['light']['card']: 'blu' is not a CSS colour.`

### Fixed

- The menu for the colour scheme also works in browsers that refuse to store the choice. It then lasts until the next
  page
- The menu shows the colour scheme that was chosen in another window, and a page that the browser kept ("Back") is up
  to date again
- On a phone the menu stays closed when the window was wider in between, and the Tab key no longer stops at a closed
  group
- A page on paper has no empty column for the menu, and a page with the dark scheme prints dark text on white
- Icons, switches, badges and filled buttons are printed, and icons, checkboxes and switches can be seen in the
  contrast themes of a system ("forced colours")
- Several `StatWidget`s with charts stay in one row, also after the window became smaller. On a phone two share a row
- `StatWidget(color=…)` and the classes `text-…` take all colour names of Tabler, such as `azure` and `purple`, and
  `secondary`. `btn-info`, `btn-warning` and the buttons `btn-outline-…` have a style
- The small chart of a `StatWidget` has the colour of its text in every notation, and follows the colour scheme
- Titles of the axes, rings and heat maps of a chart can be read on a dark page
- Disabled links of the pages of a list look disabled
- The search field of a detail page is no longer covered by its icon, and the hint in a field for several values is
  darker
- The link "Skip to main content" is no longer behind the sidebar
- With a light accent such as `lime` or `amber`, links can be read in the light scheme, and the text of a button under
  the pointer with every accent
- With a colour such as `yellow` as the base, quiet text can be read
- A wrong number in a colour, a word that is no colour, `None` and other wrong types in `tokens` raise a `ThemeError`
- The text of the button "Delete" can be read better in the dark scheme
- The menus and dialogs of TinyMCE and of the JSON editor have the colours of the page
- The button that closes a dialog or a message shows the keyboard focus
- A page no longer glides to a link on it when the system asks for less motion
- With a colour as the base, the names of the tabs that are not open can be read in the light scheme
- In the contrast themes of a system, the current entry of the menu, the current page and tab, the marked entry of a
  list and the chosen day of a calendar can be told, and the icons of the JSON editor and the arrow of a group in the
  menu can be seen. Cards, open menus and dialogs have an edge. Every control shows the keyboard focus, and the entries
  of a menu no longer look as if each one had it
- The search field of the JSON editor shows the keyboard focus
- In a narrow window the page numbers of a list, long buttons of a form and the names of language and time zone in the
  top bar no longer run out of the card or the page. The names are hidden below 1024 px, and a title that is too long
  ends with "…"
- The links "First" and "Last" below a list are as wide as their words in every language
- A `badge` of an own page has a colour with `bg-success`, `bg-info`, `bg-warning`, `bg-danger`, `text-bg-info` and
  `text-bg-warning` too
- `btn-info` and `btn-warning` have the pale background of `btn-success`, and the three change under the pointer
- In the style `sera`, the number of filters, the numbers of a sorting and the mark of a `ColorField` can be seen
- Undo and Redo of TinyMCE are pale while there is nothing to undo
- The text in the search field of a list looks like that of the other fields, also in the style `sera`
- A text in the block `sidebar_footer` has the size and the edge of the menu
- On a phone a screen reader no longer goes on into the page behind the open menu
- A `badge` with a name of Tabler that has no colour here, such as `bg-secondary` or `bg-green`, can also be read with
  `text-white`, and `text-white` on a background of your own is white in the dark scheme too
- Tabs that go on in a second line in a narrow window no longer lie on the fields or the card below them
- The arrows that fold a JSON value in a list or on a detail page can be seen in the light scheme too, and show the
  keyboard focus
- A heading cell and a `btn` of an own page have a colour with `bg-success`, `bg-info`, `bg-warning` and `bg-danger`,
  and their text can be read

## 0.1.0 (2026-12-26)

The first version.

- Theme for all pages of starlette-admin 1.0.5, on Basecoat 1.5.2, light and dark
- The eight styles of Basecoat
- Python 3.11 to 3.15
- Chrome, Firefox and Safari
- Options for the accent and base colours, the corner radius, single tokens and a fixed colour scheme
- Lucide icons, also for the menu of an application
- All languages of starlette-admin
