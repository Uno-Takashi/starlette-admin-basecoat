# starlette-admin-basecoat Constitution

## Core Principles

### I. starlette-admin Stays starlette-admin

The theme restyles `starlette_admin`; it does not replace it. It has its own shell and login page and keeps every other
template of core, together with their blocks, ids, `data-sa-*` hooks and scripts. A view that knows nothing about the
theme MUST render correctly in it.

### II. Basecoat Decides the Look

Colours, sizes, borders and states come from the compiled styles of Basecoat, and all of its styles work. Rules are only
written by hand for what Basecoat does not have. Colours always come from tokens, so options and dark mode keep working.

### III. Shared Files Stay Shared

`tabler-compat.css` and `widgets-compat.css` belong to a family of themes. They read only `--tblr-*` tokens. What only
this theme needs goes into its own files, and every change to a shared file is written down in `docs/shared-files.md`.

### IV. Looked At, Not Only Tested

A page is finished when it was looked at in light and dark mode in Chromium, Firefox and WebKit. A change of the look has
pictures in its pull request.

### V. Accessible

axe reports nothing in this theme that it does not report in core's own theme.

### VI. Safe Values

Options become CSS only after they were checked, so that no value can leave the stylesheet.

## Technology Constraints

- Runtime dependency: starlette-admin only. Node.js is a development tool; compiled assets ship inside the wheel.
- Third-party assets are vendored at pinned versions, with their licences in `THIRD_PARTY_NOTICES.md`.

## Development Workflow

- Work happens in the Dev Container. Specifications live in `specs/` (Spec Kit).
- Every change is a small pull request with one topic. It is merged when CI is green.
- One responsibility per function. Comments are short and explain why, not what was changed.
- CI runs on Linux and stays short: lint, the tests on one Python, and the browser tests in Chromium, Firefox and WebKit.

## Governance

This constitution takes precedence over other conventions in the repository. Amendments are made in this file with a
version bump (major: a principle is removed or redefined; minor: one is added; patch: wording).

**Version**: 1.0.1 | **Ratified**: 2026-12-26 | **Last Amended**: 2026-12-27
