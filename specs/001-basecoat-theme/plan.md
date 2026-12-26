# Implementation Plan: Basecoat theme for starlette-admin

**Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md) | **Research**: [research.md](./research.md)

## Summary

A theme class with its own shell and login page. All other pages are core's. The styles of Basecoat are compiled and moved
to core's class names; two files that are shared with the sister themes supply the structure below them.

## Technical Context

- **Language**: Python 3.11 to 3.15; plain JavaScript for the shell; Node.js only for the build
- **Dependency**: starlette-admin 1.0.5 or later, below 1.1
- **Vendored**: basecoat-css 1.5.2, Lucide 1.96, colour scales of Tailwind CSS 4.3
- **Tests**: pytest with pytest-xdist, Playwright and axe for the browsers, nox for the versions of Python

## Structure

```text
src/starlette_admin_basecoat/
├── theme.py, classes.py, icons.py   # what starlette-admin asks a theme for
├── domain/                          # options to tokens, colours; plain Python
├── templates/                       # base, layout, login, error, menu
└── static/                          # styles, scripts
frontend/                            # the build: styles, icons, colour scales, licences
example/                             # an application with every page, field and widget
scripts/                             # screenshots, class coverage, release
tests/                               # unit, pages, browser
```

## Pull Requests

1. Example application and screenshots, with core's own theme as the baseline
2. The build of the assets
3. Theme class, shell and login page
4. Compatibility styles
5. Widgets and fields
6. Options, colours and the eight styles
7. Browser tests
8. Every Python, the lowest versions and the wheel, with nox
9. Documentation
10. Release workflow and skills
