import re

import frappe
from frappe import _
from frappe.model.document import Document

HEX = re.compile(r"^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$")

RANGES = {
    "font_size": (9, 16, "Font Size", "px"),
    "field_gap": (0, 24, "Gap Between Fields", "px"),
    "control_height": (20, 40, "Field Height", "px"),
    "row_height": (24, 48, "Table Row Height", "px"),
    "label_width": (15, 60, "Label Width", "%"),
    "section_padding": (0, 40, "Section Padding", "px"),
}


def validate_ranges(doc):
    for field, (low, high, label, unit) in RANGES.items():
        value = doc.get(field)
        if value and not low <= value <= high:
            frappe.throw(_("{0} should be between {1} and {2} {3}").format(_(label), low, high, unit))


class CompactDeskSettings(Document):
    def validate(self):
        validate_ranges(self)
        for field in ("custom_brand", "custom_topbar", "custom_sidebar"):
            value = self.get(field)
            if value and not HEX.match(value):
                frappe.throw(_("{0} must be a colour like #1B3A5C").format(self.meta.get_label(field)))
