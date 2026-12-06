// Compact Desk: applies settings from "Compact Desk Settings" as CSS variables
(function () {
    function apply() {
        const s = (window.frappe && frappe.boot && frappe.boot.compact_desk) || null;
        if (!s) return;

        // Colour theme works independently of the compact layout switch
        if (s.theme) {
            document.body.classList.add("cd-theme", "cd-theme-" + s.theme);
        }

        if (!s.enabled) return;

        const root = document.documentElement.style;
        root.setProperty("--cd-font-size", s.font_size + "px");
        root.setProperty("--cd-gap", s.field_gap + "px");
        root.setProperty("--cd-control-height", s.control_height + "px");
        root.setProperty("--cd-label-width", s.label_width + "%");
        root.setProperty("--cd-section-padding", s.section_padding + "px");
        root.setProperty("--cd-row-height", s.row_height + "px");

        document.body.classList.add("cd-compact");
        if (s.inline_labels) document.body.classList.add("cd-inline");
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", apply);
    } else {
        apply();
    }
})();
