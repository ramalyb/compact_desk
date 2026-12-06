import frappe

CHECK_DEFAULTS = {
    "enabled": 1,
    "inline_labels": 1,
    "plain_submitted": 1,
    "dark_mode": 1,
    "style_lists": 1,
    "style_workspace": 1,
}

INT_DEFAULTS = {
    "font_size": 12,         # px
    "field_gap": 4,          # px between fields
    "control_height": 28,    # px height of inputs
    "row_height": 32,        # px height of table rows
    "label_width": 35,       # % of the column used by the label
    "section_padding": 10,   # px top/bottom padding of each section
}

COLOR_DEFAULTS = {
    "custom_brand": "#1B3A5C",
    "custom_topbar": "#1B3A5C",
    "custom_sidebar": "#FFFFFF",
}

THEMES = ("Standard", "Horizon", "Quartz Light", "Custom")
DEFAULT_THEME = "Horizon"


def get_company_settings():
    try:
        doc = frappe.get_cached_doc("Compact Desk Settings")
    except Exception:
        doc = None

    settings = {}
    for key, default in CHECK_DEFAULTS.items():
        value = doc.get(key) if doc else None
        settings[key] = default if value is None else int(value)

    for key, default in INT_DEFAULTS.items():
        value = doc.get(key) if doc else None
        settings[key] = int(value) if value else default

    for key, default in COLOR_DEFAULTS.items():
        value = doc.get(key) if doc else None
        settings[key] = value or default

    theme = doc.get("theme") if doc else None
    settings["theme"] = theme if theme in THEMES else DEFAULT_THEME
    return settings


def get_user_settings(user, company):
    settings = dict(company)
    if not user or user == "Guest":
        return settings

    try:
        row = frappe.db.get_value(
            "Compact Desk User Settings",
            user,
            ["theme", "inline_labels"] + list(INT_DEFAULTS),
            as_dict=True,
        )
    except Exception:
        row = None

    if not row:
        return settings

    if row.theme in THEMES:
        settings["theme"] = row.theme
    if row.inline_labels == "On":
        settings["inline_labels"] = 1
    elif row.inline_labels == "Off":
        settings["inline_labels"] = 0
    for key in INT_DEFAULTS:
        if row.get(key):
            settings[key] = int(row.get(key))
    return settings


def boot_session(bootinfo):
    company = get_company_settings()
    bootinfo.compact_desk_company = company
    bootinfo.compact_desk = get_user_settings(frappe.session.user, company)


@frappe.whitelist()
def get_settings():
    company = get_company_settings()
    return {
        "company": company,
        "merged": get_user_settings(frappe.session.user, company),
    }
