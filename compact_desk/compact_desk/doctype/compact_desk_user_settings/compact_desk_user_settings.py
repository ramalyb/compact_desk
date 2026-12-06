import frappe
from frappe import _
from frappe.model.document import Document

from compact_desk.compact_desk.doctype.compact_desk_settings.compact_desk_settings import validate_ranges


class CompactDeskUserSettings(Document):
    def validate(self):
        if not self.user:
            self.user = frappe.session.user

        if self.user != frappe.session.user and "System Manager" not in frappe.get_roles():
            frappe.throw(_("You can only change your own layout settings"), frappe.PermissionError)

        validate_ranges(self)
