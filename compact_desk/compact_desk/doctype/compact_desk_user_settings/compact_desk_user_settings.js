// Live preview of a user's own overrides on top of the company settings.

const CD_USER_PREVIEW_FIELDS = [
    "theme", "inline_labels", "font_size", "field_gap", "control_height",
    "row_height", "label_width", "section_padding",
];

function cd_preview_user(frm) {
    if (!window.compact_desk) return;
    const company = frappe.boot.compact_desk_company || compact_desk.DEFAULTS;
    compact_desk.apply(compact_desk.merge_user(company, frm.doc));
}

const cd_user_events = {
    refresh(frm) {
        cd_preview_user(frm);
    },
    after_save(frm) {
        if (frm.doc.user === frappe.session.user && window.compact_desk) {
            compact_desk.reload_settings();
        }
        frappe.show_alert({ message: __("Your layout is saved."), indicator: "green" });
    },
};
CD_USER_PREVIEW_FIELDS.forEach((f) => (cd_user_events[f] = cd_preview_user));

frappe.ui.form.on("Compact Desk User Settings", cd_user_events);
