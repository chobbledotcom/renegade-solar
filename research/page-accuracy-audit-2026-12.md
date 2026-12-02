# Accuracy Audit: New Location Pages

Date: 2 December 2026.
Scope: `/ramsbottom/`, `/cheadle/`, `/salford/`, `/worsley/`, `/moston/` and `/rochdale/solar-and-battery-installations/`.

## Method

Checked every factual claim against:

- `AGENTS.md` for company facts, credentials, service scope, warranties and voice rules.
- `src/_data/reviews.json` for review quotations, dates, outcodes and job types.
- `postcodes.io` for the outcode-to-district and ward mapping.
- `../bcn-tools/renegade-solar/data/gsc/2026-10-07_2026-11-03_query-page.json` for the Search Console figures.
- Council and heritage sources for the local geography and conservation-area claims.
- The built HTML for titles, H1s, meta descriptions, internal links and sitemap entries.

## Corrections Applied

1. **MCS certification attribution.** The pages said Ashley was an MCS-certified installer. MCS certifies Renegade Solar, not Ashley personally. Changed the body copy and the Rochdale hero standfirst to "Renegade Solar is an MCS-certified installer (NAP-66870), and Ashley is a NAPIT-registered electrician (66870)."
2. **TrustMark wording.** Changed "TrustMark approved" to "TrustMark registered" on the Rochdale page.
3. **Same-day EICR certificates confirmed and restored.** The new pages initially removed the same-day claim because it was unverified. Ashley confirmed on 2 December 2026 that the report is issued the same day as the inspection, so the claim is restored on the four hubs. The existing EICR pages already use it, so the site is consistent again.
4. **Property generalisations softened.** Salford's "mansion flats" became "converted flats". "Mostly interwar and post-war semis" became "a lot of interwar and post-war semis". "Mostly terraces and semis" became "a mix of terraces and semis". These were qualitative descriptions without a statistical source.
5. **Ramsbottom geography tightened.** "At the top of the Irwell valley" became "in the Irwell valley below Holcombe Hill", which matches the Bury Council conservation-area description and the gazetteer entries.

## Verified Claims

| Claim | Page(s) | Source | Status |
|---|---|---|---|
| Renegade Solar is MCS-certified, number NAP-66870 | All five | `AGENTS.md` credentials | Verified |
| Ashley is NAPIT-registered, number 66870 | All five | `AGENTS.md` credentials | Verified |
| Ashley has over 20 years on the tools, including more than 10 on commercial projects | Salford, Rochdale | `AGENTS.md` company background | Verified |
| TrustMark, HIES consumer protection and Octopus Energy Trusted Partner | Rochdale | `AGENTS.md` credentials; Ashley confirmation, 2 December 2026 | Confirmed current |
| EICR report issued the same day as the inspection | Ramsbottom, Cheadle, Salford, Worsley | Ashley confirmation, 2 December 2026 | Verified |
| EICR price £150 plus VAT | Ramsbottom, Cheadle, Salford, Worsley | Site-wide EICR pages and existing location pages | Site-standard; confirm if the price changes |
| Service coverage of the towns and boroughs listed on each hub | All five | Ashley confirmation, 2 December 2026 | Confirmed current |
| Panels commonly carry 25 to 30 year manufacturer warranties | Rochdale | `AGENTS.md` core services | Verified |
| Two years of routine maintenance included | Rochdale | `AGENTS.md` core services | Verified |
| Standard residential install commonly one to two days, subject to roof, scaffold, electrical work and weather | Rochdale | `AGENTS.md` core services | Verified |
| MCS certification supports Smart Export Guarantee eligibility | Rochdale | `AGENTS.md` core services | Verified |
| Workmanship covered by Renegade's own warranty | Rochdale | `AGENTS.md`, Ashley house video | Verified, duration not stated on the page |
| EICR price £150 plus VAT | Ramsbottom, Cheadle, Salford, Worsley | Site-wide EICR pages and existing location pages | Site-standard, not independently verified in this audit |
| Free survey and written quote | All five | `AGENTS.md`, Ashley house video | Verified |
| Only scaffolding and roofing outsourced; same roofing firm for years | Ramsbottom, Cheadle, Salford, Worsley, Rochdale | `AGENTS.md` key selling points | Verified |
| Salford is next to the Prestwich base | Salford | Company location and bordering boroughs | Verified |
| Ramsbottom is in the Irwell valley below Holcombe Hill, near Shuttleworth and Tottington, off the M66 | Ramsbottom | Bury Council Ramsbottom conservation-area material; gazetteer entries | Verified |
| Cheadle Village has a conservation area, and some properties around the village are affected | Cheadle | Stockport Council, Cheadle Village Conservation Area | Verified |
| Worsley is on the western edge of Salford, around the Bridgewater Canal, Boothstown and Ellenbrook | Worsley | Salford City Council neighbourhood page; Historic England Worsley Moss record | Verified |
| Worsley Moss and the Chat Moss area sit nearby | Worsley | Historic England; Pennine Waterways | Verified |
| Broughton and Kersal include larger older houses later divided into flats | Salford | Wikipedia Broughton; local heritage records | Verified as a general description |
| Salford Quays apartments bring leasehold, freeholder, roof-right and communal-parking questions | Salford | General leasehold property position; no specific project claimed | Qualitative, not a project claim |
| The M7 area covers Broughton and Kersal plus parts of Manchester and Bury | Salford | `postcodes.io` M7 wards | Verified |
| The Rochdale electrical record includes OL11 EICR and socket/switch/lighting work | Rochdale | Checkatrade review `5d454e72-7527-4155-ba00-46b4cee5e34a`, 2022-09-25 | Verified |
| Bowlee new-build electrical scope: lighting, smart-home controls, solar planned later, consumer unit and routes considered | Rochdale | `research`/`AGENTS.md` Bowlee case study, `src/news/bowlee-heywood-new-build-electrical-installation.md` | Verified |

