import frappe

CHECK_DEFAULTS = {
    "enabled": 1,
    "inline_labels": 1,
}

INT_DEFAULTS = {
    "font_size": 12,         # px
    "field_gap": 4,          # px between fields
    "control_height": 28,    # px height of inputs
    "label_width": 35,       # % of the column used by the label
    "section_padding": 10,   # px top/bottom padding of each section
    "row_height": 32,        # px height of child table rows
}


# Settings option -> CSS class suffix ("" = standard Frappe look)
THEMES = {
    "Standard": "",
    "Horizon": "horizon",
    "Quartz Light": "quartz",
}


def boot_session(bootinfo):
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

    theme = doc.get("theme") if doc else None
    settings["theme"] = THEMES.get(theme or "Horizon", "")

    bootinfo.compact_desk = settings
