---
index: "03"
name: "AgCom"
tag: "Agri-trade compliance"
title: "Compliance rails for Nepal's agriculture: rules, renewals and border-ready dossiers"
description: "Compliance for Nepal's agricultural trade at home, at the border and abroad: dated rules by HS code, renewals on the Bikram Sambat calendar, NepalGAP and pre-validated export dossiers."
status: "Core built · Phase 1 from Q1 2027"
media:
  - ../../assets/images/pitch/agcom/kanyam-tea-garden-ilam.jpg
metricsImage: ../../assets/images/pitch/agcom/kanyam-tea-road-ilam.jpg
stats:
  - { label: "Agri imports", value: "Rs 434 bn" }
  - { label: "NepalGAP", value: "246 pts" }
  - { label: "Frameworks", value: "6" }
  - { label: "Languages", value: "नेपाली · EN" }
highlights:
  - "Rules keyed on HS code, route, end-use and date"
  - "246-point NepalGAP checklist and evidence vault"
  - "Farm and lot records from INATrace"
  - "Nepali and English, in the app and every PDF"
pitch: /pitch/agcom
---

## The problem

Trading agricultural goods in and out of Nepal means keeping up with many rulebooks at once:

- **Identity and domestic rules.** Registration, PAN/VAT, tax clearance, EXIM code and the NNSW account, plus Food Act 2081 licences, MRP labels, input rules and NepalGAP.
- **Six to eight import gates.** Plant and animal quarantine, DFTQC food import certificates, pesticide-residue screening, labelling, LPCO quotas and NRB foreign-exchange rules.
- **Split export paperwork.** Phytosanitary and origin certificates, DFTQC inspection, organic certification and forest or CITES permits, each with its own renewal cycle.
- **Fast-moving foreign rules.** India (SWIFT 2.0, FSSAI, Tea Board), China, the EU (EUDR), the US and Japan change faster than Nepali law does.

## How AgCom works

1. **Capture the first mile.** Cooperatives and factories record farmers, plots, spray logs, harvests and lots in INATrace. Importers start in AgCom directly.
2. **Evaluate the rules.** AgCom matches the 8-digit HS code, direction, route and end-use against dated rules, and tracks permits, lab reports, quotas and renewals in both Bikram Sambat and Gregorian dates.
3. **Freeze the dossier.** Before the truck moves or the auditor arrives, AgCom produces pre-validated SWIFT 2.0, EUDR or NepalGAP packs and stores them in the evidence vault.

## What is built today

- **Web app in Nepali and English**, with organisations, credentials and a renewal calendar on the Bikram Sambat calendar
- **Rule packs with golden tests:** every rule is tested against known cases and reviewed by two people before it is published
- **Consignments and an evidence vault:** evidence is stored once and reused across consignments and frameworks
- **Continuous assurance:** six frameworks, including the 246-point NepalGAP checklist, with policies, risks, supplier checks and an auditor workspace
- **A shared workspace** for staff, lawyers and auditors, where customs agents can work across their clients' consignments
- **A trust centre and PDFs:** a public page for buyers and bilingual readiness reports

## Rule packs by value chain

| Value chain | What goes in | What comes out | Status |
| --- | --- | --- | --- |
| Vegetables & fruit | Spray logs, harvest intervals | NepalGAP, Food Act 2081, residue limits | Built |
| Coffee (HS 0901) | Plot polygons, harvest dates | EUDR GeoJSON, FDA, organic | Q1 2027 |
| Tea (HS 0902) | Factory, grade, end-use | Tea Board, NFFRL, FSSAI, SWIFT 2.0 | Q2 2027 |
| Large cardamom | Lot origin, drying, grade | Phyto, origin, DFTQC, Gulf limits | 2027 |
| Herbs & NTFPs | Scientific name, wild or cultivated | CITES and DPR screening, China herb protocol | 2028 |

## Who it is for

- **Importers and edible-oil refiners**, who face six to eight gates and NRB letter-of-credit rules on every shipment
- **Exporters and cooperatives** of tea, large cardamom, coffee, ginger and herbs, facing changing foreign testing rules
- **Customs agents and forwarders**, who manage compliance for many traders at once
- **Farms and producer groups**, with NepalGAP self-assessment at no cost to the farmer
- **Food processors and retailers**, who need Food Act 2081 licences, MRP and bilingual labels, and batch recall

## Roadmap

- **Now:** the assurance engine, frameworks and NepalGAP self-assessment are built and ready to demo.
- **Q1 2027:** Phase 1 goes live with the BS/AD calendar, the HS rules engine and the coffee pack with EUDR GeoJSON, alongside the first design partners.
- **Q2 2027:** the tea pack, with Tea Board, NFFRL and FSSAI rules and pre-validated India SWIFT 2.0 dossiers.
- **H2 2027:** an import-gate orchestrator for refiners and traders, plus China's registration and label rules.
- **2028:** GlobalG.A.P., HACCP, ISO 22000, and EU, Japan and Gulf residue benchmarks.
