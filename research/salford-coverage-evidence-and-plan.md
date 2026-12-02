# Salford Coverage: Evidence Audit And Page Plan

> Update 2 December 2026: a wider postcode audit found the M9/M40 Moston, Harpurhey and Newton Heath belt and the Rochdale service pages are stronger underserved opportunities. See `research/postcode-coverage-gaps.md`. This note remains the Salford evidence record.

Status: research and planning note. No Salford pages have been published yet.
Date: 2 December 2026.

## Bottom Line

The repository does not currently support "loads of jobs" in Salford.

The only review source with location data is Checkatrade. Of the 105 Checkatrade reviews in `src/_data/reviews.json` (106 live on the API), 8 fall in Salford postcode districts. Six of those are in districts wholly inside Salford; two are in split districts and may be outside the borough. The extra live review is in M29, another split Salford/Wigan district, so there may be a ninth but the address is not public. None of the review text names a Salford town. The other 67 reviews (Google, Facebook, Trustpilot) have no postcode at all, so a Salford job could be among them, but it cannot be evidenced from the repository.

What the eight reviews do support is electrical work: consumer unit replacement, EICR remedial work, a rewire, cooker and socket work, lighting, smoke alarms, and one solar panel removal for a re-roof. They do not support a completed solar PV, battery, or EV charger installation in Salford.

The sensible plan is therefore:

1. Publish a factual Salford hub and the electrical pages the evidence actually backs.
2. Publish the solar and EV pages as service-area pages with no claim of a completed Salford install, unless Ashley can supply one.
3. Hold the town-level pages until Ashley confirms the addresses or supplies job records.
4. Ask Ashley for the job list he is thinking of. If there really are dozens of Salford jobs, that list is the missing dataset, not another review scrape.

## Sources Checked

- `src/_data/reviews.json` and `src/_data/reviews/*.json`: 172 reviews total. 105 Checkatrade, 43 Google, 16 Facebook, 8 Trustpilot.
- Live Checkatrade consumer API for company `1110420` on 2 December 2026: 106 reviews. Used only to check the repo was not missing a Salford review. It is one review ahead; the missing review is in M29, a split Salford/Wigan district, so it may or may not be a Salford job.
- Checkatrade public profile: 106 reviews, 9.71/10, member since May 2022. The profile shows job-location outcodes on individual reviews but no full addresses.
- `social-posts/`, `instagram-posts/`, `research/` (before this note was added) and `src/`: no Salford, Eccles, Swinton, Walkden, Worsley, Pendlebury, Irlam, Cadishead, Boothstown, Monton, Ordsall, Weaste, Langworthy, Seedley, Kersal, Agecroft, Pendleton, Patricroft, Little Hulton, Astley or Tyldesley place names.
- `beeper-export/`: 212 WhatsApp messages, no Salford postcodes or place names.
- `email/`: four images, no usable address data.
- `postcodes.io` outcode lookup: used to map each postcode district to its admin district and wards.
- `grades/` CSVs: no Salford query data present.

## What The Checkatrade Data Shows

### Review counts by source

| Source | Reviews | Postcode available |
|---|---:|---|
| Checkatrade | 105 | 105 |
| Google | 43 | 0 |
| Facebook | 16 | 0 |
| Trustpilot | 8 | 0 |
| **Total** | **172** | **105** |

### Salford postcode districts

Salford Metropolitan Borough spans these postcode districts:

| Outcode | Admin district | Wards / places the outcode touches |
|---|---|---|
| M3 | Manchester and Salford | Salford city centre fringe, Manchester city centre |
| M5 | Salford | Ordsall, Weaste and Seedley, Quays, Pendleton and Charlestown |
| M6 | Salford | Pendleton, Weaste, Claremont, part of Eccles |
| M7 | Bury, Manchester and Salford | Broughton, Kersal and Broughton Park (Salford); Cheetham, Crumpsall (Manchester); St Mary's (Bury) |
| M27 | Salford | Swinton, Pendlebury, Clifton, part of Worsley and Westwood Park |
| M28 | Salford and Wigan | Walkden, Worsley, Boothstown, Little Hulton; Astley and Tyldesley (Wigan) |
| M29 | Salford and Wigan | Boothstown and Ellenbrook (Salford); Astley, Atherton and Tyldesley (Wigan) |
| M30 | Salford | Eccles, Barton and Winton, Higher Irlam and Peel Green, small overlaps with Weaste and Worsley |
| M38 | Salford | Little Hulton, Walkden |
| M44 | Salford | Irlam, Cadishead |
| M50 | Salford | Salford Quays, MediaCity, Pendleton and Charlestown, Weaste and Seedley |

