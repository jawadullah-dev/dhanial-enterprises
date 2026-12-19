# Data Cleaning & Media Notes

## Excluded Listings (`hidden: true` in `data/listings.ts`)
1. `dha-phase-5-commercial-zone-c1-8-marla-expressway-commercial-plot` — Excluded because source data marked it *"listing marked no longer available"*.
2. `dha-phase-5-sector-f1-10-marla-residential-plot` — Excluded because source data marked it *"listing marked no longer available"*.
3. `eiffel-tower-nishat-plaza-1-bedroom-furnished-apartment` — Excluded because exact location was unconfirmed (*"DHA Islamabad area (confirm exact location)"*).

## Rewritten Fields & Cleaning Rules Applied
- **Internal research notes removed**: Stripped phrases containing `"claim"`, `"confirm"`, `"in post"`, `"mentioned in listing"`, `"contact <name>"`, `"own/biana"`, `"membership fee only"`, `"authorised dealer ... claim"`, and team member names/numbers (`Muhammad Shahroom`, `Ali Mehfooz`).
- **Stale deadline removed**: Removed *"down-payment deadline was extended to 4 Nov 2026 in post"* from `margalla-enclave-3rd-ballot-plots-5-10-20-marla`.
- **Portal names & source IDs removed**: Stripped all references to Zameen, Lamudi, RealProperty, and source IDs. Normalized `postedDate` to ISO (`YYYY-MM-DD`) and display format (`Posted Nov 2026`).
- **Price normalization**:
  - `"Price on call — 3-year installment or cash"` → `"Price on request · 3-year installment or cash"` (`priceKind: "on-request"`).
  - `"PKR 135,000/month final (listed 140,000)"` → `"PKR 135,000 / month"` (`priceKind: "rent-month"`).
  - `"Invoice PKR 17 crore; own/down payment PKR 2.75 crore"` → `"Invoice PKR 17 Crore"` with secondary line `"Down payment PKR 2.75 Crore · 3-year installment plan"` (`priceKind: "invoice"`).
  - `"PKR 30 crore per kanal"` → kept as `"PKR 30 Crore / Kanal"` (`priceKind: "per-kanal"`); total not computed.
  - `pricePKR` is populated **only** when `priceKind` is `"total"` or `"rent-month"` for sorting and budget filtering.
- **WhatsApp prefills**: Regenerated cleanly from title, location, and cleaned priceLabel (`Assalam o Alaikum, mujhe is property ki details chahiye: {title}, {location} ({price})`), replacing the raw JSON `whatsappEnquiry` strings.
- **Size formatting**: `61 marla` formatted as `"3 Kanal 1 Marla"`; `20 marla` as `"1 Kanal"`; apartment marla figures prefixed with `≈` (e.g. `"≈ 13.1 Marla"`).

## Unused Media in Pack
- `videos/2026-10-23-margalla-enclave-video.mp4` — **Unused**. Contains an expired 4 Nov 2026 deadline and third-party CDA / DHAI logos.
- `images/frames/2026-10-23-margalla-enclave-video-1.jpg`, `-3.jpg`, `-5.jpg` — **Unused**. Identical letterboxed frames from the same video showing the expired 4 Nov 2026 deadline and third-party CDA / DHAI marks.
