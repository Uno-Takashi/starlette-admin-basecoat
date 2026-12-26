# Feature Specification: Basecoat theme for starlette-admin

**Feature Branch**: `001-basecoat-theme` | **Created**: 2026-12-26 | **Status**: In progress

**Input**: "A theme for starlette-admin in the design of Basecoat."

## User Scenarios & Testing

### User Story 1 - A themed admin with one argument (Priority: P1)

A developer passes `theme=BasecoatTheme()` to `Admin`, and every page looks like Basecoat.

**Independent Test**: open every page, field and widget of core in an application that has no other change.

1. **Given** views without own templates, **When** the theme is set, **Then** login, home, list, create, edit, detail,
   import, error and dashboard pages render in the design of Basecoat and keep working.
2. **Given** a visitor whose system prefers dark mode, **When** a page loads, **Then** it is dark from the first paint.
   The visitor can choose another scheme, and the choice is remembered.
3. **Given** a narrow screen, **When** a page loads, **Then** the menu opens from a button, and the page does not scroll
   sideways.

### User Story 2 - The look of the team (Priority: P2)

A developer chooses one of the eight styles of Basecoat, an accent colour, a grey and a corner radius.

**Independent Test**: set each option and compare the pages.

1. **Given** `style="lyra"`, **When** a page loads, **Then** buttons, fields, cards, tables and dialogs have the sizes and
   corners of that style.
2. **Given** `accent="teal"`, **When** a page loads, **Then** buttons and links use it in both modes, with readable text.
3. **Given** a value that is not a colour, **When** the theme is created, **Then** it raises an error that names the value.

### User Story 3 - Existing extensions keep working (Priority: P2)

Plugins, fields and custom views that were written for core's own theme are usable.

**Independent Test**: a page with the class names of core that no template of core uses together.

### Edge Cases

- JavaScript is switched off: on a wide window the menu and the forms are usable. On a phone the menu needs it.
- An icon of FontAwesome in a view is still shown.
- The wheel is installed without Node.js.

## Requirements

- **FR-001**: Every template block of core's `base.html`, `layout.html` and `login.html` stays available.
- **FR-002**: Core's stylesheets of Tabler are not loaded. Tabler's script is.
- **FR-003**: All 41 icons of core are icons of Lucide.
- **FR-004**: Options: `style`, `accent`, `base`, `radius`, `tokens`, `color_scheme`.
- **FR-005**: No file is loaded from another server, except those that core loads itself.

## Success Criteria

- **SC-001**: Every page, field and widget template of core 1.0.5 was looked at in both modes in three browser engines.
- **SC-002**: axe reports no rule or element that it does not report in core's own theme.
- **SC-003**: The eight styles use one table of class names, without a rule for a single style.
- **SC-004**: CI finishes within five minutes.

## Out of Scope

Languages written from right to left (core has none), and the markup of Basecoat inside own templates.
