// Live preview: every change is applied to the page straight away.
// Leaving the form without saving puts the saved settings back.

const CD_PREVIEW_FIELDS = [
    "enabled", "inline_labels", "plain_submitted", "theme", "dark_mode",
    "style_lists", "style_workspace", "custom_brand", "custom_topbar", "custom_sidebar",
    "font_size", "field_gap", "control_height", "row_height", "label_width", "section_padding",
];

function cd_preview_company(frm) {
    if (window.compact_desk) compact_desk.apply(frm.doc);
}

const cd_company_events = {
    refresh(frm) {
        cd_preview_company(frm);
        frm.set_intro(
            __("These are the company-wide settings. Each user can override sizes and theme from the user menu: My Layout Settings."),
            "blue"
        );
    },
    after_save() {
        if (window.compact_desk) compact_desk.reload_settings();
        frappe.show_alert({ message: __("Layout saved. Other users see it after refreshing."), indicator: "green" });
    },
};
CD_PREVIEW_FIELDS.forEach((f) => (cd_company_events[f] = cd_preview_company));

frappe.ui.form.on("Compact Desk Settings", cd_company_events);
