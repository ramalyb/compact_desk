app_name = "compact_desk"
app_title = "Compact Desk"
app_publisher = "Al Omda Technical Company"
app_description = "Compact form layout for ERPNext: inline labels, smaller fonts, tighter spacing, Fiori-style themes"
app_email = "alomda@qatar.net.qa"
app_license = "mit"

# Loaded on every Desk page. Built by `bench build` from
# public/scss/compact_desk.bundle.scss and public/js/compact_desk.bundle.js
app_include_css = "compact_desk.bundle.css"
app_include_js = "compact_desk.bundle.js"

# Sends the settings to the browser at login / page load
boot_session = "compact_desk.boot.boot_session"

# "My Layout Settings" in the user menu
standard_navbar_items = [
    {
        "item_label": "My Layout Settings",
        "item_type": "Action",
        "action": "compact_desk.open_my_settings()",
        "is_standard": 1,
    },
]
