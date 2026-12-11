# Changelog

All notable changes to this project are documented here. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Planned

- Nepali UI language toggle.
- Customer credit ledger.
- Sales and purchase returns.
- Multi-store support.
- Optional encrypted backup to a location the user chooses.

## [1.4.0] - 2026-12-08

### Added

- **Secure device transfer:** send billing data from one device to another (mobile ↔ computer/mobile) using an encrypted transfer package.
- Transfer is protected by a secret code (AES-GCM + PBKDF2); the receiver must enter the code to import.
- Share transfer by QR scan or downloaded transfer file.
- Transfer receive supports QR scan or file import.
- **Optional WhatsApp bill sharing:** send a saved bill to a customer via WhatsApp/WhatsApp Web. Includes a “Save & WhatsApp” button at billing time and a WhatsApp button on the saved/printed invoice preview (optional auto-open also available). Off by default for auto-open; manual send is always available.

### Fixed

- **Barcode scan not matching existing products:** fixed product-scan capture so scanned barcodes are saved to the product form, and improved barcode normalization/matching (AIM prefix/control-char handling, numeric + raw fallback) so billing scans find previously saved products, including long barcode values.

## [1.3.0] - 2026-11-29

### Added

- Camera barcode scanning in **New Bill**: scan a product to add it to the current bill, and scan it again to increase the quantity.
- Barcode/EAN field in the product form with a camera button to scan the code into the form.
- Manual code entry fallback for browsers or devices without camera decoding support.
- Scanning from **Inventory → Scan to add** to fill a new product form with a captured code.
- Unknown-code handling with a direct **Add this product** action from the scanner.
- Barcode support in the product CSV template, export and import. Existing products can now be matched by barcode, SKU or name.

### Changed

- Product search now includes barcode values alongside name, SKU and category.
- Updated the app version to `1.3.0` and refreshed the offline app cache.

## [1.2.2] - 2026-11-04

### Added

- Keyboard product search while billing: type a product name, SKU or category instead of scrolling a long dropdown.
- Search results support arrow keys, Enter, Escape and mouse/touch selection.
- Press Enter in the quantity, rate or discount field to add the item to the bill.
- The same keyboard product search is available when recording purchases.

### Changed

- After adding an item, focus returns to the product search so the next item can be typed immediately.
- Updated the app version to `1.2.2` and refreshed the offline app cache.

## [1.2.1] - 2026-11-03

### Changed

- New **KS** app icon with a navy, teal and gold design for the home screen and browser tab.
- Installed app and browser title now use the name **Billing Nepal**.
- Default sidebar mark now shows the **KS** logo.

## [1.2.0] - 2026-11-03

### Added

- Light and dark theme options in **Settings → Appearance**.
- A quick moon/sun theme toggle in the top bar.
- Theme preference is saved on the device and follows the system theme until changed.

## [1.1.1] - 2026-11-03

### Fixed

- Prevented clicking or dragging outside an add/edit form from accidentally closing it and losing unsaved text.
- Backdrop clicks now only close a form when the click starts and ends on the backdrop and the form has not been changed.

## [1.1.0] - 2026-11-02

### Added

- Installable mobile PWA with `manifest.webmanifest`, service worker and app icons.
- In-app **Settings → Mobile app** install button and Android/iPhone instructions.
- Offline app-shell caching after the first load.
- Product CSV template, export and bulk import.
- Customer/supplier CSV template, export and bulk import.
- Excel/Google Sheets workflow documentation and a dedicated mobile/data guide.
- CSV import records stock adjustments when imported stock differs.

### Changed

- Updated the app version label to `1.1.0`.
- Expanded README and user guide with mobile installation, storage and Excel/CSV instructions.

### Fixed

- Prevented negative stock when the same product is added to a bill more than once.
- Prevented saving a bill whose edited quantities exceed the available stock.
- Prevented negative stock when deleting a purchase that lists the same product on multiple lines.
- Blocked saving a negative stock quantity for a tracked product.
- Estimates can now include quantities above current stock, because estimates do not deduct stock.

## [1.0.0] - 2026-10-31

### Added

- Single-file, fully offline billing app for Nepal.
- **VAT bills**, **PAN bills** and **estimates / quotations**.
- Configurable VAT rate (default 13%), line discounts, partial payments and change calculation.
- Invoice numbering based on the Bikram Sambat fiscal year, with AD and BS dates.
- Amount in words using the lakh/crore numbering system.
- A4 invoice and 80 mm thermal receipt layouts with browser printing and Save as PDF.
- Business profile, logo upload, PAN/VAT numbers, bank details, terms and footer note.
- Product and service management with SKU, category, unit, cost, price, stock tracking and low-stock alerts.
- Stock in, stock adjustments and stock movement history.
- Purchases from suppliers with VAT and weighted-average cost updates.
- Customers and suppliers with phone, address, PAN and VAT numbers.
- Invoice list, search, filters, payments, deletion and automatic stock restoration.
- Dashboard with sales, low stock and recent invoices.
- Reports for sales, output VAT, input VAT, net VAT, estimated profit, top products, daily sales and stock value.
- CSV export for sales, VAT and stock.
- JSON backup, restore and demo data.
- Responsive interface for desktop, tablet and mobile.
- Embedded Bikram Sambat calendar data; no external dependencies or network requests.
- GitHub Pages deployment workflow.
- English and Nepali quick-start documentation.