### Reviews found

Eight Checkatrade reviews are in Salford postcode districts.

| # | Outcode | Status | Likely area | Date | Category | Work | Rating | Review ID |
|---|---|---|---|---|---|---|---|---|
| 1 | M5 | Confirmed Salford | Ordsall / Weaste / Quays / Pendleton | 2025-11-21 | Electrician | Consumer unit replacement | 10 | `019aa7d6-1304-7139-b9e6-16445ba36885` |
| 2 | M5 | Confirmed Salford | Ordsall / Weaste / Quays / Pendleton | 2024-06-08 | Electric Cookers | Cooker circuit wiring, existing wiring fault made safe | 9.75 | `166f9a7d-2162-4740-a9fb-20765ddc682c` |
| 3 | M5 | Confirmed Salford | Ordsall / Weaste / Quays / Pendleton | 2022-05-17 | Electrician | Smoke alarm replacement | 10 | `6bcfc680-bca8-4627-9fb1-55d79eda2eb9` |
| 4 | M50 | Confirmed Salford | Salford Quays / MediaCity / Pendleton / Weaste | 2024-05-22 | EICR | EICR remedial work and certificate | 10 | `e67e2c64-71fd-4218-b969-3b246c7c7bfe` |
| 5 | M27 | Confirmed Salford | Swinton / Pendlebury / Clifton | 2022-05-09 | Electrician | Light fittings, fault finding and repair | 9.5 | `4693e271-8942-4e09-bd9a-7e19cb5a56d7` |
| 6 | M38 | Confirmed Salford | Little Hulton / Walkden | 2023-09-19 | Electrician | Rewire and removal of old wiring | 10 | `c9967d53-a96b-4a15-991d-f360c5b1b939` |
| 7 | M28 | Probable Salford | Walkden / Worsley / Boothstown / Little Hulton (or Wigan) | 2022-05-17 | Electrician | Ceiling lights, sockets, cooker, hob and extractor | 10 | `e9f63a51-c741-4ae6-a085-fe769ae05544` |
| 8 | M7 | Probable Salford | Broughton / Kersal (or Manchester / Bury) | 2026-10-14 | Solar Panel Servicing / Repair | Solar panels removed for a new roof | 9.67 | `01a139d7-4df7-70e0-adeb-1a100be2dca3` |

### What this means

- **Borough-level evidence is real but thin.** Six reviews are in districts wholly inside Salford. Two more are in split districts. That is not "loads" next to the 39 M24 reviews, which are the Middleton and North Manchester core.
- **Town-level attribution is not available.** Checkatrade exposes only the outcode. A M5 review could be Ordsall, Weaste, the Quays or Pendleton. A M27 review could be Swinton, Pendlebury or Clifton. Do not put a town name into a review quotation or case study without Ashley confirming the address.
- **The work is mostly electrical.** Only one review is solar-related, and it is a removal and refit for a re-roof, not a new solar installation.
- **No Salford commercial, battery or EV charger job is evidenced.** Those pages can still describe the service, but they cannot claim a local completed job.
- **The 67 blank-postcode reviews are the possible hiding place.** Google, Facebook and Trustpilot do not expose a postcode. If Ashley recognises Salford customers among them, they can be added to the evidence set with the customer's permission.

## Town-By-Town Evidence

