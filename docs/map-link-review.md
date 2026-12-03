# Exact Google Maps link review — 14 November 2026

All 40 public place links have been opened in Google Maps, including the added Beer Museum. Named venues use checked Place IDs with a coordinate fallback. The north-exit group-bus boarding listing matches the meeting location published by Hokkaido Access Network. Only the two unspecified tour stops and the two public Airbnb substitutes retain reference labels. No private Airbnb addresses or building IDs are recorded in this document.

[Google Maps URL specification](https://developers.google.com/maps/documentation/urls/get-started) documents the Place ID parameters used by the app.

| Place ID in app | Resolved Google Maps heading | Result |
| --- | --- | --- |
| beer-museum | Sapporo Beer Museum | Individual place |
| sapporo-factory | Sapporo Factory Atrium | Individual place |
| ekimae-lights | Sapporoekimae Dori | Individual street |
| tv-tower | Sapporo TV Tower | Individual place |
| red-brick | Hokkaido Aka Renga (Red Brick Building) | Individual place |
| hokkaido-university | Hokkaido University | Individual place |
| underground-shopping | Sapporo Chikagai AURORA TOWN | Individual place |
| shiroi-koibito | Shiroi Koibito Park | Individual place |
| nrt-t2 | Terminal 2 | Individual place |
| cts | New Chitose Airport | Individual place |
| pvg | Shanghai Pudong International Airport | Individual place |
| sapporo-station | 札幌駅北口団体バス乗り場（北海道リゾートライナー集合場所） | Individual boarding-area listing |
| gracery | Hotel Gracery Sapporo | Individual place |
| odori | Odori Park | Individual place |
| christmas-market | Sapporo Munich Christmas Market | Individual place |
| illumination | 大通公園西３丁目 | Individual place |
| hanamomiji | Hana Momiji Sapporo | Individual place |
| nakajima | Nakajima Park | Individual place |
| susukino | Susukino Station | Individual place |
| tanukikoji | Tanukikoji Shopping Street | Individual place |
| otaru-station | Otaru Station | Individual place |
| tengu | Tenguyama Ropeway Base Station | Individual place |
| sankaku | Sankaku Market | Individual place |
| sakaimachi | Sakaimachihondori St | Individual place |
| kitaichi | Kitaichi Glass III | Individual place |
| music-box | Otaru Music Box Museum | Individual place |
| letao | LeTAO Main Store | Individual place |
| canal | Otaru Canal | Individual place |
| zoo | Asahiyama Zoo | Individual place |
| biei | 43°35'24.0"N 142°28'01.2"E | Single reference pin |
| falls | Shirahige Waterfall | Individual place |
| blue-pond | Shirogane Blue Pond (Aoiike) | Individual place |
| kamifurano | 43°27'21.6"N 142°28'01.2"E | Single reference pin |
| ningle | Ningle Terrace | Individual place |
| hitsujigaoka | Sapporo Hitsujigaoka Observation Hill | Individual place |
| nrt | Terminal 3 | Individual place |
| ikebukuro | Ikebukuro Station | Individual place |
| garaku | Soup Curry GARAKU Sapporo Main Restaurant | Individual place |
| shingen | Ramen Shingen minami 6 jo branch | Individual place |
| sapporo-rail | Sapporo Station | Individual place |

Broad labels were clarified where needed: Aurora Town is the starting point for underground shopping; Kitaichi is the No. 3 building; the ropeway points to the base station. Biei and Kamifurano remain explicitly labelled area references because the tour has not specified exact snow/rest stops.

The public Airbnb entries still resolve to Susukino / Ikebukuro stations and are labelled as references. Signed-in members get the confirmed building instead; the full address, Sapporo apartment number and private location identifiers are fetched from the protected database.

## Directions

All 22 current walking/transit links were re-opened with checked venue names and Place IDs (coordinate fallback for references), and returned resolved endpoints and route results. This verifies endpoint resolution, not December timetables or winter operating conditions. Using named query fallbacks avoids Google reverse-geocoding the university to a different campus tenant.

| Itinerary route | Result |
| --- | --- |
| dec-19/airport-to-hotel | Two resolved endpoints; route displayed |
| dec-19/to-odori | Two resolved endpoints; route displayed |
| dec-19/return | Two resolved endpoints; route displayed |
| dec-20/to-red-brick | Two resolved endpoints; route displayed |
| dec-20/to-university | Two resolved endpoints; route displayed |
| dec-20/luggage | Two resolved endpoints; route displayed |
| dec-20/to-shuttle | Two resolved endpoints; route displayed |
| dec-21/to-airbnb | Two resolved endpoints; route displayed |
| dec-21/to-factory | Two resolved endpoints; route displayed |
| dec-21/return-susukino | Two resolved endpoints; route displayed |
| dec-22/jr | Two resolved endpoints; route displayed |
| dec-22/to-mountain | Two resolved endpoints; route displayed |
| dec-22/to-station | Two resolved endpoints; route displayed |
| dec-22/to-street | Two resolved endpoints; route displayed |
| dec-22/return | Two resolved endpoints; route displayed |
| dec-23/to-meeting | Two resolved endpoints; route displayed |
| dec-24/to-park | Two resolved endpoints; route displayed |
| dec-24/return | Two resolved endpoints; route displayed |
| dec-25/checkout | Two resolved endpoints; route displayed |
| dec-25/airbnb-to-airport | Two resolved endpoints; route displayed |
| dec-25/narita-to-airbnb | Two resolved endpoints; route displayed |
| dec-29/checkout | Two resolved endpoints; route displayed |

All eight member-only route variants involving an Airbnb were also checked against its confirmed building. Their private URLs/results remain outside the repository.

## Follow-up: all reference labels reviewed

- **Beer Museum:** replaced the official embedded-map coordinate reference with the museum's individual Google listing. Its address matches [the museum's official access page](https://www.sapporobeer.jp/brewery/s_museum/access/).
- **Christmas market:** found and verified the individual Sapporo Munich Christmas Market listing in Odori Nishi 2, consistent with the [event organiser's venue guide](https://www.sapporo.travel/white-illumination/access/).
- **Ekimae-dori:** the organiser's embedded map uses the named Sapporoekimae Dori street record. Verified that record directly; kept a note that the illumination extends along Kita 4-jo to Minami 4-jo rather than occupying one building.
- **North exit:** [Hanamomiji's official access instructions](https://shikanoyu.co.jp/en/hanamomiji/access/) specify the group-bus boarding area. Replaced the general forecourt reference with the individual group-bus boarding listing, matched to [Hokkaido Access Network's published meeting point](https://www.access-n.jp/summer2026/information/detail/sapporostation.html). Kept the instruction to identify the hotel shuttle. Do not substitute the nearby public route-bus stop, which has a different boarding location.
- **Biei / Kamifurano:** trip details still name only snowfields / a town stop. No specific attraction, farm or rest facility is identified, so assigning one would invent a tour stop. Remain explicitly approximate.
- **Susukino / Ikebukuro:** reviewed; exact member-only building locations already exist. Public station references remain intentional for privacy.

All four new Place ID URLs were opened and each resolved directly to the expected named listing. Five affected directions links were checked for resolved endpoints.
