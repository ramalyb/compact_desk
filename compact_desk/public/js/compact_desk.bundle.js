// Compact Desk: applies the layout and theme settings to the page.
// Settings arrive in frappe.boot.compact_desk (see compact_desk/boot.py).

const DEFAULTS = {
    enabled: 1,
    inline_labels: 1,
    plain_submitted: 1,
    theme: "Horizon",
    dark_mode: 1,
    style_lists: 1,
    style_workspace: 1,
    custom_brand: "#1B3A5C",
    custom_topbar: "#1B3A5C",
    custom_sidebar: "#FFFFFF",
    font_size: 12,
    field_gap: 4,
    control_height: 28,
    row_height: 32,
    label_width: 35,
    section_padding: 10,
};

const CHECK_FIELDS = ["enabled", "inline_labels", "plain_submitted", "dark_mode", "style_lists", "style_workspace"];
const INT_FIELDS = ["font_size", "field_gap", "control_height", "row_height", "label_width", "section_padding"];
const COLOR_FIELDS = ["custom_brand", "custom_topbar", "custom_sidebar"];

const THEME_CLASS = {
    Standard: "",
    Horizon: "horizon",
    "Quartz Light": "quartz",
    Custom: "custom",
};

// ---------- colour helpers for the Custom theme ----------
function hex_to_rgb(hex) {
    let h = String(hex || "").trim().replace("#", "");
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}

function rgb_to_hex(rgb) {
    return "#" + rgb.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
}

function mix(hex, other, amount) {
    const a = hex_to_rgb(hex);
    const b = hex_to_rgb(other);
    if (!a || !b) return hex;
    return rgb_to_hex(a.map((v, i) => v + (b[i] - v) * amount));
}