| Area | Postcode district | Evidence in the repository | Confidence | Recommendation |
|---|---|---|---|---|
| Salford city centre, Ordsall, Weaste, Pendleton, Charlestown | M3, M5, M6, M7, M50 | 5 reviews: 3 x M5, 1 x M50, 1 probable M7 | Confirmed at borough level; town unknown | Cover in the Salford hub and service pages now |
| Salford Quays and MediaCity | M50 | 1 EICR review | Confirmed Salford | Hub section; later apartment and leasehold battery guidance |
| Broughton, Kersal, Higher Broughton | M7 | 1 probable solar removal review | Probable; M7 also covers Manchester and Bury | Hub section; town page only after Ashley confirms the address |
| Swinton | M27 | 1 lighting and fault-finding review | Confirmed Salford; town likely but not certain | Town page candidate after one more confirmed job or photo |
| Pendlebury and Clifton | M27 | Same review as Swinton | Confirmed Salford; town unknown | Fold into the Swinton or Salford hub copy, not a separate page yet |
| Eccles, Monton, Patricroft, Winton | M30 | None | No review evidence | Hub section only; no town page yet |
| Worsley and Boothstown | M28 | 1 probable lights, sockets and cooker review | Probable Salford; could be Wigan | Hub section; no town page yet |
| Walkden | M28, M38 | 1 probable M28 job; the M38 rewire could also be Walkden | Probable; town unknown | Town page candidate after confirmation |
| Little Hulton | M38 | 1 rewire review; could be Little Hulton or Walkden | Confirmed Salford; town not certain | Strongest small-town candidate after confirmation |
| Irlam and Cadishead | M44 | None | No review evidence | Hub section only; no town page yet |

Urmston, Stretford, Sale and Trafford Park are Trafford, not Salford. Tyldesley and Astley are Wigan. Do not fold them into the Salford pages.

Rows overlap where a postcode district crosses more than one town, and where one review could sit in more than one area. The eight reviews are eight jobs, not eight per row.

### Property Notes For The Hub

Use these as survey prompts, not as claims about every street:

- **Broughton, Kersal and Higher Broughton:** Victorian and Edwardian terraces, larger semis and some mansion flats. Slate roofs, bays, chimneys and dormers split the usable roof into sections.
- **Pendleton and Charlestown:** older terraces alongside post-war regeneration and flats. Flat roofs and shared access need thinking about before scaffolding.
- **Swinton, Pendlebury and Clifton:** interwar and post-war semis are the common shape, with terraces nearer the centres and newer estates on the edges.
- **Eccles, Monton, Patricroft and Winton:** a mix of terraces, semis and larger Victorian villas around Monton, with plenty of flat-roofed extensions and outbuildings.
- **Worsley and Boothstown:** larger detached and semi-detached houses, period cottages near the village, and mature trees that make shade a real survey question.
- **Walkden and Little Hulton:** post-war semis, terraces and newer estates, with a mix of pitched and flat roofs.
- **Irlam and Cadishead:** terraces and semis with generally open aspects, but roof condition and extension layouts vary street by street.
- **Salford Quays, Ordsall and MediaCity:** apartments, townhouses and conversions. Leasehold, freeholder permission, roof rights and communal parking are the first questions, not the panel count.

## Page Architecture

Use the existing site pattern: one location hub plus service pages tagged with the town slug. The hub layout will pick up the service pages automatically and list them in `order`.

```
/salford/                                      borough hub
/salford/solar-and-battery-installations/      service page
/salford/electric-vehicle-charger-installations/
/salford/electrical-safety-inspections-eicr/
/salford/consumer-unit-upgrades/
/salford/solar-panel-removal-refit/
/salford/commercial-solar-installations/       hold
/salford/home-battery-installations/           hold
```

Town hubs are a later phase, not part of the first release:

```
/swinton/       after a second confirmed job
/little-hulton/ after Ashley confirms the M38 address
/walkden/       after Ashley confirms the M28/M38 address
/worsley/       after a confirmed job and enough local detail
/eccles/        after a confirmed job
/irlam/         after a confirmed job
```

Do not create all the town hubs at once. Six thin Salford town pages will compete with each other and with the hub. The Salford hub can cover every town with its own H2 or H3, which is how the Bolton hub handles Farnworth, Great Lever, Horwich and the rest.

## Page-By-Page Plan

### 1. Salford hub

