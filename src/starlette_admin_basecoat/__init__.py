"""Basecoat theme for starlette-admin."""

__version__ = "1.0.0"

from .classes import BasecoatClasses
from .domain.errors import ThemeError
from .icons import BasecoatIcons
from .theme import BasecoatConfig, BasecoatTheme

__all__ = ["BasecoatClasses", "BasecoatConfig", "BasecoatIcons", "BasecoatTheme", "ThemeError"]