## Review Quotation Verification

| Page | Outcode | Review ID | Date | Quote used | Check |
|---|---|---|---|---|---|
| Ramsbottom | BL0 | `019ca8f9-6dd6-747a-aa0c-5524d42d1090` | 2026-03-01 | "Ashley and his team fitted a solar & battery unit to my house. They were all great. Polite, knowledgeable and efficient." | Exact apart from normalised spacing. BL0 includes Ramsbottom, Radcliffe and Bury; the page says "BL0 area", not Ramsbottom. |
| Cheadle | SK3 | `751858c6-712f-45c3-9ae2-ad2d5e60a904` | 2024-05-13 | "Ashley arrived today to fit a new shower switch and I couldn't have asked for better knowledge and service." | Exact first sentence. SK3 is Stockport, not Cheadle; the page says "SK3 area of Stockport". |
| Salford | M5 | `019aa7d6-1304-7139-b9e6-16445ba36885` | 2025-11-21 | "They replaced my electric fuse box really quickly and for a really reasonable price too." | Exact sentence from the review. |
| Salford | M50 | `e67e2c64-71fd-4218-b969-3b246c7c7bfe` | 2024-05-22 | "was super responsive and did an amazing job" | Exact partial quote; the review is EICR remedial work and certificate. |
| Worsley | M28 | `e9f63a51-c741-4ae6-a085-fe769ae05544` | 2022-05-17 | "All as expected, came when he said that he would and finished within the time frame" | Exact. M28 covers Worsley, Walkden, Boothstown, Little Hulton and parts of Wigan; the page says "M28 area". |
| Worsley | M27 | `4693e271-8942-4e09-bd9a-7e19cb5a56d7` | 2022-05-09 | "arrived on time, completed the tasks and a couple of additional things as well." | Exact partial quote. |
| Rochdale | OL11 | `5d454e72-7527-4155-ba00-46b4cee5e34a` | 2022-09-25 | "All work done to an excellent standard. Ashley was polite and very professional." | Exact partial quote. |

No review quotation adds a town that the review does not contain. Each is attributed by platform and outcode.

## Search Console Figures

Checked against `../bcn-tools/renegade-solar/data/gsc/2026-10-07_2026-11-03_query-page.json`:

