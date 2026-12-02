# Postcode Coverage: Where The Work Is And Where The Pages Aren't

Status: research note. Six pages were built from this analysis in December 2026: `/ramsbottom/`, `/cheadle/`, `/salford/`, `/worsley/`, `/moston/` and `/rochdale/solar-and-battery-installations/`.
Date: 2 December 2026.

## Method

- Took every review in `src/_data/reviews.json` with a postcode. That is 105 Checkatrade reviews. The other 67 reviews (Google, Facebook, Trustpilot) have no postcode, so they cannot be placed.
- Grouped by outcode.
- Looked up each outcode with `postcodes.io` to get its admin district and wards.
- Compared the clusters against the 23 location hubs in `src/locations/` and the service x location pages in `src/services/*/`.
- Treated the outcode as a district, not a town. An outcode can cover several towns, and a town can sit in several outcodes.

Two limits matter:

1. Checkatrade only exposes the outcode. It does not expose the full address. A M9 review could be Blackley, Moston, Harpurhey or Crumpsall.
2. The 67 blank-postcode reviews could change the ranking. They cannot be used until Ashley maps them to jobs.

## Headline

The work is heavily concentrated in M24: 39 of the 105 located reviews. That is the Middleton and North Manchester core, and it is already well served page-wise.

The clearest underserved cluster is not Salford. It is the **M9/M40 belt around Moston, Harpurhey and Newton Heath**: 10 reviews across two adjacent outcodes, no Moston hub, and only the neighbouring Blackley and Crumpsall pages catching the traffic.

After that:

- **Salford** has 8 reviews and no pages, but the jobs are spread 1 to 3 per outcode and no review names a town. It is underserved page-wise, but weak on town-level evidence.
- **Rochdale** has a hub but no service pages, while OL10, OL11, OL15 and BL9 contribute around 5 reviews. That is a service-page gap, not a missing hub.
- **Rossendale** has 4 reviews across BB4 and OL13 and no pages at all. It is outside the stated service area, but it includes three EV charger jobs, one of them a solar and battery integration, plus a socket job.
- **Chadderton** is the main town in OL9, which has 7 reviews and a hub with four service pages, but no consumer unit page. Narrow gap, easy fix.
- **Failsworth** looks busy on paper (5 OL8 reviews, 4 M40 reviews) but has 0 reviews in M35, the actual Failsworth postcode. Do not build it out on that basis.

## Reviews By Outcode

### Outcodes with two or more reviews

| Outcode | Reviews | District(s) | Key towns / wards | Page coverage | Verdict |
|---|---:|---|---|---|---|
| M24 | 39 | Bury / Manchester / Oldham / Rochdale | Middleton, Blackley, Chadderton, Castleton, Hopwood, Unsworth | Strong: Middleton (6 service pages), Blackley (4), Chadderton (4) | Well served. Do not fragment into Castleton/Hopwood pages without address evidence. |
| OL9 | 7 | Oldham | Chadderton, Oldham, Failsworth East, Werneth | Strong for Chadderton and Oldham; Failsworth has solar only | Add a Chadderton consumer unit page. |
| M9 | 6 | Manchester | Blackley, Moston, Harpurhey, Crumpsall, Charlestown | Partial: Blackley (4), Crumpsall (5); no Moston or Harpurhey hub | **Primary gap.** |
| OL8 | 5 | Oldham | Oldham, Hollinwood, Werneth, Coldhurst, Failsworth East | Partial: Oldham hub (5); no Hollinwood or Werneth pages | Oldham hub covers the main terms; no separate page yet. |
| M25 | 4 | Bury / Manchester | Prestwich, Whitefield, Blackley, Unsworth | Strong: Prestwich (6), Whitefield (6), Blackley (4) | Well served. |
| M40 | 4 | Manchester / Oldham | Moston, Harpurhey, Newton Heath, Clayton, Failsworth West, Chadderton South | Weak: Chadderton (4) and Failsworth solar only; no Moston/Harpurhey/Newton Heath hub | **Primary gap, with M9.** |
| BB4 | 3 | Rossendale | Rawtenstall, Haslingden, Helmshore, Waterfoot | None | Satellite opportunity, outside stated area. |
| M5 | 3 | Salford | Ordsall, Weaste, Quays, Pendleton | None | Salford gap, but town attribution weak. |
| OL1 | 3 | Oldham | Oldham, Royton, Shaw, Saddleworth, Chadderton | Strong: Oldham (5), Royton (4), Shaw (4), Saddleworth (4) | Well served. |
| WA14 | 3 | Trafford / Cheshire East | Altrincham, Bowdon, Hale, Broadheath, Timperley | Strong: Altrincham (4), Hale (3), Trafford (4) | Well served. |
| BL9 | 2 | Bury / Rochdale / Rossendale | Bury, Radcliffe, Ramsbottom, Heywood, Norden | Strong: Bury (6), Radcliffe (3); Rochdale hub has no service pages | Well served for Bury/Radcliffe. |
| PR7 | 2 | Chorley / South Ribble / West Lancashire | Chorley, Buckshaw, Euxton, Coppull | None | Outside area; both jobs are solar/EV. |

