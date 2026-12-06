import frappe
from frappe.model.document import Document


class CompactDeskSettings(Document):
    def validate(self):
        if self.font_size and not 9 <= self.font_size <= 16:
            frappe.throw("Font Size should be between 9 and 16 px")
        if self.label_width and not 15 <= self.label_width <= 60:
            frappe.throw("Label Width should be between 15 and 60 %")
        if self.control_height and not 20 <= self.control_height <= 40:
            frappe.throw("Field Height should be between 20 and 40 px")
        if self.row_height and not 24 <= self.row_height <= 48:
            frappe.throw("Table Row Height should be between 24 and 48 px")
