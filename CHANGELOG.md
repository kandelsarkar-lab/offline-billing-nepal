# Changelog

All notable changes to this project are documented here. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Planned

- Nepali UI language toggle.
- Customer credit ledger.
- Sales and purchase returns.
- Multi-store support.
- Optional encrypted backup to a location the user chooses.

### Fixed

- Mixed-mode live speech (नेपाली + English) now rotates to the next language when a recognizer ends silently with no speech in the current language. Previously it restarted the same language forever, so speech in the other language was never heard.
- Live speech results are now read with the standard Web Speech API shape (alternatives via `result[i]`, count in `result.length`). Previously the code read a non-existent `result.alternatives` property, so every transcript looked empty and no items were ever added from live speech.
- Hands-free auto bill now adds new items that have a spoken price (same as “Speak to add”), instead of sending them to the review list.
- Voice bill items no longer fall back to the inventory price when no rate is spoken. The rate is only used if it was said in the voice/text.
- Bill items added from voice (hands-free auto bill, “Speak to add”) now use the spoken item name, not the matched product's inventory name.

## [1.7.0] - 2026-12-26

### Added

- **58 mm thermal receipt printing** alongside 80 mm and A4. Invoice preview now has paper-size tabs (A4 / Thermal 58mm / Thermal 80mm) that switch the preview and the Print button, plus a **Thermal 58mm** option in Settings → Default print size. The 58 mm layout uses a compact receipt width, smaller type and safe wrapping for long names, and sets `@page{size:58mm auto;margin:2mm}` for printing.
- **Mixed-language voice recognition (नेपाली + English, default):** listens in both languages at once, picks the best ASR alternative, and deduplicates overlapping transcripts so the same spoken line is not added twice.
- **Hands-free auto bill:** when enabled on Voice Bill (or Settings → Voice billing), confident spoken items are added straight into the current bill with stock checks while uncertain lines stay in the review panel. The Voice Bill page shows the live current bill total and a Save now shortcut.
- **Richer offline voice parser:** glued Devanagari/Romanized number words (`दुईसयबीस`), implicit multi-item splitting without “and” (`चिनी २२० तेल ३१०`), new items with a spoken price, extra units and currency variants, and commands such as `print bill`, `repeat total`, `बिल प्रिन्ट गर` and `जम्मा कति भयो`.
- Incremental microphone accumulation on Voice Bill so each spoken phrase adds to the bill instead of replacing the previous phrase.

### Fixed

- Live microphone no longer starts two simultaneous Web Speech recognizers (which browsers do not support and which broke recognition). Mixed mode now uses a single recognizer with automatic restart, `no-speech` language fallback (नेपाली → English) and network-retry handling.

### Changed

- Auto-print after saving now respects the configured default print size (A4, 58 mm or 80 mm).
- Updated the app version to `1.7.0` and refreshed the offline app cache.

## [1.6.0] - 2026-12-13

### Added

- **Offline (on-device) speech, when the browser supports it.** The Voice Bill page now checks for an on-device speech engine before starting the mic, prefers it automatically, and shows whether recognition is on-device or using the browser's online service.
- **Download offline language pack** button using the browser's speech-recognition language-pack API, with download progress, success and failure messages.
- **Offline only** switch (also in Settings → Voice billing) that refuses cloud recognition so microphone audio is never sent to a speech provider.
- **Speak to add on New Bill.** A mic button in the Items card listens and adds matched products straight into the open bill, including quantity, rate, customer, payment method and cash received — without leaving the billing page. A language chip switches Nepali/English in place.
- Voice engine status chips and a live interim transcript on the billing page.

### Changed

- Voice privacy notes now distinguish on-device recognition from the browser's online fallback.
- Updated the app version to `1.6.0` and refreshed the offline app cache.

## [1.5.0] - 2026-12-13

### Added

- **Voice billing (Nepali + English):** a new **Voice Bill** page turns shop speech into a reviewable bill. Speak or type phrases such as “दुई किलो चिनी दुई सय बीस रुपैयाँ” or “2 kg sugar at 110 rupees” and the app fills item, quantity, rate and discount.
- Offline deterministic parser (no cloud parser, no API key) for Nepali, English and romanized Nepali, including number words, “साढे”/half quantities, units, rate markers, percentages, customer names and payment methods.
- Microphone entry points on the dashboard, New Bill items card and Voice Bill page, with Nepali (`ne-NP`) and English (`en-IN`) language chips, live interim transcript, and a typed-transcript fallback when live speech is unavailable.
- Editable recognized-bill cards with confidence badges, product reassignment, quantity/rate/discount editing, undo, clear, per-line remove and totals preview.
- Voice commands for **undo**, **clear bill** and **save bill** in both languages.
- **Learned product names:** confirming a spoken match saves the phrase as an alias on the product, so the next bill recognizes it automatically. Aliases are editable in the product form, searchable in billing, and included in the product CSV template/export/import.
- Optional **speak total aloud** and **auto-add to current bill** voice settings; review-before-adding stays the default.
- Demo products and customers now include Nepali/English voice aliases.
- Voice privacy notes: typed bills stay fully offline; live microphone audio is handled by the browser speech service and is not recorded or stored by the app.

### Changed

- Updated the app version to `1.5.0` and refreshed the offline app cache.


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
