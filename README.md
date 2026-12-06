# Compact Desk

Compact layout and SAP Fiori-style themes for ERPNext / Frappe (v15+, tested against v16 class names).

## Features

- **Compact forms**: labels beside fields (desktop), smaller font, lower fields, tighter gaps
- **Themes**: Horizon, Quartz Light, Custom (your own main, top bar and sidebar colours) or Standard
- **Dark mode** versions of the themes (can be switched off)
- **Child tables, list views and report views** styled as Fiori tables, with lower rows
- **Sidebar and workspace pages** styled to match (Fiori side navigation and tiles)
- **Status colours** (Draft, Paid, Overdue, Cancelled...) mapped to Fiori's semantic colours
- **Plain text on submitted documents**, like SAP display mode
- **Live preview** on the settings page
- **Per-user settings**: each user can override theme and sizes from the user menu, *My Layout Settings*

## Settings

- Company-wide: search **Compact Desk Settings** (System Manager)
- Per user: user menu, **My Layout Settings** (or the **Compact Desk User Settings** list).
  Empty fields fall back to the company settings.

## Install (Frappe Cloud, private bench group)

1. Bench Group, Apps, Add App, from GitHub, choose this repository (branch `main`).
2. Deploy the bench group, then Site, Apps, Install App, Compact Desk.

## Install (self-hosted bench)

```bash
cd ~/frappe-bench
bench get-app https://github.com/ramalyb/compact_desk
bench --site <your-site> install-app compact_desk
bench build --app compact_desk
bench --site <your-site> clear-cache
```

## Files

- `compact_desk/public/scss/_layout.scss`: sizes and spacing
- `compact_desk/public/scss/_theme.scss`: colour palettes and themed components
- `compact_desk/public/js/compact_desk.bundle.js`: applies settings, live preview, custom colours
- `compact_desk/boot.py`: sends company + user settings to the browser

## Uninstall

```bash
bench --site <your-site> uninstall-app compact_desk
```
