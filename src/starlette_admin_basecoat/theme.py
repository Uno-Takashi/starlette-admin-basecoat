"""`BasecoatTheme`: the theme passed to `Admin(theme=...)`.

It replaces the shell and the login page, and keeps every other core template. Those are written for Tabler, so
Tabler's scripts stay. `css/styles/` has Basecoat's rules for the class names of these templates, and
`css/tabler-compat.css` those that Basecoat has nothing for.
"""

from __future__ import annotations

from collections.abc import Mapping
from dataclasses import dataclass
from typing import Any, Literal, get_args

from markupsafe import Markup
from starlette.requests import Request
from starlette_admin.theme import BaseTheme, ClassMap, IconSet

from . import __version__
from .classes import BasecoatClasses
from .domain.errors import ThemeError
from .domain.theme import build_theme, render_css
from .icons import BasecoatIcons

Style = Literal["vega", "nova", "maia", "lyra", "mira", "luma", "sera", "rhea"]
ColorScheme = Literal["auto", "light", "dark"]


@dataclass(frozen=True)
class BasecoatConfig:
    """What the templates read through the `theme_config` global."""

    style: Style
    color_scheme: ColorScheme
    css: Markup
    version: str = __version__
    """Part of the addresses of the files, so that browsers load them again after an update."""


class BasecoatTheme(BaseTheme):
    """starlette-admin in the design of Basecoat."""

    name = "basecoat"
    package = "starlette_admin_basecoat"

    def __init__(
        self,
        *,
        style: Style = "vega",
        accent: str | None = None,
        base: str | None = None,
        radius: str | None = None,
        tokens: Mapping[str, Mapping[str, object]] | None = None,
        color_scheme: ColorScheme = "auto",
    ) -> None:
        """All options are optional; without any the theme looks like Basecoat itself.

        Args:
            style: One of the eight styles of Basecoat: spacing, sizes, corners and shadows.
            accent: Name of a Tailwind colour for buttons and links, such as `"teal"`.
            base: Name of a Tailwind grey for backgrounds, text and borders, such as `"slate"`.
            radius: Corner radius as a CSS length.
            tokens: Single Basecoat tokens per mode, such as `{"light": {"primary": "#0f766e"}}`.
            color_scheme: `"auto"` lets each user choose; the others are fixed.

        Raises:
            ThemeError: An option has a value that is not known or not safe in a stylesheet.
        """
        _check_choice("style", style, get_args(Style))
        _check_choice("color_scheme", color_scheme, get_args(ColorScheme))
        # `render_css` only writes values that `build_theme` has checked, so they cannot close the <style>.
        css = Markup(render_css(build_theme(accent=accent, base=base, radius=radius, tokens=tokens)))  # noqa: S704
        self.config = BasecoatConfig(style=style, color_scheme=color_scheme, css=css)

    def get_icon_set(self) -> IconSet:
        return BasecoatIcons()

    def get_class_map(self) -> ClassMap:
        return BasecoatClasses()

    def html_attrs(self, request: Request) -> dict[str, str]:
        if self.config.color_scheme == "auto":
            return {}
        return {"data-forced-theme": self.config.color_scheme}

    def template_globals(self) -> dict[str, Any]:
        return {"theme_config": self.config}


def _check_choice(option: str, value: str, choices: tuple[str, ...]) -> None:
    if value not in choices:
        raise ThemeError(f"{option} must be one of {', '.join(choices)}, not {value!r}.")
