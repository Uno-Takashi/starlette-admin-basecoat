# Changelog

The format follows [Keep a Changelog](https://keepachangelog.com/), the versions follow
[Semantic Versioning](https://semver.org/). Only a major version changes what the
[public interface](https://github.com/Uno-Takashi/starlette-admin-basecoat/blob/main/specs/001-basecoat-theme/contracts/public-api.md)
promises.

## Unreleased

### Changed

- The files of the theme are in a folder of their own, `static/starlette_admin_basecoat/`. A `css/theme.css` in the
  `static_dir` of an application does not replace the theme's any more

### Fixed

- The menu for the colour scheme also works in browsers that refuse to store the choice. It then lasts until the next
  page
- The menu shows the colour scheme that was chosen in another window, and a page that the browser kept ("Back") is up
  to date again
- On a phone the menu stays closed when the window was wider in between
- A page on paper has no empty column for the menu, and a page with the dark scheme prints dark text on white
- Icons, switches, badges and filled buttons are printed, and icons, checkboxes and switches can be seen in the
  contrast themes of a system ("forced colours")

## 0.1.0 (2026-12-26)

The first version.

- Theme for all pages of starlette-admin 1.0.5, on Basecoat 1.5.2, light and dark
- The eight styles of Basecoat
- Python 3.11 to 3.15
- Chrome, Firefox and Safari
- Options for the accent and base colours, the corner radius, single tokens and a fixed colour scheme
- Lucide icons, also for the menu of an application
- All languages of starlette-admin
