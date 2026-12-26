"""What frontend/build.mjs puts into the package."""

import json
import re
from pathlib import Path
from typing import get_args

import pytest

import starlette_admin_basecoat
from starlette_admin_basecoat.icons import LUCIDE
from starlette_admin_basecoat.theme import Style

ROOT = Path(__file__).parents[2]
STATIC = Path(starlette_admin_basecoat.__file__).parent / "static/starlette_admin_basecoat"
STYLES = get_args(Style)
OWN = ["tokens.css", "theme.css"]


def read(name: str) -> str:
    return (STATIC / name).read_text(encoding="utf-8")


@pytest.mark.parametrize("style", STYLES)
def test_a_style_is_complete(style):
    css = read(f"css/styles/{style}.css")
    assert "@layer properties, theme, base, compat, basecoat, compat-utilities, admin;" in css
    assert not re.findall(r"url\((?!.?data:)", css), "It refers to a file that is not in the package"
    # A token with a fallback may be missing.
    used = {token for name in OWN for token in re.findall(r"var\((--(?!tblr-|_)[\w-]+)\)", read(f"css/{name}"))}
    defined = {
        token for text in [css, *(read(f"css/{name}") for name in OWN)] for token in re.findall(r"(--[\w-]+):", text)
    }
    assert used - defined == set()


def test_the_scripts_do_not_look_for_a_source_map():
    for name in ("basecoat", "sidebar"):
        assert "sourceMappingURL" not in read(f"js/vendor/{name}.min.js")


def test_every_icon_is_in_the_stylesheet():
    extra = re.sub(r"^#.*$", "", (ROOT / "frontend/icons.txt").read_text(encoding="utf-8"), flags=re.M).split()
    icons = dict(re.findall(r'^\.lu-([\w-]+)\{--lu:url\("data:image/svg\+xml,(.+)"\)\}$', read("css/lucide.css"), re.M))
    assert icons.keys() == {*LUCIDE.values(), *extra}
    assert not [name for name, picture in icons.items() if re.search(r"[<>\"#]", picture)]


def test_the_notices_name_the_versions():
    packages = json.loads((ROOT / "frontend/package.json").read_text(encoding="utf-8"))["devDependencies"]
    notices = (ROOT / "THIRD_PARTY_NOTICES.md").read_text(encoding="utf-8")
    headings = set(re.findall(r"^## (.+)$", notices, re.M))
    names = {"basecoat-css": "Basecoat", "tailwindcss": "Tailwind CSS", "lucide-static": "Lucide"}
    assert headings == {f"{names[package]} {version}" for package, version in packages.items() if package in names}