- URL: `/salford/`
- File: `src/locations/salford.md`
- Layout: `location-root.html`
- Tags: `location`
- Title: `Solar Panel Installation in Salford | Renegade Solar`
- Description: `MCS-certified solar panel and battery installations across Salford, plus EV chargers, EICRs and electrical work from a Prestwich-based installer.`
- H1: `Solar Panel Installation in Salford`
- Primary terms: solar panels Salford, solar panel installation Salford, solar panel installer Salford, battery storage Salford, EV charger installation Salford, electrician Salford, EICR Salford, MCS-certified.
- Target length: 750 to 950 words of body copy. Long enough to cover a borough of this size without becoming a directory.
- Evidence to use:
  - M5 consumer unit replacement, 2025.
  - M50 EICR remedial work and certificate, 2024.
  - M38 rewire, 2023.
  - M27 lighting and fault finding, 2022.
  - M28 lights, sockets and cooker work, 2022.
  - M7 solar panel removal for a re-roof, 2026, described as Salford or north Manchester unless Ashley confirms the town.
- Sections:
  1. Opening: Salford is next door to the Prestwich base; Ashley surveys and oversees; MCS-certified (NAP-66870) and NAPIT-registered (66870).
  2. Solar panels across Salford: property and roof types by town, using the property notes above rather than generic filler.
  3. Battery storage: terraces, semis, apartments at the Quays, leasehold and roof-right constraints.
  4. EV chargers: off-street parking varies; supply, earthing and consumer unit checks come first.
  5. Electrical work in Salford: EICR, consumer units, rewires, fault finding, smoke alarms. Quote one real review.
  6. Solar panel removal and refit: the M7 re-roof job.
  7. Why a local installer: in-house team, only scaffolding and roofing outsourced, same roofing firm for years.
  8. Areas covered: list every Salford town and link to pages as they go live.
  9. CTA to contact Ashley.
- Internal links: `/salford/solar-and-battery-installations/`, `/salford/electrical-safety-inspections-eicr/`, `/salford/consumer-unit-upgrades/`, `/salford/solar-panel-removal-refit/`, `/services/home-battery-installations/`, `/prestwich/`, `/middleton/`, `/whitefield/`, `/blackley/`, `/cheetham-hill/`, `/crumpsall/`, `/trafford/`, `/accreditations/mcs-certified/`.
- FAQs:
  - Do you cover the whole Salford borough?
  - Which Salford property types are straightforward for solar?
  - Can you fit a battery in a Quays apartment?
  - Do you do EICRs for Salford landlords?
  - Will I deal with Ashley or a salesperson?
- Gate: none. The hub can be published once Ashley confirms the service boundary.

### 2. EICR in Salford

- URL: `/salford/electrical-safety-inspections-eicr/`
- File: `src/services/electrical-safety-inspections-eicr/salford.md`
- Tags: `[salford, eicr]`
- Title: `EICR in Salford | £150 + VAT Same Day`
- Description: `EICR electrical safety inspections in Salford. £150 plus VAT for any domestic property, same day certificates. NAPIT-registered electrician.`
- H1: `EICR Electrical Safety Inspections in Salford`
- Primary terms: EICR Salford, electrical safety inspection Salford, electrical safety certificate Salford, landlord EICR Salford, electrician Salford.
- Target length: 850 to 1,100 words. Match the existing EICR location pages.
- Evidence to use: M50 EICR review, M5 consumer unit review, M38 rewire review.
- Sections:
  1. Salford property types: period terraces in Broughton, Kersal and Pendleton; interwar and post-war semis in Swinton and Pendlebury; older terraces in Eccles and Irlam; apartments at the Quays.
  2. Common findings: consumer units that have not kept pace with extensions and kitchen refits, earthing and bonding, DIY alterations, older wiring.
  3. Landlords: five-year rule, new tenancy, 28-day tenant copy, £30,000 penalty, link to the gov.uk guidance used on the other EICR pages.
  4. Buyers: pre-completion inspections and reports to put to a seller.
  5. What is included and the current price and turnaround. Confirm both with Ashley before publishing.
  6. CTA.
