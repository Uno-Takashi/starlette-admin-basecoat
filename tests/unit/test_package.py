import re

import starlette_admin_basecoat


def test_version():
    assert re.fullmatch(r"\d+\.\d+\.\d+", starlette_admin_basecoat.__version__)
