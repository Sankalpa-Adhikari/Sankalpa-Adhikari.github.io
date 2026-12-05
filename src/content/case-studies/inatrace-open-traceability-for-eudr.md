---
src: ../../assets/images/pitch/inatrace/inatrace-landing.jpg
date: "Dec 2026"
title: "INATrace: Open Traceability for EUDR"
subtitle: "How we are helping take an open-source, farm-to-buyer traceability platform to V3, and preparing to bring it to cooperatives in Nepal."
---

## The problem

Most smallholder cooperatives still keep their records on paper. Deliveries, weights and payments go into notebooks, so a cooperative cannot easily prove what it bought, from whom, or what it paid. Once lots are blended and processed, the link back to the farmers and plots is lost, and so is any premium for quality or sustainability.

Buyers now need that link. The EU Deforestation Regulation (EUDR) asks for the geolocation of every plot behind a shipment of coffee, cocoa, soya, rubber, palm oil, cattle or wood, and proof that no forest was cleared after 2020. Large operators are in scope from 30 December 2026, and micro and small operators from June 2027. Most smallholder plots have never been mapped.

Proprietary traceability platforms charge per farmer or per user, which is fine for a multinational and too much for a 300-member cooperative. The data also often stays with the vendor or the buyer, so the cooperative cannot reuse it for its next buyer.

## What INATrace is

[INATrace](https://github.com/INATrace) is open-source traceability software for agricultural supply chains, from a smallholder's plot to the final product. It was built in 2020 for INA, the Initiative for Sustainable Agricultural Supply Chains, implemented by GIZ and funded by Germany's BMZ. It is licensed under MPL-2.0 and is now part of the Linux Foundation's AgStack community, with open, vendor-neutral governance.

It started with coffee:

- **Rwanda, 2020:** a pilot with women's coffee cooperatives and RWASHOSCCO, where every farmer got a digital ID and every bag a QR code. Safer Rwanda then scaled it to more cooperatives and buyers.
- **Honduras, 2023:** three producer organisations were linked to exporters and buyers in Germany and the United Kingdom.
- **EUDR era:** INATrace was listed in the European Commission's due-diligence navigator for partner countries, and plot mapping and GeoJSON export were added for EUDR.

## What it does for a cooperative

- **Farmers and plots:** farmer profiles with QR cards; plots as GeoJSON points or polygons with computed areas; FAO GeoID lookup and a Whisp deforestation check; import from KoboToolbox and spreadsheets.
- **Stock and processing:** deliveries from farmers and collectors, processing steps with inputs and outputs, and stock by facility that never loses the link to the farm.
- **Payments:** payments to farmers and collectors, bulk payments, per-farmer history, and exports to Excel, PDF and CSV.
- **Orders and products:** buyers place orders against traced stock, every order item carries a QR code, and a public product page shows the producers, the prices paid and the quality.

For EUDR due diligence, the flow is five steps: map the plots, check the deforestation risk, link each delivery to its farmer and plots, keep those links through processing and blending, and export the GeoJSON of every plot behind a shipment in one click.

## Our contribution: INATrace V3

Blueberry Labs started contributing to INATrace V3 in September 2026. All of the work goes upstream into the AgStack project:

- **A new web app:** React 19 and Refine replace the Angular frontend, so it is faster, more accessible and easier for new contributors to extend.
- **Trustworthy plot data:** GeoJSON validation, correct hectare areas, and FAO GeoID resolution when farmers are imported.
- **Reliability:** concurrency fixes for stock and transactions, property and mutation tests, and a safe database upgrade path.
- **Security:** route-by-route authorisation tests and a documented roles-and-permissions model.
- **Documentation:** getting-started, configuration and API guides, published on docs.agstack.org.
- **Releases:** a versioned release pipeline that publishes official container images.

The V3 public beta is planned for the end of December 2026.

## What comes next: a Nepal pilot

Nepal is the next country on INATrace's map. In the first quarter of 2027 we plan to pilot it with coffee, then tea and large cardamom: cooperatives and one exporter will map their plots, record deliveries, ship with a GeoJSON dossier and launch the first scan-to-story product pages. From June 2027, when EUDR reaches small operators, we plan to onboard more cooperatives and value chains.

## Why open source matters here

- **No per-farmer fees:** a cooperative pays for hosting and support, not for every member it registers.
- **The cooperative owns its data:** it can self-host or use a hosted instance, export everything and leave at any time.
- **Operations, not just compliance:** deliveries, processing, stock and farmer payments are built in, so the traceability data comes from the cooperative's daily work.
- **Shared governance:** the roadmap sits in the Linux Foundation's AgStack, not with a single vendor.

Learn more about [INATrace](/products/inatrace), including its features and roadmap.
