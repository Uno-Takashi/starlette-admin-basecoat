"""What this theme repeats of starlette-admin has to follow it. An update of starlette-admin shows up here first."""

import re
from pathlib import Path
from typing import get_args

import pytest
import starlette_admin
from class_coverage import KNOWN, literal_classes, uncovered
from starlette_admin.theme import CoreClasses, CoreIcons

import starlette_admin_basecoat
from starlette_admin_basecoat import BasecoatClasses, BasecoatIcons
from starlette_admin_basecoat.icons import LUCIDE
from starlette_admin_basecoat.theme import Style

CORE = Path(starlette_admin.__file__).parent / "templates"
THEME = Path(starlette_admin_basecoat.__file__).parent / "templates"


def blocks(file: Path) -> set[str]:
    return set(re.findall(r"\{%-? block (\w+)", file.read_text(encoding="utf-8")))


def class_names(stylesheet: str) -> set[str]:
    css = (THEME.parent / "static/starlette_admin_basecoat/css" / stylesheet).read_text(encoding="utf-8")
    without_texts = re.sub(r"/\*.*?\*/|\"[^\"]*\"|'[^']*'", "", css, flags=re.S)
    return set(re.findall(r"\.(-?[a-zA-Z_][\w-]*)", without_texts))


def test_every_core_icon_is_a_lucide_icon():
    assert CoreIcons.icons.keys() - LUCIDE.keys() == set()
    assert all(BasecoatIcons.icons[name].startswith("lu ") for name in CoreIcons.icons)


def test_class_roles_are_core_vocabulary():
    assert BasecoatClasses.classes.keys() - CoreClasses.classes.keys() == set()


@pytest.mark.parametrize("template", ["layout.html", "login.html"])
def test_no_block_of_core_is_lost(template):
    """Applications fill these blocks, and an update of core may add new ones."""
    # Both extend `base.html`, which extends the one of core.
    ours = blocks(THEME / template) | blocks(CORE / "base.html")
    assert blocks(CORE / template) - ours == set()


def test_all_other_templates_extend_the_one_of_core():
    ours = {str(file.relative_to(THEME)): file.read_text(encoding="utf-8") for file in THEME.rglob("*.html")}
    assert {name for name, text in ours.items() if "{% extends" in text and '"@core/' not in text} == {
        "layout.html",
        "login.html",
    }


def test_class_names_without_a_style():
    """`scripts/class_coverage.py` says what to do with a new one."""
    assert uncovered() == []


@pytest.mark.parametrize("style", get_args(Style))
def test_no_class_name_of_basecoat_reaches_the_page(style):
    """Some of them mean something else in core, so frontend/class-map.mjs moves the rules."""
    of_basecoat = class_names(f"styles/{style}.css") - {"dark", "sidebar"}
    of_core = class_names("tabler-compat.css") | class_names("colors.css") | literal_classes()
    assert of_basecoat - of_core == set()


def test_the_list_of_known_names_is_not_out_of_date():
    assert KNOWN - literal_classes() == set()
