frappe.ui.form.on("Compact Desk Settings", {
    after_save() {
        frappe.show_alert({ message: __("Reloading to apply layout..."), indicator: "green" });
        setTimeout(() => window.location.reload(), 800);
    },
});
