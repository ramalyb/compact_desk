app_name = "compact_desk"
app_title = "Compact Desk"
app_publisher = "Al Omda Technical Company"
app_description = "Compact form layout for ERPNext: inline labels, smaller fonts, tighter spacing"
app_email = "alomda@qatar.net.qa"
app_license = "mit"

# Loaded on every Desk page
app_include_css = [
    "/assets/compact_desk/css/compact_desk.css",
    "/assets/compact_desk/css/compact_desk_theme.css",
]
app_include_js = "/assets/compact_desk/js/compact_desk.js"

# Sends the settings to the browser at login / page load
boot_session = "compact_desk.boot.boot_session"