| Place | Impressions | Source rows |
|---|---:|---|
| Ramsbottom | 101 | All queries containing "ramsbottom" |
| Cheadle | 80 | All queries containing "cheadle" |
| Salford | 53 | All queries containing "salford" |
| Worsley | 55 | All queries containing "worsley" |
| Rochdale | 61 | All queries containing "rochdale" |

The figures in `SEO-OPPORTUNITIES.md` match these totals. The export covers 7 October to 3 November 2026.

## External Sources

- Stockport Council, Cheadle Village Conservation Area: https://www.stockport.gov.uk/directories/entry/heritage-assets/Conservation-5
- Bury Council, Ramsbottom Conservation Area Management Plan: https://www.bury.gov.uk/asset-library/ramsbottom-conservation-area-management-plan.pdf
- Salford City Council, Worsley and Westwood Park, Boothstown and Ellenbrook neighbourhood area: https://www.salford.gov.uk/people-communities-and-local-information/my-local-community/neighbourhood-areas/worsley-and-westwood-park-boothstown-and-ellenbrook/
- Historic England, Worsley Moss record: https://historicengland.org.uk/listing/heritage-gateway/results/record/40b1668f-44ca-471f-970f-e86d7ea4f9ac/MGM3799
- Pennine Waterways, Moss Canals and the Bridgewater Canal: https://www.penninewaterways.co.uk/bridgewater/mosscanals.htm

## Owner Confirmations

Ashley confirmed on 2 December 2026:

- The EICR report is issued the same day as the inspection.
- The service areas listed on the hubs are all covered.
- MCS, NAPIT, TrustMark, HIES and Octopus Energy Trusted Partner are all current.

Those claims are now kept as published.

## Remaining Flags

1. **EICR price.** £150 plus VAT remains the site-standard price; confirm only if it changes.
2. **Property descriptions.** The roof and housing descriptions are qualitative local knowledge, not statistics. They were written as survey prompts, and the softened wording avoids claiming a precise housing mix.
3. **Salford and M28 town attribution.** The reviews prove the outcodes, not the towns. The pages keep the evidence at outcode level. If Ashley maps a job to Swinton, Worsley, Broughton or another town, that can become a named case study later.

## Moston Addendum

Added 2 December 2026. `/moston/` was built after the first audit and checked against the same sources.

| Claim | Source | Status |
|---|---|---|
| Moston is about three miles north-east of Manchester city centre, between Blackley, Harpurhey, Newton Heath and Failsworth | Wikipedia Moston; ward boundary sources | Verified as a general location description |
| Moston Lane runs through the area; Broadhurst Park and its playing fields sit off Lightbowne Road | Friends of Broadhurst Park; Manchester City Council | Verified |
| Moston Brook marks the boundary with Failsworth | Wikipedia New Moston | Verified |
| The older streets around Moston Lane have early 20th-century terraces; New Moston has more semis, larger detached houses and newer infill | MEN local history; local property listings | Qualitative property description, softened where needed |
| M9 and M40 records include EICR/remedial work, a solar panel replacement, a full rewire, lighting, socket/fire repairs and fault finding | `src/_data/reviews.json` M9/M40 reviews | Verified |
| One M9 job was a solar panel replacement after three panels failed | Checkatrade `019658ce-1552-7cc8-b589-50d836870c63`, 2025-04-21 | Verified |
| M9 review quote: "Absolutely fantastic work carried out by Ashley. Very reliable and friendly." | Checkatrade `9847462a-46da-4133-a300-aece27d42fcd`, 2023-01-20 | Exact partial quote |
| M40 review quote: "brilliant job in finding fault" | Checkatrade `30082592-ea0d-4f0a-965c-f4d5d4ebfc60`, 2022-06-17 | Exact partial quote |
| EICR is £150 plus VAT with same day certificates | Ashley confirmation, 2 December 2026 | Verified |
| No completed solar installation is claimed in Moston | Page copy review | Verified; only a solar panel replacement and service-area offer are stated |

## Verification After Corrections

- `npm run build` passed, 306 pages written.
- `npm run cpd` found 0 clones.
- All internal links in the six pages resolve.
- Each new page has one H1, a single site-name title suffix and a 145 to 155 character meta description.
- New pages appear in the sitemap and the areas strip.