### Outcodes with one review

| Outcode | District(s) | Key towns / wards | Page coverage |
|---|---|---|---|
| BL0 | Bury / Rossendale | Ramsbottom, Radcliffe, Bury | Good: Bury (6), Radcliffe (3) |
| M4 | Manchester | Ancoats, Deansgate, Piccadilly, Miles Platting / Newton Heath | None |
| M7 | Bury / Manchester / Salford | Broughton, Kersal, Cheetham, Crumpsall | Good: Cheetham Hill (3), Crumpsall (5), Prestwich (6) |
| M8 | Bury / Manchester / Salford | Cheetham, Crumpsall, Blackley, Harpurhey, Broughton | Good: Cheetham Hill (3), Crumpsall (5), Blackley (4) |
| M19 | Manchester / Stockport | Didsbury, Levenshulme, Burnage, Rusholme, Heatons | Partial: Rusholme solar only |
| M20 | Manchester | Didsbury, Chorlton, Withington, Burnage | None |
| M22 | Manchester / Stockport / Cheshire East | Northenden, Sharston, Woodhouse Park, Gatley | None |
| M27 | Salford | Swinton, Pendlebury, Clifton, Worsley | None |
| M28 | Salford / Wigan | Walkden, Worsley, Boothstown, Little Hulton | None |
| M29 | Salford / Wigan | Boothstown / Ellenbrook; Tyldesley / Atherton | None |
| M38 | Salford | Little Hulton, Walkden | None |
| M43 | Manchester / Tameside | Droylsden, Audenshaw, Clayton, Ashton Waterloo | None |
| M45 | Bury | Whitefield, Unsworth, Prestwich | Strong: Whitefield (6), Prestwich (6) |
| M50 | Salford | Salford Quays, MediaCity, Pendleton, Weaste | None |
| OL2 | Oldham / Rochdale | Royton, Shaw, Crompton, Rochdale fringe | Strong: Royton (4), Shaw (4) |
| OL10 | Rochdale | Heywood, Middleton, Norden, Hopwood | Good: Rochdale hub, Middleton (6) |
| OL11 | Rochdale | Rochdale, Castleton, Norden, Heywood | Partial: Rochdale hub, no service pages |
| OL13 | Rossendale | Bacup, Whitworth, Stacksteads | None |
| OL15 | Rochdale / Calderdale | Littleborough, Todmorden, Wardle | Partial: Rochdale hub, no service pages |
| S71 | Barnsley / Wakefield | Barnsley | None, far outside area |
| SK3 | Stockport | Stockport, Edgeley, Davenport | Strong: Stockport (4) |
| SK4 | Stockport / Manchester | Heaton Moor / Heatons, Reddish, Didsbury fringe | Strong: Stockport (4) |
| SK6 | Stockport / Cheshire East | Marple, Romiley, Hazel Grove, Disley | Good: Marple hub + solar |
| SK16 | Tameside | Dukinfield, Hyde | Partial: Hyde solar only |