- Internal links: `/salford/`, `/salford/consumer-unit-upgrades/`, `/services/electrical-safety-inspections-eicr/`, `/reviews/`.
- Gate: confirm the £150 plus VAT price and same-day certificate commitment are still current.

### 3. Consumer unit upgrades in Salford

- URL: `/salford/consumer-unit-upgrades/`
- File: `src/services/consumer-unit-upgrades/salford.md`
- Tags: `[salford, consumer-unit]`
- Title: `Consumer Unit Upgrades in Salford | Renegade Solar`
- Description: `Consumer unit replacement and fuse board upgrades in Salford by a NAPIT-registered electrician. Free survey, testing and certification.`
- H1: `Consumer Unit Upgrades in Salford`
- Primary terms: consumer unit replacement Salford, fuse box replacement Salford, fuse board upgrade Salford, consumer unit upgrade Salford, electrician Salford.
- Target length: 650 to 850 words.
- Evidence to use: M5 fuse box replacement, 2025; M5 cooker wiring, 2024; M5 smoke alarms, 2022; M38 rewire, 2023.
- Sections:
  1. Why Salford boards get replaced: extensions, kitchen refits, electric showers, outside power, older council housing, rented property upgrades.
  2. The survey: incoming supply, earthing and bonding, circuit condition, spare ways, what the customer wants to add.
  3. The replacement: isolation, labelling, individual circuit protection, surge protection where required, testing and certificate.
  4. A second opinion: not every old board needs a full rewire; an EICR can separate the two.
  5. CTA.
- Front matter: `faq_set: consumer_unit`, `process_set: consumer_unit`, `icon: /assets/icons/fuse-board.svg`, `order: 7`, `hide_video: true`.
- Internal links: `/salford/`, `/salford/electrical-safety-inspections-eicr/`, `/services/consumer-unit-upgrades/`.

### 4. Solar panel removal and refit in Salford

- URL: `/salford/solar-panel-removal-refit/`
- File: `src/services/solar-panel-removal-refit/salford.md`
- Tags: `[salford, solar-removal]`
- Title: `Solar Panel Removal & Refit in Salford`
- Description: `Solar panel removal and refit for re-roofs and roof repairs in Salford. MCS-certified electrician, safe isolation, testing and documentation.`
- H1: `Solar Panel Removal & Refit in Salford`
- Primary terms: solar panel removal Salford, remove solar panels Salford, solar panel refit Salford, solar panel removal for roof replacement Salford.
- Target length: 650 to 850 words.
- Evidence to use: M7 review, 2026: "needed solar panels removed for new roof." Attribute as a Salford-area or M7 Checkatrade review, not a named town.
- Sections:
  1. Why panels come off: re-roof, roof repair, extension, dormer, leak investigation.
  2. The survey: layout, rail fixings, covering condition, DC cable route, inverter position.
  3. The removal and refit sequence: labelling, storage, roofing coordination, watertightness, rail and flashing checks, string testing.
  4. Reusing the panels: inspection for cracks, delamination and connectors; compatible replacements.
  5. Working with the customer's roofer, and the same long-standing roofing firm Renegade uses.
  6. CTA.
- Front matter: `faq_set: removal_refit`, `process_set: removal_refit`, `icon: /assets/icons/panel-removal.svg`, `order: 8`, `hide_video: true`.
- Internal links: `/salford/`, `/salford/solar-and-battery-installations/`, `/services/solar-panel-removal-refit/`.
- Gate: none, but confirm whether the M7 job was in Salford before calling it a Salford job in the body. If not confirmed, phrase it as "an M7 job on the Salford side" only if Ashley agrees; otherwise use "Greater Manchester".

### 5. Solar panel and battery installations in Salford

- URL: `/salford/solar-and-battery-installations/`
- File: `src/services/solar-and-battery-installations/salford.md`
- Tags: `[salford]`
- Title: `Solar Panel Installer in Salford | Renegade Solar`
- Description: `MCS-certified solar panel and battery installations in Salford. All-black panels, battery storage and EV charging from a local electrician.`
- H1: `Solar Panel Installer in Salford`
- Primary terms: solar panel installation Salford, solar panel installer Salford, solar panels Salford, battery storage Salford, solar battery Salford, MCS installer Salford.
- Target length: 900 to 1,200 words.
- Evidence to use:
  - M7 solar panel removal for a re-roof, 2026. This is solar-adjacent, not a new install.
  - The summer 2025 rooflight and flat-roof portfolio.
  - The ground and roof array with 16kWh battery, 2024.
  - Ashley's own house: all-black panels, 10kWh battery, outside gable mounting, Alpha ESS EV charger.
  - The Salford electrical jobs as proof of local electrical competence.
