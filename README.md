# Penn Engineering Wayfinder

The engineering quad is hard to navigate. This wayfinder helps students find rooms across Moore, Towne, Levine, and Skirkanich.

A static Three.js map of Penn Engineering with room search, partial interior traces, a scanned corridor loop across all four buildings, and evidence-linked routing. Open the portable HTML directly in a modern browser, or serve `dist/` with `node server.mjs` at `http://127.0.0.1:4173`. Run routing checks with `node test.mjs`.

## Coverage

This is a partial reconstruction, not a complete current building survey. Connected halls are derived from the December 2023 DungeonAssistant LiDAR footprint. A 3×3 majority filter removes speckle and polygon simplification uses a 2.5-pixel tolerance. The visual boundary is an approximate scan envelope, not a complete structural-wall survey. The view flattens a circulation circuit that includes level changes; these appear in the route instructions where known. There is no georeferenced scale, measured wall height, distance or ETA.

Three separate partial room-plan views preserve their source dates: Levine North (2019 upload), Moore (SmartCIS Figure 2, 2009), and Skirkanich entry area (Penn Weitzman study, Spring 2023). Moore labs were renovated in 2022, so the older geometry is explicitly archival. Skirkanich's drawing has no printed floor designation or room numbers; the auditorium is below the depicted circulation. An unnumbered room is not assumed to be Greenberg 114. Towne room outlines remain unavailable.

60 searchable places and 54 graph edges combine public evidence with user recollections from October 19, 2026. Routes reach the Moore 100 suite approach, Skirkanich connecting hall, Towne circulation, 144 area and basement corridor, plus the previously mapped Levine locations and published Towne 217/225 and Skirkanich 114 directions. 100A and 100B share the ENIAC-suite approach rather than invented main-hall doorways. Area markers do not establish individual doors. Directory-only places remain searchable without a precise route.

Corrections retained: old Detkin is on the ENIAC level; lockers are down a short flight; straight past old Detkin leads up a short flight into Skirkanich. The possible floor-2 Moore–Skirkanich landing near 216 is not separately routed because its alignment is uncertain. The recalled lower Skirkanich / BE lab connection to Towne 144 and basement is diagrammatic; exact floor registration is unresolved. Do not assume the recalled BE lab is the publicly listed Skirkanich 225 lab.

Blue route segments use public evidence; amber segments use user recollections. The Levine-3 / Towne-2 connection is preserved. The elevator filter excludes scan-only, memory-based and outdoor segments and known stairs. It is not accessibility certification. Restricted freight service is excluded; closures and live door access are unavailable.

## Source model

`dist/data.js` stores places, sources, memory notes, nodes and edges. Each edge records its evidence and, for new connections, both forward and reverse directions. `quad-geometry.js` contains scan contours, `scan-routes.js` contains 29 polylines constrained to white pixels of the scan, and `interiors.js` stores separate architectural traces. `routeBetween` uses Dijkstra search over this partial graph, not measured travel-time optimization. `dist/evidence.json` exports the source and recollection record.

To extend coverage, obtain authorized current plans, digitize geometry and doors per building and floor, verify each walkable connection, and attach provenance before adding routing edges. Do not infer cross-building connections from equal floor numbers. Plans acquired later may have access or redistribution restrictions; keep those separate from this public-source bundle.

## Validation

Automated checks cover every ordered pair of four building representatives, shared-suite access, corrected up/down stairs, basement routes, unknown-room refusal, accessibility exclusions and search aliases. A scan check samples all mapped corridor polylines at subpixel spacing to ensure they remain inside the source footprint. Browser checks cover room search, written directions, 3D rendering and the Moore/Skirkanich room plans with source overlays. The portable HTML embeds all runtime modules and plan imagery.

Sources reviewed October 19, 2026. Independent project; not endorsed by Penn. Three.js r180 uses the MIT license in `dist/vendor/LICENSE`. DungeonAssistant data: copyright 2023 Haoyun Qin, MIT license in `dist/assets/DungeonAssistant-LICENSE.txt`; both licenses are embedded in the portable HTML.
