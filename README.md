<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/social/tracko-banner-dark.png">
  <img src="docs/social/tracko-banner-light.png" width="840" alt="Tracko: freight, finally clear. Logistics TMS for India.">
</picture>

[![License: Zyvor Production Licence v2.0](https://img.shields.io/badge/license-Zyvor_Production_Licence_v2.0-0071e3)](LICENSE)

[Quickstart](#quickstart) &nbsp;·&nbsp; [Documentation](#documentation) &nbsp;·&nbsp; [Client overview (PDF)](docs/Tracko-Client-Overview.pdf)

</div>

<img alt="Tracko Control Tower: a fleet map with live trips and open exceptions. Demo data." src="assets/map-control-tower.png" width="840">

*Control Tower on a demo hub. The trips and figures are demo data.*

Tracko is a logistics TMS for India: a hub you run, with desktop, web and phone apps. The source code is private; this repository holds the public guides, brand assets and phone app downloads.

## Quickstart

1. **Desktop (Mac or Windows):** there is no public download. Email <sales@zyvor.dev> for the build and a free 30-day trial key.
2. **Phones:** Driver and Scanner files are in [`downloads/`](downloads). The Android APKs are debug builds. The iPhone IPAs are development builds that install only on registered devices.
3. **Connect:** open **Server / Settings** and enter your hub's address (for example `http://127.0.0.1:8080` or a LAN address).

The [public test guide](PUBLIC_TEST.md) walks through a first pass.

## What you get

| Area | Notes |
|---|---|
| **Control Tower** | Live fleet map on the hub. A demo hub animates simulated GPS; a production hub shows only real pings. |
| **Shipments and billing** | Compliance drawer, LR/CN printing, assignment, settlements and e-Way fields. |
| **Phone apps** | Driver and Scanner, paired to your hub. |
| **Customer portal** | Sign-in, tracking and carrier pages in English, Hindi and Gujarati. |
| **India connectors** | NIC e-Way, ULIP, WhatsApp and FASTag return demo responses until you put their credentials on the hub. [Integrations](INTEGRATIONS.md) |
| **Your data** | Shipment, GPS and operations data stay on your hub. [Privacy](PRIVACY.md) |

## Documentation

| Topic | Pages |
|---|---|
| Testing and rollout | [Public test](PUBLIC_TEST.md) · [Vendor UAT](VENDOR_UAT.md) · [Pilot](PILOT.md) |
| Apps and integrations | [Mobile release](MOBILE_RELEASE.md) · [Integrations](INTEGRATIONS.md) · [WhatsApp](WHATSAPP.md) |
| Privacy and security | [Privacy](PRIVACY.md) · [Security](SECURITY.md) |
| Changes and brand | [Changelog](CHANGELOG.md) · [Logo (SVG)](assets/logo-mark.svg) · [Logo (PNG)](assets/logo-mark-1024.png) |

## License

Source-available under the [Zyvor Production Licence v2.0](LICENSE) (SPDX `LicenseRef-Zyvor-Production-2.0`). Copyright © 2026 Zyvor AI Labs Private Limited.

**Free, with no order** ([Tracko Install Free Use Addendum](FREE-USE-ADDENDUM.md)): evaluate on any number of nodes for 60 days (no production use), or run up to 3 nodes, production included. Other use needs a paid Order.