function is_dark(hex) {
    const rgb = hex_to_rgb(hex);
    if (!rgb) return false;
    const [r, g, b] = rgb.map((v) => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.4;
}

function custom_theme_css(s) {
    const brand = hex_to_rgb(s.custom_brand) ? s.custom_brand : DEFAULTS.custom_brand;
    const topbar = hex_to_rgb(s.custom_topbar) ? s.custom_topbar : DEFAULTS.custom_topbar;
    const sidebar = hex_to_rgb(s.custom_sidebar) ? s.custom_sidebar : DEFAULTS.custom_sidebar;

    const top_dark = is_dark(topbar);
    const side_dark = is_dark(sidebar);
    const tint = mix(brand, "#ffffff", 0.9);
    const light_brand = mix(brand, "#ffffff", 0.45);

    return `
[data-theme="light"] body.cd-theme.cd-theme-custom {
    --cdt-brand: ${brand};
    --cdt-brand-hover: ${mix(brand, "#000000", 0.15)};
    --cdt-on-brand: ${is_dark(brand) ? "#ffffff" : "#1d2d3e"};
    --cdt-btn-text: ${brand};
    --cdt-input-hover: ${brand};
    --cdt-focus-outline: 2px solid ${mix(brand, "#000000", 0.2)};
    --cdt-row-selected: ${tint};
    --cdt-shell-bg: ${topbar};
    --cdt-shell-border: ${top_dark ? topbar : "#d9d9d9"};
    --cdt-shell-text: ${top_dark ? "#ffffff" : "#1d2d3e"};
    --cdt-search-bg: ${top_dark ? "rgba(255, 255, 255, 0.14)" : "#eff1f2"};
    --cdt-search-text: ${top_dark ? "#ffffff" : "#1d2d3e"};
    --cdt-sidebar-bg: ${sidebar};
    --cdt-nav-text: ${side_dark ? "#ffffff" : "#1d2d3e"};
    --cdt-nav-label: ${side_dark ? "rgba(255, 255, 255, 0.7)" : "#556b82"};
    --cdt-nav-hover: ${side_dark ? "rgba(255, 255, 255, 0.1)" : "#eaecee"};
    --cdt-nav-divider: ${side_dark ? "rgba(255, 255, 255, 0.15)" : "#e5e5e5"};
    --cdt-nav-active-bg: ${side_dark ? "rgba(255, 255, 255, 0.18)" : tint};
    --cdt-nav-active-text: ${side_dark ? "#ffffff" : brand};
    --cdt-info-fg: ${brand};
    --cdt-info-bg: ${tint};
}
[data-theme="dark"] body.cd-theme.cd-theme-custom {
    --cdt-brand: ${light_brand};
    --cdt-brand-hover: ${mix(brand, "#ffffff", 0.6)};
    --cdt-btn-text: ${light_brand};
    --cdt-input-hover: ${light_brand};
    --cdt-nav-active-text: ${light_brand};
    --cdt-focus-outline: 2px solid ${light_brand};
}`;
}

// ---------- settings ----------
function normalize(s) {
    const out = Object.assign({}, DEFAULTS);
    if (!s) return out;
    CHECK_FIELDS.forEach((k) => {
        if (s[k] !== undefined && s[k] !== null && s[k] !== "") out[k] = cint(s[k]);
    });
    INT_FIELDS.forEach((k) => {
        if (cint(s[k])) out[k] = cint(s[k]);
    });
    COLOR_FIELDS.forEach((k) => {
        if (s[k]) out[k] = s[k];
    });
    if (s.theme && s.theme in THEME_CLASS) out.theme = s.theme;
    return out;
}

function cint(v) {
    const n = parseInt(v, 10);
    return isNaN(n) ? 0 : n;
}

// Values from a "Compact Desk User Settings" form laid over the company settings
function merge_user(company, user_doc) {
    const s = Object.assign({}, company);
    if (!user_doc) return s;
    if (user_doc.theme) s.theme = user_doc.theme;
    if (user_doc.inline_labels === "On") s.inline_labels = 1;
    if (user_doc.inline_labels === "Off") s.inline_labels = 0;
    INT_FIELDS.forEach((k) => {
        if (cint(user_doc[k])) s[k] = cint(user_doc[k]);
    });
    return s;
}

// ---------- applying ----------
function update_on() {
    const body = document.body;
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    const on = body.classList.contains("cd-theme") && (!dark || body.classList.contains("cd-dark"));
    body.classList.toggle("cd-on", on);
}

function apply(raw) {
    const s = normalize(raw);
    const body = document.body;
    const root = document.documentElement.style;
    if (!body) return;

    [...body.classList].filter((c) => c.startsWith("cd-")).forEach((c) => body.classList.remove(c));

    // Layout
    if (s.enabled) {
        root.setProperty("--cd-font-size", s.font_size + "px");
        root.setProperty("--cd-gap", s.field_gap + "px");
        root.setProperty("--cd-control-height", s.control_height + "px");
        root.setProperty("--cd-label-width", s.label_width + "%");
        root.setProperty("--cd-section-padding", s.section_padding + "px");
        root.setProperty("--cd-row-height", s.row_height + "px");
        body.classList.add("cd-compact");
        if (s.inline_labels) body.classList.add("cd-inline");
    }

    if (s.plain_submitted) body.classList.add("cd-plain-submitted");
    if (s.style_lists) body.classList.add("cd-lists");
    if (s.style_workspace) body.classList.add("cd-workspace");

    // Theme
    let style = document.getElementById("cd-custom-theme");
    const theme = THEME_CLASS[s.theme] || "";
    if (theme) {
        body.classList.add("cd-theme");
        if (theme === "custom") {
            // Custom builds on Horizon and overrides the colours
            body.classList.add("cd-theme-horizon", "cd-theme-custom");
            if (!style) {
                style = document.createElement("style");
                style.id = "cd-custom-theme";
                document.head.appendChild(style);
            }
            style.textContent = custom_theme_css(s);
        } else {
            body.classList.add("cd-theme-" + theme);
        }
        if (s.dark_mode) body.classList.add("cd-dark");
    }
    if (theme !== "custom" && style) style.remove();

    update_on();
}

function current() {
    return (window.frappe && frappe.boot && frappe.boot.compact_desk) || null;
}

function reset() {
    apply(current());
}

// Fetch fresh settings from the server (after saving) and apply them
function reload_settings() {
    return frappe.call("compact_desk.boot.get_settings").then((r) => {
        if (!r.message) return;
        frappe.boot.compact_desk = r.message.merged;
        frappe.boot.compact_desk_company = r.message.company;
        reset();
    });
}

// Opened from the user menu: "My Layout Settings"
function open_my_settings() {
    const user = frappe.session.user;
    frappe.db.exists("Compact Desk User Settings", user).then((exists) => {
        if (exists) {
            frappe.set_route("Form", "Compact Desk User Settings", user);
        } else {
            frappe.new_doc("Compact Desk User Settings", { user: user });
        }
    });
}

window.compact_desk = {
    DEFAULTS,
    apply,
    reset,
    normalize,
    merge_user,
    reload_settings,
    open_my_settings,
};

function init() {
    reset();

    // Follow Frappe's light / dark switch
    new MutationObserver(update_on).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
    });

    // Undo any unsaved live preview when leaving a settings form
    if (window.frappe && frappe.router && frappe.router.on) {
        frappe.router.on("change", () => {
            const route = frappe.get_route ? frappe.get_route() : [];
            const doctype = route && route[1];
            if (doctype !== "Compact Desk Settings" && doctype !== "Compact Desk User Settings") {
                reset();
            }
        });
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}
