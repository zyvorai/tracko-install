<div align="center">

<img src="docs/assets/hero.svg" width="100%" alt="Tracko: freight, finally clear. Logistics TMS for India.">

[![License: Zyvor Production Licence v2.0](https://img.shields.io/badge/license-Zyvor_Production_Licence_v2.0-0071e3)](LICENSE)

[Quickstart](#quickstart) &nbsp;·&nbsp; [Documentation](#documentation) &nbsp;·&nbsp; [Client overview (PDF)](docs/Tracko-Client-Overview.pdf)

</div>

<p align="center"><b>Your trips, shipments and settlements on a hub you run.</b></p>

<img alt="Tracko Control Tower: a fleet map with live trips and open exceptions. Demo data." src="assets/map-control-tower.png" width="840">

*Control Tower on a demo hub. The trips and figures are demo data.*

Tracko is a logistics TMS for India: a hub you run, with desktop, web and phone apps. The source code is private; this repository holds the public guides, brand assets and phone app downloads.

## Quickstart

1. **Desktop (Mac or Windows):** there is no public download. Email <sales@zyvor.dev> for the build and a free 30-day trial key.
2. **Phones:** Driver and Scanner files are in [`downloads/`](downloads). The Android APKs are debug builds. The iPhone IPAs are development builds that install only on registered devices.
3. **Connect:** open **Server / Settings** and enter your hub's address (for example `http://127.0.0.1:8080` or a LAN address).

The [public test guide](PUBLIC_TEST.md) walks through a first pass.

## What you get

<table>
<tr>
<td width="33%" valign="top">

**Control Tower**

Live fleet map on the hub. A demo hub animates simulated GPS; a production hub shows only real pings.

</td>
<td width="33%" valign="top">

**Shipments and billing**

Compliance drawer, LR/CN printing, assignment, settlements and e-Way fields.

</td>
<td width="33%" valign="top">

**Phone apps**

Driver and Scanner, paired to your hub.

</td>
</tr>
<tr>
<td width="33%" valign="top">

**Customer portal**

Sign-in, tracking and carrier pages in English, Hindi and Gujarati.

</td>
<td width="33%" valign="top">

**India connectors**

NIC e-Way, ULIP, WhatsApp and FASTag return demo responses until you put their credentials on the hub. [Integrations](INTEGRATIONS.md)

</td>
<td width="33%" valign="top">

**Your data**

Shipment, GPS and operations data stay on your hub. [Privacy](PRIVACY.md)

</td>
</tr>
</table>

## How it fits together

```mermaid
flowchart LR
  D["Desktop app<br/>Mac or Windows"] --> H[("Your Tracko hub")]
  P["Driver and Scanner<br/>phone apps"] --> H
  C["Web customer portal"] --> H
  H -. "needs your credentials" .-> I["e-Way, ULIP, WhatsApp, FASTag"]
```

## Documentation

| Topic | Pages |
|---|---|
| Testing and rollout | [Public test](PUBLIC_TEST.md) · [Vendor UAT](VENDOR_UAT.md) · [Pilot](PILOT.md) |
| Apps and integrations | [Mobile release](MOBILE_RELEASE.md) · [Integrations](INTEGRATIONS.md) · [WhatsApp](WHATSAPP.md) |
| Privacy and security | [Privacy](PRIVACY.md) · [Security](SECURITY.md) |
| Changes and brand | [Changelog](CHANGELOG.md) · [Logo (SVG)](assets/logo-mark.svg) · [Logo (PNG)](assets/logo-mark-1024.png) |

## Licence

**Free** on up to 3 nodes for your own use, production included.\
**Free to evaluate** for 60 days on any number of nodes (not for production).\
**Anything else** needs a paid order: [pricing](https://zyvor.dev/pricing) · sales@zyvor.dev

Covered by the [Zyvor Production Licence v2.0](LICENSE) with the
[Free Use Addendum](FREE-USE-ADDENDUM.md). Those files are the terms; this is a summary.
Earlier releases keep the licence they shipped with.
