---
index: "02"
name: "INATrace"
tag: "Traceability · EUDR"
title: "Open-source traceability from farm plot to buyer, with order placement and EUDR due diligence"
description: "Open-source traceability for agricultural supply chains: farmers, plots, deliveries, processing, payments, buyer orders and EUDR-ready GeoJSON dossiers."
status: "Contributing to V3 · Nepal pilot from Q1 2027"
media:
  - ../../assets/images/pitch/inatrace/inatrace-landing.jpg
metricsImage: ../../assets/images/gallery/tea-picking-ilam.jpg
stats:
  - { label: "Origin", value: "GIZ · BMZ" }
  - { label: "Home", value: "AgStack" }
  - { label: "Licence", value: "MPL-2.0" }
  - { label: "First chain", value: "Coffee" }
highlights:
  - "Farmer profiles, deliveries, processing and payments"
  - "Plot polygons, FAO GeoID and GeoJSON export for EUDR"
  - "Buyer orders and QR product pages"
  - "Contributing to the V3 web app and backend"
pitch: /pitch/inatrace
---

## The problem

Most smallholder cooperatives still run on paper ledgers. Deliveries, weights and payments live in notebooks, so a cooperative cannot prove what it bought, from whom, or what it paid. Once lots are blended and processed, the link back to the farmers and plots is gone, and with it any premium for quality or sustainability.

Buyers and regulators now ask for exactly that link. The EU Deforestation Regulation (EUDR) needs the geolocation of every plot behind a shipment, and proof that no forest was cleared after 2020. Most smallholder plots have never been mapped, and proprietary traceability tools are priced per farmer or per user, for multinationals rather than a 300-member cooperative.

## What INATrace does

INATrace follows produce from a smallholder's plot to the final product. Products, units, processing steps and facilities are configured per value chain, so it works for coffee, tea, large cardamom, spices, honey and more.

### Farmers and plots

- Farmer profiles with QR cards and bank details
- Plots as GeoJSON points or polygons, with areas computed
- FAO GeoID lookup and a Whisp deforestation check
- Import from KoboToolbox and spreadsheets

### Stock and processing

- Deliveries from farmers and collectors
- Processing steps with inputs, outputs and evidence
- Stock by facility that never loses the link to the farm
- A dashboard of deliveries and processing yield

### Payments

- Payments to farmers and collectors, including bulk payments
- Per-farmer payment history
- Excel, PDF and CSV exports, in multiple currencies

### Orders and products

- Buyers place orders against traceable stock
- A QR code on every order item
- A public product page showing the producers, fair prices and quality

## EUDR due diligence in five steps

1. **Map the plots.** Walk the boundary in the field app, or import points and polygons.
2. **Check the risk.** Register each plot's FAO GeoID and check deforestation risk after the 2020 cut-off in Whisp.
3. **Link deliveries.** Every delivery is tied to its farmer, and so to the plots it came from.
4. **Keep the chain.** Processing and blending keep the links, so a lot always knows its plots.
5. **Export the dossier.** One click exports the GeoJSON of every plot behind a shipment, ready for the buyer's due-diligence statement.

## Where it comes from

INATrace was built in 2020 for INA, the Initiative for Sustainable Agricultural Supply Chains, implemented by GIZ and funded by Germany's BMZ. It started with women's coffee cooperatives in Rwanda, linked producer organisations in Honduras to buyers in Germany and the United Kingdom, and is listed in the European Commission's due-diligence navigator for partner countries. It is licensed under MPL-2.0 and governed in the Linux Foundation's AgStack community.

## Our work on INATrace

Blueberry Labs has contributed to INATrace V3 since September 2026, with all work going upstream to AgStack:

- **A new web app** in React and Refine, replacing the Angular frontend
- **Trustworthy plot data:** GeoJSON validation, correct hectare areas and FAO GeoID resolution on import
- **Reliability and security:** concurrency fixes, property and mutation tests, and route-by-route authorisation tests
- **Documentation and releases:** getting-started, configuration and API guides, and versioned container images

The V3 public beta is planned for the end of December 2026. From Q1 2027 we plan to pilot INATrace in Nepal: coffee first, then tea and large cardamom, with cooperatives and an exporter mapping plots, recording deliveries and shipping with a GeoJSON dossier.

Read more in the [INATrace case study](/case-studies/inatrace-open-traceability-for-eudr).
