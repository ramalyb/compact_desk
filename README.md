# Compact Desk

Compact form layout for ERPNext / Frappe (v15+), applied to every form:

- Labels beside fields instead of above (desktop screens only)
- Smaller font, lower input height, smaller gaps between fields and sections
- All sizes adjustable from **Compact Desk Settings** (System Manager)

## Install (self-hosted bench)

```bash
cd ~/frappe-bench
bench get-app https://github.com/<your-account>/compact_desk
bench --site <your-site> install-app compact_desk
bench build --app compact_desk
bench --site <your-site> clear-cache
```

## Install (Frappe Cloud, private bench group)

1. Push this folder to a GitHub repository.
2. Bench Group → Apps → Add App → from GitHub → choose the repo.
3. Deploy the bench group, then Site → Apps → Install App → Compact Desk.

## Settings

Search **Compact Desk Settings** in the awesome bar. Saving reloads the page.
Other users see changes after they refresh their browser.

Untick **Enable Compact Layout** to switch everything back to standard Frappe.

## Uninstall

```bash
bench --site <your-site> uninstall-app compact_desk
```
