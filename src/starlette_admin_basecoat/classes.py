"""The class map: where Basecoat's design wants another button than Tabler's.

A plain `.btn` gets the look of Basecoat's outlined button. Which class name gets which look is in
`frontend/class-map.mjs`.
"""

from __future__ import annotations

from starlette_admin.theme import ClassMap


class BasecoatClasses(ClassMap):
    classes = {
        # One filled button per form. "Cancel" does not destroy anything, so it is not red.
        "form.cancel_button": "btn btn-ghost",
        "form.save_button": "btn btn-primary",
        "list.create_button": "btn btn-primary",
        "action.row_kebab_toggle": "btn btn-icon btn-sm btn-ghost",
        "action.row_item_edit": "btn",
        "action.modal_cancel_button": "btn btn-ghost",
        "inline.add_row_button": "btn btn-sm",
        "inline.delete_button": "btn btn-sm btn-ghost-danger",
        "filter.remove_button": "btn btn-sm btn-icon btn-ghost",
        "filter.reset_button": "btn btn-sm btn-ghost",
        "list.columns_reset_button": "btn btn-sm btn-ghost",
        "field.copy_button": "btn btn-sm btn-icon btn-ghost",
        "import.back_button": "btn btn-ghost",
        "modal.base": "modal fade",
    }