The service-page counts above are the number of location-specific pages, not the root service pages.

## Ranked Gaps

### 1. Moston, Harpurhey and Newton Heath (M9 + M40)

**Evidence:** 6 reviews in M9, 4 in M40. Ten located jobs is the second-largest cluster after M24. The work is general electrical: an EICR and remedial work, a solar panel replacement, a full rewire and circuit board, light fittings, fault finding, a fireplace repair, and outside lighting. M9 and M40 both touch Moston. M40 also touches Harpurhey and Miles Platting / Newton Heath.

**Pages:** Blackley and Crumpsall have hubs. Moston does not. `src/locations/crumpsall.md` already tells people Moston is part of the patch, which makes the missing Moston page more obvious. `SEO-OPPORTUNITIES.md` already lists "solar panels Moston and electrician Moston: one hub before service variants" as a medium-priority item.

**Recommendation:** Build `/moston/` as the next location hub. Target "solar panels Moston", "electrician Moston", "EICR Moston" and "EV charger Moston". Use the M9/M40 electrical reviews as the local proof, and keep the solar copy as a service offer until a Moston solar job is confirmed. The reviews prove the M9/M40 belt, not the town, so if Ashley can map any of them to Moston, use that as the case study; otherwise write the page as a service-area hub with postcode-level proof. Add service pages only after the hub has run for a few months.

This is stronger than Salford because the reviews cluster in two adjacent outcodes around a named town that is already on the backlog.

### 2. Salford (M5 + M27 + M28 + M29 + M38 + M50)

**Evidence:** 8 reviews in the repo, possibly 9 live. Six are in Salford-only districts. The work is consumer unit replacement, EICR remedial work, a rewire, cooker wiring, lighting, sockets and smoke alarms, plus one solar panel removal for a re-roof.

**Pages:** None. This is the largest absolute page gap in the dataset.

**Problem:** The jobs are spread one or three per outcode, and no review names a town. M5 could be Ordsall, Weaste, the Quays or Pendleton. M27 could be Swinton, Pendlebury or Clifton. M28 could be Walkden, Worsley, Boothstown, Little Hulton or Wigan. The evidence proves Salford borough, not Salford towns.

**Recommendation:** Keep the Salford plan in `research/salford-coverage-evidence-and-plan.md` on hold. If Ashley maps the eight jobs to towns, build the hub and the electrical pages. If he cannot, Moston and Rochdale are better uses of the next page budget.

### 3. Rochdale service pages (OL10 + OL11 + OL15 + BL9)

**Evidence:** About 5 reviews spread across Heywood, Rochdale, Littleborough and the Bury/Rochdale fringe. The Rochdale hub exists and covers the main location terms, but it has zero service x location pages. By contrast, Oldham has five, Bury has six and Middleton has six.

**Pages:** `/rochdale/` only. The hub is doing all the work.

**Recommendation:** Add `/rochdale/solar-and-battery-installations/` first. If it earns impressions, add EICR and EV charger pages. This is a service-page gap, not a missing hub, so it is cheaper than a new town page. `SEO-OPPORTUNITIES.md` already says Rochdale service pages can follow if Search Console shows demand; the review data gives a reason to test it.

### 4. Rossendale (BB4 + OL13)

**Evidence:** 3 reviews in BB4 and 1 in OL13. The work is high-value: three EV charger jobs across the two outcodes, one of them a solar and battery integration, plus a socket job. That is a better service mix than many larger postcode clusters.

**Pages:** None. Rossendale is outside the current AGENTS service area, which stops at Greater Manchester.

**Recommendation:** Treat this as a satellite opportunity, not a core page. If Ashley wants to serve Rossendale, start with one `/rawtenstall/` or `/rossendale/` hub targeting "solar panels Rawtenstall" and "EV charger Rossendale". Do not add it to the main service-area list until Ashley confirms the travel and service boundary.

### 5. Chadderton consumer unit page (OL9)

