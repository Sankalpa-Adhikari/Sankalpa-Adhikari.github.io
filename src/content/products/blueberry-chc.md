---
index: "01"
name: "Blueberry CHC"
tag: "Machinery hire"
title: "An open-source operating system for Custom Hiring Centres and machinery owners in Nepal"
description: "Bookings, scheduling, billing and maintenance for Custom Hiring Centres, private hire businesses and one-tractor owners, with apps for the office, the operator and the farmer."
status: "Core built · pilot from Q1 2027"
media:
  - ../../assets/images/pitch/chc/farmer-tractor-chitwan.jpg
metricsImage: ../../assets/images/pitch/chc/combine-harvester.jpg
stats:
  - { label: "PMAMP CHCs", value: "599" }
  - { label: "Clients", value: "3 apps" }
  - { label: "Backend modules", value: "23" }
  - { label: "Languages", value: "नेपाली · EN" }
highlights:
  - "Tractors, tillers, harvesters and threshers for hire"
  - "Web console, provider app and farmer app"
  - "Nepali & English, Bikram Sambat, bigha / ropani, NPR"
  - "Open source and self-hostable on one VM"
pitch: /pitch/blueberry-chc
---

## The problem

Custom Hiring Centres (CHCs) put tractors, tillers, harvesters and threshers within reach of farmers who could never buy them. Nepal has 599 cooperative and farmer-group CHCs under PMAMP alone, holding about NPR 292 crore of subsidised machinery. Many of them struggle with the same things:

- **No records, no accounts.** Hours, revenue and costs are rarely tracked, so no money builds up for servicing or replacing worn-out machines.
- **The driver runs dispatch.** Scheduling often falls to the driver, not the management committee, and machines lose hours travelling between badly planned jobs.
- **Leakage in the field.** Fuel, punctures and repairs get over-reported, and some jobs are done but never reported back.
- **Maintenance gets skipped.** Budgets, spare parts and inflated repair bills mean machines miss their service before the peak season.
- **Prices set low and frozen.** Member rates often cannot cover a good operator's wage and repairs, and they do not move when diesel does.
- **Idle machines, invisible demand.** Farmers outside the cooperative often don't know the service exists, and most machines sit idle off-season.

## What Blueberry CHC does

One platform runs a machinery-hire business end to end, from a farmer's request to the bill and the next service. It has three clients.

### Web console, for the office

- Booking inbox and schedule board
- Fleet, implements, documents and meters
- Rate cards by hour, day, area or fixed price
- Invoices, receipts, dues and operator cash
- Reports on jobs, machines, drivers and revenue

### Provider app, for owners and operators

- Owner mode: requests, a quick job and a bill in a few screens
- Operator mode: today's jobs, checklists and timers
- Hour-meter photos and GPS-walked field areas
- Late entry by work report when there is no signal
- Damage reports, papers to renew and meter readings

### Farmer app, for farmers

- Find a CHC by name or nearby service area
- See prices by machine and service
- Request a booking and track its status
- Bills, receipts and credit notes
- Ratings, reviews and complaints

## Built for Nepal

Blueberry CHC works in Nepali and English, on the Bikram Sambat calendar, with local land units (bigha, kattha, ropani) and prices in NPR. Farmers can book an outcome, such as "till 3 kattha", and get an SMS bill, and assisted and phone bookings work just as well as the app.

## Who it is for

- **PMAMP and programme-funded CHCs** that need records and reports for their funders.
- **Private hire businesses** with mixed fleets and hired operators, where cutting leakage pays for the software.
- **Individual owner-operators.** They deliver most of Nepal's machinery services, and one provider model serves a one-tractor owner and a 200-machine CHC alike.
- **Farmers, cooperatives and FPOs** who want to know when the machine will come and what it will cost.
- **Funders and local government**, such as PMAMP units, provinces, municipalities and Krishi Gyan Kendras, who need utilisation and reach data from the CHCs they finance.

## Where it stands

- **Now:** the core is built: 23 backend modules, the web console, the provider app and the farmer app, in Nepali and English. It is in testing, ahead of a pilot.
- **Q1 2027:** field discovery with CHCs, owners and farmers, then a pilot in which 3 to 5 CHCs and about 10 owners run every booking, job and bill on the platform, from the spring wheat harvest through the monsoon paddy season.
- **H2 2027:** credit notes, receivable ageing, expenses and fuel logs, maintenance plans, subsidy lines and programme claims.
- **2028:** a marketplace with ranked discovery, requests to several providers, waitlists and live tracking.

## Open source

The server is licensed under AGPL-3.0 and the apps under Apache-2.0, and the whole platform can be self-hosted on a single virtual machine. A CHC or a programme keeps its own data and is never locked in.