- Evidence rule: do not write "we have installed solar panels in Salford" or "our Salford solar installations" unless Ashley supplies a confirmed Salford solar job. Write "we install solar across Salford" as an offer, and use the Manchester portfolio as the case-study evidence.
- Sections:
  1. Salford property types and roof constraints by town.
  2. System design: orientation, shade, rooflights, chimneys, dormers, flat extensions, slate and tile.
  3. Battery storage: self-consumption, time-of-use tariffs, retrofit, apartment and leasehold limits.
  4. EV charging integration.
  5. The process: survey, design, scaffolding, installation, commissioning, handover, aftercare.
  6. Local electrical credentials: MCS, NAPIT, consumer unit and EICR work in Salford.
  7. CTA.
- Internal links: `/salford/`, `/salford/electrical-safety-inspections-eicr/`, `/salford/consumer-unit-upgrades/`, `/services/solar-and-battery-installations/`, `/services/home-battery-installations/`, `/prestwich/solar-and-battery-installations/`, `/middleton/solar-and-battery-installations/`, `/accreditations/mcs-certified/`.
- Gate: Ashley confirms there is no completed Salford solar job to cite, or supplies one. If he supplies one, add a real case study and photos.

### 6. EV charger installation in Salford

- URL: `/salford/electric-vehicle-charger-installations/`
- File: `src/services/electric-vehicle-charger-installations/salford.md`
- Tags: `[salford]`
- Title: `EV Charger Installation in Salford | Renegade Solar`
- Description: `Home EV charger installation in Salford by a NAPIT-registered electrician. Supply checks, earthing, testing and certification included.`
- H1: `EV Charger Installation in Salford`
- Primary terms: EV charger installation Salford, home EV charger Salford, EV charger installer Salford, electric car charger Salford.
- Target length: 650 to 850 words.
- Evidence to use: the main EV service page, the Ohme relocation and Hypervolt fault-finding reviews, and the general electrical work. There is no Salford EV job in the repository.
- Sections:
  1. Salford parking and supply reality: terraces without drives, semis with driveways, Quays apartments with communal parking, leasehold and management-company permission.
  2. The electrical check: supply capacity, earthing, consumer unit, cable route, protection and testing.
  3. Charger choice and load management.
  4. Off-peak tariffs and solar integration.
  5. CTA.
- Gate: phase 2. Publish after the hub and electrical pages, or once Ashley confirms a Salford EV job.

### 7. Holds

Do not publish these until the evidence exists:

- `/salford/commercial-solar-installations/`: no Salford commercial job in the repository. The Salford Quays offices and Eccles trading estates may be a good market, but the page needs a real job or a named pipeline project.
- `/salford/home-battery-installations/`: no Salford battery job. Fold battery content into the solar page and the hub.
- Town hubs for Eccles, Irlam, Cadishead, Worsley, Boothstown, Pendlebury and Clifton: no town-specific job evidence.
- Any page claiming "commercial solar Salford", "solar panels for Salford businesses", or "Salford's leading solar installer".

## Content Rules For Salford