**Evidence:** 7 reviews in OL9. The outcode covers Chadderton, Oldham, Failsworth East and Werneth, so they are not all Chadderton jobs. They include a fuse board job, a shower circuit repair and a fault-finding job. Chadderton already has a hub and four service pages: solar, EV, EICR and commercial.

**Pages:** The consumer unit page is missing. Oldham, Middleton, Prestwich, Whitefield, Blackley and Crumpsall have one. Chadderton does not.

**Recommendation:** Add `/chadderton/consumer-unit-upgrades/`. It is a small, evidence-backed page and it fills an obvious hole in the Chadderton set. Confirm the fuse board job was in Chadderton before quoting it; otherwise use the OL9 reviews as outcode-level proof and keep the copy general.

### 6. Failsworth (OL8 + M40, but not M35)

**Evidence:** 5 reviews in OL8 and 4 in M40. OL8 touches Failsworth East and M40 touches Failsworth West, but most of Failsworth is M35, and M35 has zero reviews.

**Pages:** A solar page exists at `/failsworth/solar-and-battery-installations/`, but no hub, EICR, EV or consumer unit page.

**Recommendation:** Do not build Failsworth out on the current evidence. The reviews could be Oldham, Chadderton, Moston or Harpurhey. Either get M35 evidence from Ashley or fold Failsworth into the Moston/Oldham coverage. The existing solar page is the only page that should stay for now.

### 7. Chorley (PR7)

**Evidence:** 2 reviews, both high-value: a 10-panel PV system with battery and inverter, and an Ohme Pro removal and refit.

**Pages:** None. Chorley is outside Greater Manchester.

**Recommendation:** Hold. Two jobs do not justify a location page unless Ashley is actively targeting Lancashire. If he is, Chorley is a better satellite bet than Rossendale on service mix, but Rossendale has more reviews.

## What Not To Do

- **Do not split M24 into Castleton, Hopwood and Unsworth pages.** The 39 reviews prove the M24 core, not those sub-areas. Middleton, Blackley and Chadderton already cover the main terms.
- **Do not build Didsbury or Chorlton on one review each.** The SEO backlog is right to gate those on genuine local evidence. M19 and M20 have two reviews between them.
- **Do not build Bolton more.** Bolton has a hub and five service pages but zero reviews in BL1 to BL7. It is page-heavy and evidence-light. Do not add more until local reviews or job records appear.
- **Do not treat an outcode as a town.** M9 is not Moston. M40 is not Harpurhey. M5 is not Ordsall. The page can target the town, but the evidence line must stay at the outcode unless Ashley confirms the address.
- **Do not count the 67 blank-postcode reviews as Salford, Moston or anywhere else.** They are unplaced until Ashley maps them.

## Recommended Next Moves

1. **Moston hub** (`/moston/`). Highest return on the current evidence. Use the M9/M40 reviews.
2. **Rochdale solar service page** (`/rochdale/solar-and-battery-installations/`). Cheapest way to deepen an existing hub.
3. **Chadderton consumer unit page** (`/chadderton/consumer-unit-upgrades/`). Small, evidence-backed, fills a gap.
4. **Salford**, only after Ashley confirms the addresses. Otherwise leave the research note parked.
5. **Rossendale or Chorley**, only if Ashley confirms he wants to work outside Greater Manchester.
6. **Failsworth, Didsbury and Chorlton**, hold until there is address-level evidence.

## Data Notes

- `src/_data/reviews.json` has 172 reviews: 105 Checkatrade, 43 Google, 16 Facebook, 8 Trustpilot.
- All 105 Checkatrade reviews have an outcode. All 67 non-Checkatrade reviews have a blank postcode.
- The live Checkatrade API has 106 reviews. The missing repo review is M29, a split Salford/Wigan district, rating 1. Re-sync before quoting review counts or ratings.
- Outcode mapping comes from `postcodes.io`. It gives admin districts and wards, not postal towns. The "key towns / wards" column is a reading of those wards, not a claim that every job sat in the named town.
- Service-page counts come from `src/services/*/`. The root service pages are not counted.
