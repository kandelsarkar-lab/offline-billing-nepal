# User Guide

This guide explains how to set up and use **Billing Nepal** for a kirana shop, hotel, restaurant, office, company or service business. The app is a single `index.html` file. It works without internet and stores data in your browser.

> **Before you start:** the app stores data only in the browser on the current device. Export a JSON backup regularly. See [Backup and restore](#backup-and-restore).

## Contents

1. [Getting started](#getting-started)
2. [Install on mobile](#install-on-mobile)
3. [Add data from Excel/CSV](#add-data-from-excelcsv)
4. [A tour of the interface](#a-tour-of-the-interface)
5. [Set up your business](#set-up-your-business)
6. [Add products and services](#add-products-and-services)
7. [Add customers and suppliers](#add-customers-and-suppliers)
8. [Create a bill](#create-a-bill)
9. [Manage invoices and payments](#manage-invoices-and-payments)
10. [Record purchases](#record-purchases)
11. [Check reports](#check-reports)
12. [Print or save a PDF](#print-or-save-a-pdf)
13. [Backup and restore](#backup-and-restore)
14. [Demo data and reset](#demo-data-and-reset)
15. [Examples for different businesses](#examples-for-different-businesses)
16. [Troubleshooting](#troubleshooting)
17. [Glossary](#glossary)
18. [Important notes on VAT and legal compliance](#important-notes-on-vat-and-legal-compliance)

---

## Getting started

### Option 1: Open the file directly

1. Download or clone the repository.
2. Find `index.html`.
3. Double-click it, or right-click and choose **Open with → Chrome / Edge / Firefox / Safari**.

The app runs from `file://` and does not need a server. Data is saved in that browser's local storage for that file location.

### Option 2: Use GitHub Pages

If the repository owner has enabled GitHub Pages:

1. Open the Pages URL in a browser.
2. Bookmark it for daily use.
3. Keep using the same browser and the same URL so your data stays available.

### Option 3: Run a local server

This is optional and useful if a browser restricts local files:

```bash
cd offline-billing-nepal
python3 -m http.server 8080
```

Open <http://localhost:8080>.

### First run

On the first run, the app shows a short welcome dialog. You can:

- **Load demo data** to explore the app with sample products and invoices, or
- **Start fresh** and enter your own business details.

You can load demo data later from **Settings → Load demo data**.

---

## Install on mobile

The GitHub Pages version can be installed on a phone home screen.

**Live app:** <https://kandelsarkar-lab.github.io/offline-billing-nepal/>

### Android — Chrome

1. Open the live app in **Chrome**.
2. Tap the **three-dot menu**.
3. Tap **Add to Home screen** or **Install app**.
4. Confirm.

### iPhone — Safari

1. Open the live app in **Safari**.
2. Tap the **Share** button.
3. Scroll down and tap **Add to Home Screen**.
4. Tap **Add**.

The app appears on the home screen and works offline after the first load. Data is stored on that phone in that browser. It does not sync automatically.

Inside the app, open **Settings → Mobile app** for the install button and the same instructions.

For more detail, see [Mobile and Excel guide](MOBILE_AND_EXCEL.md).

---

## Add data from Excel/CSV

You can prepare products or contacts in Excel, Google Sheets or LibreOffice Calc and import them in bulk.

### Products

1. Open **Inventory**.
2. Tap **Download template**.
3. Fill the CSV file.
4. Save it as **CSV UTF-8**.
5. Tap **Import Excel/CSV** and select the file.

Product columns:

```text
name,sku,barcode,category,unit,cost,price,stock,lowStock,vat,track
```

- `name` is required.
- `vat` and `track` accept `yes` or `no`.
- Use `track = no` for services.
- Existing products are matched by **barcode, SKU or name**.
- Stock changes are recorded as adjustments.

### Customers and suppliers

1. Open **Customers**.
2. Tap **Download template**.
3. Fill the CSV file.
4. Save it as **CSV UTF-8**.
5. Tap **Import Excel/CSV** and select the file.

Contact columns:

```text
type,name,phone,address,pan,vat
```

- `type` can be `customer` or `supplier`.
- Existing contacts are matched by **name and type**.

Excel `.xlsx` files are not read directly. Save as **CSV UTF-8** first. See [Mobile and Excel guide](MOBILE_AND_EXCEL.md) for examples and troubleshooting.

---

## A tour of the interface

The left sidebar (or the menu button on mobile) contains:

| Page | What it is for |
| --- | --- |
| **Dashboard** | Today's sales, this month's sales, outstanding balance, stock value, low-stock items and recent invoices. |
| **New Bill** | Create a VAT bill, PAN bill or estimate. |
| **Voice Bill** | Speak or type a bill in Nepali or English, review the lines, then add or save. |
| **Invoices** | Search, filter, view, print, record payments and delete invoices. |
| **Inventory** | Products, services, stock levels, stock in, adjustments and stock history. |
| **Purchases** | Record stock bought from suppliers, including VAT. |
| **Customers** | Customers and suppliers with contact and PAN/VAT details. |
| **Reports** | Sales, VAT, profit, top products, daily sales and CSV exports. |
| **Settings** | Business profile, appearance, invoice preferences, backup, restore and reset. |

The top bar shows today's AD and BS dates and a **New Bill** shortcut.

---

## Set up your business

Open **Settings** and complete the **Business profile**:

| Field | What to enter |
| --- | --- |
| **Business name** | The name printed on invoices. Required. |
| **Tagline** | A short line such as `Kirana & General Store`. |
| **Address** | Street, city and district. |
| **Phone / Email** | Contact details for the invoice. |
| **PAN No.** | Your business PAN. |
| **VAT No.** | Your VAT registration number, if registered. |
| **Invoice prefix** | Defaults to `INV`. Use a short prefix such as `KIR`, `HTL` or `OFF`. |
| **VAT rate (%)** | Defaults to `13`. Change only if your situation requires it. |
| **Currency symbol** | Defaults to `Rs.`. |
| **Default print size** | A4 invoice, thermal 58 mm or thermal 80 mm (used for **Save & print** and preselected in the preview). |
| **Bank / payment details** | eSewa, Khalti, bank account or QR instructions. |
| **Terms & conditions** | Printed near the bottom of the invoice. |
| **Footer note** | A thank-you message or return policy. |
| **Show BS dates** | Print Bikram Sambat dates alongside AD dates. |

Click **Save settings**.

### Add a logo

In **Settings**, choose a PNG, JPG or WebP image under the logo preview. The app resizes it and stores it on the device. Click **Remove logo** to delete it.

> A very large logo can make the saved data bigger. Use a simple logo under a few hundred kilobytes.

### Choose light or dark mode

Open **Settings → Appearance** and choose **Light** or **Dark**. You can also use the moon/sun button in the top bar to switch quickly.

Your choice is saved on this device. Changing the theme does not affect products, invoices, customers or backups.

---

## Add products and services

Go to **Inventory → Add product**. You can also open **Inventory → Scan to add** and point the camera at a barcode; the captured code is filled into the new product form. If the camera is unavailable, type the code in the **Barcode / EAN** field instead.

### Product fields

| Field | Notes |
| --- | --- |
| **Product / service name** | Required. For example, `Basmati Rice 25kg`. |
| **SKU / code** | Optional internal code for search and stock records. |
| **Barcode / EAN** | Optional retail barcode. Use the camera button to scan it, or type it. **New Bill** matches this first, then SKU. |
| **Category** | Optional group such as `Grocery`, `Food`, `Stationery` or `Room`. |
| **Unit** | `pcs`, `kg`, `ltr`, `plate`, `hour`, `service`, etc. |
| **Purchase cost** | What you pay per unit. Used for profit estimates and stock value. |
| **Selling price** | Default rate when adding the item to a bill. |
| **Stock quantity** | Current quantity on hand. |
| **Low stock alert at** | Show a warning when stock reaches this level. |
| **Apply VAT** | Whether VAT is added to this item on a VAT bill. |
| **Track stock** | Turn off for services, room rent, tuition, repairs, etc. |

### Three ways stock can change

1. **Stock in** — use for opening stock, a return from a customer, or a simple correction. You can also update the cost per unit.
2. **Adjust** — use for damage, expiry, theft, or a physical stock count. Choose **Add stock (+)** or **Remove stock (−)** and enter a reason.
3. **Purchases** — use when you buy stock from a supplier. This records the supplier bill number, VAT and weighted-average cost.

Use **History** on a product row to see sales, purchases and adjustments in one place.

### Services

For a service:

- turn **Track stock** off,
- choose a unit such as `service` or `hour`,
- set the selling price.

Selling a service does not change stock.

### Low stock

The dashboard and inventory page show items at or below the low-stock level. Click **Restock** on the dashboard or **Stock in** in inventory to add stock.

---

## Add customers and suppliers

Go to **Customers**.

Use the **Customers** and **Suppliers** tabs to switch between them.

For each contact you can store:

- name,
- phone,
- address,
- PAN number,
- VAT number.

Customers appear in the **Saved customer** dropdown while billing. Suppliers appear in the **Supplier** dropdown on the Purchases page.

You can still create a bill for a walk-in customer without saving them. The invoice will show `Walk-in Customer`.

> Deleting a contact does not change existing invoices. Those invoices keep the name and details that were saved with them.

---

## Create a bill

Go to **New Bill**.

### Step 1: Choose the bill type

| Type | VAT | Stock |
| --- | --- | --- |
| **VAT Bill** | Adds VAT to taxable items. | Deducted when saved. |
| **PAN Bill** | No VAT. | Deducted when saved. |
| **Estimate** | No VAT. | Not deducted. |

An estimate is a quotation. It is saved in the invoice list with the status **Estimate** and is excluded from sales and VAT reports.

### Step 2: Check the invoice number and date

The invoice number is generated from:

```text
<prefix>-<BS fiscal year>-<counter>
```

For example:

```text
INV-2083-84-0001
```

The number is based on the invoice date. The BS fiscal year runs from Shrawan 1. The app shows the BS date under the AD date field.

You can change the invoice date. The due date is optional.

### Step 3: Choose or enter the customer

- Pick a saved customer from the dropdown, or
- leave it as **Walk-in / Cash customer** and type a name, phone, PAN/VAT and address.

The customer details are copied onto the invoice.

### Step 4: Add items

1. Tap **Scan barcode** in the **Items** card and point the phone camera at a product barcode. The product is added to the bill immediately; scan the same product again to increase its quantity. If the camera cannot be used, type the code in the scanner and press **Enter**.
2. You can also start typing a product name, SKU, barcode or category in the product search box.
3. Use **↑** and **↓** to move through the matches, then press **Enter** to select one. You can also click a match.
4. Enter the quantity.
5. Check the rate. It is filled from the selling price, but you can change it.
6. Enter a discount percentage if needed.
7. Press **Enter** in the quantity, rate or discount field to add the item, or click **Add**.

After an item is added, the cursor returns to the product search box so you can type the next item immediately. Press **Esc** to close the suggestions without selecting anything.

The scanner keeps running after each successful scan, so you can scan several items without reopening it. If a code is not in inventory, the scanner offers **Add this product** to open the product form with that code filled in. Camera decoding needs HTTPS or localhost and a browser with `BarcodeDetector` support; the manual code field works everywhere.

You can edit the quantity, rate and discount directly in the item table. The totals update immediately.

For a tracked product, the app will not let you add more than the available stock. If you add the same product on more than one line, the quantities are counted together. For services and untracked items, there is no stock limit. Estimates can also include any quantity, because they do not deduct stock.

### Step 5: Review the summary

The summary shows:

- subtotal,
- discount,
- taxable amount,
- VAT,
- grand total,
- balance due,
- change to return.

Enter the **Amount received**. Click **Mark as fully paid** to fill the full total automatically. A partial amount creates a **Partial** invoice; zero received creates an **Unpaid** invoice.

Choose a **Payment method**: Cash, Card, eSewa, Khalti, Bank Transfer, Credit or Other.

Add an optional note or remark.

### Step 6: Save

- **Save & print** saves the invoice, deducts stock and opens the print dialog for an A4 invoice.
- **Save invoice** saves it and opens the invoice preview without automatically printing.
- **Clear** empties the current bill draft.

After saving, the invoice preview lets you print A4, a thermal 58 mm receipt, or a thermal 80 mm receipt, or close.

### What happens to stock

For VAT and PAN bills, each tracked product's stock is reduced by the quantity sold. Estimates do not change stock.

If you delete an invoice later, the stock is added back automatically.

### Create a bill by voice

**Voice Bill** is an optional, faster way to build the same VAT bill. It is useful when your hands are busy or when typing Nepali is slow.

1. Open **Voice Bill** from the sidebar, the dashboard, or the **Items** card on New Bill.
2. Choose **नेपाली + English** (default, listens in both languages at once), **नेपाली**, or **English**.
3. Check the speech-engine chip. **On-device · works offline** means audio stays on this device. If it says **Offline pack not installed**, press **Download offline pack** once. If it says **Browser speech · online**, the browser will use its speech service.
4. Press the round microphone button and speak naturally, or type/paste the sentence in the text box. Typing works fully offline. Each spoken phrase is added to the list, so you can build a whole bill hands-free.
5. Press **Extract bill** if you typed the sentence or want to re-read the text.
6. Check the recognized lines. Each line shows a confidence badge:
   - **100% match** was matched to a saved product.
   - **Check …%** is a close match — confirm the product in the dropdown.
   - **New item** has no saved product yet; choose one, or add it to the bill by name (say the item and its price, e.g. “new item soap 80”).
7. Adjust quantity, rate or discount if needed. Use **Undo**, **Clear** or the bin button to remove lines.
8. Turn on **Hands-free auto bill** to send confident lines straight into the current bill (with stock checks) while uncertain lines stay in the review list. The **Current bill** card shows the running total and a **Save now** button.
9. Press **Add to current bill** to keep reviewing on New Bill, or **Save invoice** to save immediately. Say **“print bill”** / **“बिल प्रिन्ट गर”** or **“repeat total”** / **“जम्मा कति भयो”** to act by voice.

### Speak to add while making a bill

On **New Bill**, the Items card has **Speak to add**. Press it, say an item and quantity, and the matched product is added straight into the open bill — no need to visit the Voice Bill page.

- Say the customer, payment method or cash received in the same sentence to fill those fields too.
- Press **Speak to add** again (it becomes **Stop**) to stop listening.
- The small language chip cycles through नेपाली + English, नेपाली and English in place.
- Spoken items with a price are added even if the product is not saved yet; fuzzy matches are sent to **Voice Bill** for review.
- Stock limits are respected; if you ask for more than is left, the quantity is reduced to what is available and the bar tells you.

Example sentences:

```text
दुई किलो चिनी दुई सय बीस रुपैयाँ, एक लिटर तेल तीन सय रुपैयाँ
दुई किलो चिनी, राम बहादुरलाई बिल, नगद दुई हजार
2 kg sugar at 110 rupees, 1 kg salt
three tea and two plates momo, 10 percent discount
चिनी २२० तेल ३१० दूध ७०
2 kg चिनी २२०, momo 150, नगद १०००
new item soap 80
```

The offline parser understands Nepali, English and romanized Nepali quantities (including glued numbers like `दुईसयबीस`), units, rates, discounts, customer names and payment methods, and splits multiple items even without “and”. It also understands commands such as **undo**, **new bill**, **clear bill**, **save bill**, **print bill**, **repeat total**, **फिर्ता**, **सबै हटाउ** and **जम्मा कति भयो**.

When you confirm a spoken name, the app saves that phrase as a **voice alias** on the product so the next bill recognizes it. You can edit aliases in the product form (**Inventory → product → Voice names / aliases**) or in the product CSV. Old CSV files without an alias column keep the aliases that are already saved.

Voice options are in **Settings → Voice billing**:

- **Speak the bill total aloud** after listening.
- **Hands-free auto bill — add confident spoken items straight to the current bill.** This is off by default so you can review first; the same toggle is available on the Voice Bill page.
- **Offline only.** Refuse cloud recognition so microphone audio never leaves the device. The mic then needs a downloaded offline language pack; if one is not available, type the bill.
- **Voice language.**

**Privacy:** typed bills are parsed inside this page and never leave your device. When the speech-engine chip says **On-device · works offline**, microphone audio is recognised on this device. Only the **Browser speech · online** fallback may send audio to your browser's speech provider (for example Chrome's). The app does not record or store audio. Learned aliases stay in this browser's storage.

If live speech is unavailable, blocked or offline, use the text box — the same Nepali/English parser runs without a network. On iPhone/Safari, live speech support varies by version; typing always works.

---

## Manage invoices and payments

Go to **Invoices**.

### Search and filter

Use the search box to find an invoice by:

- invoice number,
- customer name,
- phone,
- PAN or VAT number.

Filter by **type** (VAT, PAN, estimate) or **status** (paid, partial, unpaid, estimate).

### View and print

Click **View** to open the invoice preview. From there you can print A4, thermal 58 mm or thermal 80 mm.

### Record a payment

Click **Pay** on an unpaid or partially paid invoice. Enter the amount received now and choose the method. The app updates:

- amount received,
- balance due,
- change,
- status.

### Delete an invoice

Click the trash icon. Confirm the deletion. For VAT and PAN bills, stock is restored for every tracked item.

> Deleting an invoice is permanent unless you have a backup. Consider exporting a backup before cleaning up old records.

### Export sales CSV

Click **Export CSV** to download a sales list for the current invoice list. The file can be opened in Excel, LibreOffice or Google Sheets.

---

## Record purchases

Go to **Purchases → New purchase**.

1. Choose a supplier, or leave it as **Cash / unregistered supplier**.
2. Check the purchase date and enter the supplier's bill number if available.
3. Tick **Include VAT** if the supplier charged VAT.
4. Select a product, enter the quantity and cost per unit, and click **Add**.
5. Review the subtotal, VAT and total.
6. Click **Save purchase**.

When saved:

- stock is added for tracked products,
- the weighted-average purchase cost is updated,
- input VAT is recorded for reports.

### Viewing and deleting purchases

Click **View** to see the purchase details.

Deleting a purchase removes the stock that the purchase added. If some of that stock has already been sold, the app may refuse to delete the purchase. This prevents negative stock.

> Use **Stock in** for opening stock or simple corrections. Use **Purchases** when you want a supplier, bill number and input VAT record.

---

## Check reports

Go to **Reports**.

Choose a preset or a custom **From** and **To** date. Presets include this month, last month, this fiscal year and all time.

The report shows:

- **Sales** — number of invoices, taxable amount and total including VAT.
- **Output VAT** — VAT charged on VAT bills.
- **Input VAT** — VAT recorded on purchases.
- **Net VAT** — output VAT minus input VAT. A negative figure is a credit.
- **Estimated gross profit** — sales excluding VAT minus the cost of items sold.
- **Top products** — by sales value.
- **Sales by day** — daily totals.
- **Stock value** — at cost and at retail.

### Export reports

- **Sales CSV** — invoice-level sales data.
- **VAT CSV** — output VAT, input VAT and a summary row.
- **Stock CSV** — product stock, cost and retail value.

Open CSV files in a spreadsheet. Check that your spreadsheet uses UTF-8 so Nepali text displays correctly.

### Print a report

Click **Print report** for a clean A4 layout. Use the browser's **Save as PDF** option if you need a digital copy.

> The VAT report is a working aid, not a filed return. Verify the figures with your accountant and the IRD before filing.

---

## Print or save a PDF

### A4 invoice

1. Open an invoice and click **Print A4**.
2. In the browser print dialog, choose a printer or **Save as PDF**.
3. Select **A4** paper.
4. Enable **Background graphics** if you want shaded table headers.
5. Use default or minimum margins.

### Thermal 58 mm and 80 mm

1. Open an invoice and click **Thermal 58mm** or **Thermal 80mm** in the paper-size tabs.
2. Click **Print** and choose the receipt printer.
3. Set paper width to **58 mm** or **80 mm** (or the roll width supported by the printer).
4. Disable browser headers and footers.
5. Set margins to **None** or **Minimum**.

The 58 mm layout uses a narrower receipt with compact type and wrapped long names. If the receipt is cut off, reduce the scale in the print dialog or choose **Fit to page**.

### Print quality tips

- Use the same browser for consistent results.
- Install the printer driver before printing.
- For PDFs, choose **Save as PDF** rather than a screenshot.
- Keep the invoice preview open until printing finishes.

---

## Backup and restore

### Why backup matters

All data is stored in the browser's `localStorage`. It is not in a server or cloud account. Data can be lost if you:

- clear browsing data,
- use private/incognito mode,
- reset the browser or device,
- change to a different browser,
- open the app from a different URL or file location,
- uninstall the browser.

### Export a backup

1. Go to **Settings → Backup & restore**.
2. Click **Export backup (.json)**.
3. Save the file somewhere safe, such as a USB drive or your own cloud storage.

The backup includes settings, products, parties, invoices, purchases and stock adjustments.

### Restore a backup

1. Go to **Settings → Backup & restore**.
2. Click **Import backup**.
3. Select the JSON file.
4. Confirm the replacement.

Importing replaces the current data in that browser. Export the current data first if you might need it.

### Transfer data to another device (mobile ↔ computer)

Use this to move data directly between devices without cloud sync.

1. On the **sending device** open **Settings → Transfer to another device → Send data from this device**.
2. A **secret transfer code** and an encrypted transfer QR/text will appear.
3. On the **receiving device** open **Settings → Transfer to another device → Receive data on this device**.
4. Scan the transfer QR or load the transfer file.
5. Enter the same **secret transfer code** and tap **Import data**.

Notes:

- The transfer is encrypted (AES-GCM) and protected by the secret code. Anyone without the code cannot read the data.
- Import replaces data on the receiving device. Export a backup first if needed.
- For large data, QR may be split into parts; if needed use **Download transfer file**.
- Both devices should use the latest app version.

### Recommended routine

- Export a backup at the end of each day or week.
- Keep at least two copies in different places.
- Before updating the app, export a backup.
- Before resetting the browser or changing computers, export a backup.
- Test a restore on a spare browser occasionally so you know the backup works.

---

## Demo data and reset

### Load demo data

Go to **Settings → Load demo data**. This replaces the current data with sample products, customers, invoices and purchases. It is useful for training or for trying the reports.

Export your real data first if you do not want to lose it.

### Erase all data

Go to **Settings → Danger zone → Erase all data**. This removes products, invoices, purchases, customers and settings from the browser. It cannot be undone without a backup.

---

## Examples for different businesses

### Kirana / general store

- Create products such as rice, oil, sugar, soap and biscuits.
- Set units to `kg`, `ltr`, `pcs` or `pack`.
- Set low-stock alerts for fast-moving items.
- Use **Purchases** when stock arrives from the wholesaler.
- Create **VAT bills** for VAT-registered customers and **PAN bills** where appropriate.
- Check **Low stock** on the dashboard before ordering.

### Hotel / restaurant

- Create food items with units such as `plate` or `cup`.
- Create services for room rent, laundry or catering with **Track stock** off.
- Use **Stock in** for kitchen ingredients if you track them.
- Use **Purchases** for supplier bills.
- Add a footer note such as `Thank you for dining with us.`
- Print thermal receipts for the counter and A4 invoices for companies.

### Office / company

- Add services such as consulting, design, maintenance or monthly support.
- Turn **Track stock** off for services.
- Save company customers with PAN/VAT numbers.
- Use **Estimates** for quotations.
- Use **Reports → Sales CSV** for accounting.
- Print A4 invoices with bank details and terms.

### Wholesale / distribution

- Use SKU codes for each item.
- Record purchases with supplier bill numbers.
- Set low-stock alerts.
- Use **Stock adjustment** for damage or expiry.
- Filter invoices by customer and export sales CSV for reconciliation.

---

## Troubleshooting

### My data disappeared

Check that you are using:

- the same browser,
- the same device,
- the same URL or file path,
- a normal window, not private/incognito mode.

If browser data was cleared, restore your latest JSON backup. If you do not have a backup, the data cannot be recovered from the app.

### The app opens but the page is blank

- Try another modern browser.
- Open the browser console (F12 → Console) and check for errors.
- Make sure the file is complete and not a partial download.
- If you use a local server, confirm the server is still running.

### Printing is cut off

- Choose the correct paper size.
- Set margins to minimum or none.
- Reduce the scale.
- For thermal, set the paper width to 58 mm or 80 mm to match your roll.
- Try **Save as PDF** first to check the layout.

### A product cannot be added to a bill

The quantity may be greater than the available stock. Check the stock level in **Inventory**, or receive stock first. Services with **Track stock** off do not have this limit.

### A purchase cannot be deleted

Some of the stock from that purchase may already have been sold. The app prevents deletion to avoid negative stock. Adjust stock or handle the correction another way, or restore from a backup if appropriate.

### The invoice number looks unexpected

Invoice numbers use the BS fiscal year of the invoice date and a counter. If you change the invoice date, the number can change. The counter is stored in the app data. Restoring an older backup can also restore an older counter.

### VAT figures look different from my accountant's

Check:

- the VAT rate in Settings,
- which items have **Apply VAT** enabled,
- whether the bill is a VAT bill, PAN bill or estimate,
- discounts on each line,
- the report date range,
- input VAT from purchases.

Round-off and the treatment of discounts can differ between systems. Confirm the correct method with your accountant.

### Nepali text in CSV looks broken

Open the CSV with UTF-8 encoding. In Excel, use **Data → From Text/CSV** and choose UTF-8. In LibreOffice, choose the UTF-8 filter option.

---

## Glossary

| Term | Meaning |
| --- | --- |
| **AD** | Anno Domini; the Gregorian calendar used internationally. |
| **BS** | Bikram Sambat; the Nepali calendar. |
| **Fiscal year** | In Nepal, the government fiscal year usually runs from Shrawan 1 to Ashad end. |
| **VAT** | Value Added Tax. The default rate in this app is 13%. |
| **PAN** | Permanent Account Number issued by the IRD. |
| **Output VAT** | VAT charged on sales. |
| **Input VAT** | VAT paid on purchases. |
| **Net VAT** | Output VAT minus input VAT. |
| **Estimate** | A quotation; it does not deduct stock and is excluded from sales reports. |
| **SKU** | Stock Keeping Unit; an internal product code. |
| **Weighted-average cost** | An average purchase cost updated as new purchases arrive. |

---

## Important notes on VAT and legal compliance

- This app is a general-purpose billing and inventory tool. It is **not** an IRD-certified billing system.
- Some VAT-registered businesses in Nepal are required to use IRD-approved billing software and to follow specific invoice and reporting rules.
- Tax rules, VAT rates and thresholds can change. Verify the current requirements with the **Inland Revenue Department (IRD)** and a qualified accountant.
- The reports are estimates and working aids. Do not file a return based only on this app without checking the figures.
- Keep your backups and supporting purchase bills. Good records make tax filing and audits easier.
- The software is provided under the MIT License, without warranty. See [LICENSE](../LICENSE).

---

## Need more help?

- Read the [README](../README.md) for a quick overview.
- Read the [Nepali quick guide](../README.np.md).
- Open an issue on GitHub with steps to reproduce a problem.
- Do not attach real customer data, backups or personal information to a public issue.

Made with ❤️ for Nepal.