- Use "Salford" for the borough. Use a town name only when the job or property detail is confirmed.
- Do not turn an outcode into a town. M5 is not automatically Ordsall. M27 is not automatically Swinton. M28 is not automatically Walkden.
- Quote Checkatrade reviews by platform and outcode, for example "a Checkatrade reviewer in the M5 area". Do not invent a town.
- Do not copy the Bolton solar page's "we've successfully installed solar systems on a wide variety of Bolton properties" pattern. That claim predates the accuracy sweep and is exactly what the Salford pages must avoid.
- Do not use unsourced Salford property-price, savings, payback or carbon figures.
- Do not claim "all of Salford" until Ashley confirms the service boundary. The user says Salford is next door; the pages should still list the towns explicitly.
- Do not use "loads of jobs", "dozens of Salford installations", or "Salford's go-to installer".
- Protect the target terms in the title, description, H1, first paragraph and headings.
- Keep the word count at or above the plan. The existing location hubs are roughly 550 to 650 words including front matter; Salford needs more because it covers a whole borough.
- Run the jscpd check before publishing. Salford copy must not reuse Trafford, Bolton, Stockport or Middleton paragraphs.
- Use real photos only. If a photo is from a Greater Manchester job outside Salford, the alt text and caption must say so, or the photo must be used without a Salford caption.

## Evidence Still Needed From Ashley

1. A job list or invoice export from 2018 to 2026, filtered to Salford postcodes: M3, M5, M6, M7, M27, M28, M30, M38, M44, M50.
2. For each job: date, town, service, property type, system size or battery capacity where relevant, and whether photos exist.
3. Confirmation of which of the eight Checkatrade reviews were in Salford, and which town each was in.
4. Any Salford solar, battery or EV charger job that is not on Checkatrade.
5. Permission to use customer photos and review quotations.
6. Confirmation that Eccles, Irlam, Cadishead, Worsley, Boothstown, Little Hulton, Broughton and Kersal are all within the current service boundary.
7. Confirmation that the EICR price is still £150 plus VAT and the certificate is still same-day.
8. Confirmation of the current Checkatrade review count and rating before any page quotes them.

A simple evidence sheet is enough:

```csv
date,customer,town,postcode,service,property_type,system_size,source,photo,permission,notes
```

## Delivery Sequence

### Phase 1: evidence-backed release

1. Publish `/salford/`.
2. Publish `/salford/electrical-safety-inspections-eicr/`.
3. Publish `/salford/consumer-unit-upgrades/`.
4. Publish `/salford/solar-panel-removal-refit/`.
5. Add Salford links from the Prestwich, Whitefield, Blackley, Cheetham Hill, Crumpsall, Middleton and Trafford hubs.
6. Add Salford to `AGENTS.md` areas covered once the pages are live.
7. Update `SEO-OPPORTUNITIES.md` with the outcome.

### Phase 2: solar and EV

1. Publish `/salford/solar-and-battery-installations/` with service-area wording and no local install claim.
2. Publish `/salford/electric-vehicle-charger-installations/`.
3. Add a real Salford solar case study when Ashley supplies one.

### Phase 3: town pages

1. Wait 8 to 12 weeks for Search Console data.
2. Build a town hub only where there is both query demand and a confirmed job.
3. Start with the strongest candidates: Little Hulton, Swinton, Walkden, Broughton and Kersal.
4. Leave Eccles, Irlam, Cadishead, Worsley and Boothstown as sections in the Salford hub until the evidence justifies a page.

## Verification Checklist

- Every Salford page has the place name in the title, description, H1, opening paragraph and at least one heading.
- Every target term appears at least as often as the plan requires; no keyword is lost during editing.
- Body word count meets the target.
- No claim of a completed Salford solar, battery, EV or commercial job without a confirmed source.
- No review quotation adds a town that the review does not contain.
- Internal links resolve; the hub lists the service pages.
- The Salford chip appears in the areas strip via the `location` collection.
- `npm run build` passes.
- `npm run cpd` passes at the current threshold.
- The pages render correctly at mobile and desktop widths.
- The contact form and phone link work.

## Data Note

The live Checkatrade API returned 106 reviews on 2 December 2026. `src/_data/reviews.json` has 105. The missing review is `841ca8da-1a72-4003-9be9-2d24bbe01a6d`, dated 2024-07-16, postcode M29, rating 1. M29 is split between Salford (Boothstown and Ellenbrook) and Wigan (Astley, Atherton and Tyldesley), so it may be a ninth Salford job; the public data does not give the address. It is a negative review about a hybrid inverter and battery enquiry, so it would not be used as positive evidence even if confirmed. Re-sync reviews before publishing any review count or rating, and check whether the site's current review count and 9.96/10 rating need updating.
