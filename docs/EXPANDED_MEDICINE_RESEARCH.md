# PharmaNex — Expanded medicine research and source policy

Research reviewed: 28 December 2026.

## 1. Source hierarchy

PharmaNex must keep separate evidence tracks. No single international database proves that a medicine is registered, marketed, or available in Iraq.

### A. Iraqi product verification — GUDEA (priority for Iraq-market claims)
- Official service page: https://ur.gov.iq/index/show-eservice/51116/12/org
- Service provider shown by the Iraqi Government Services Portal: Iraqi Ministry of Health / Popular Medical Clinics Directorate.
- The service describes medicine lookup by trade name, scientific name, or batch number, and QR verification for serialized packs. It can show product/batch information and laboratory test results, prices, and safety alerts.
- Important limitation stated on the official page: not all medicines in pharmacies have been entered yet; records are being added progressively.
- Integration rule: only set `iraq_registration_status`, `iraq_batch_status`, `iraq_price`, or `iraq_market_verified` when a specific matching record is actually checked in GUDEA or a Ministry source. Otherwise use `unknown / not checked`. A generic ingredient match is not proof that a particular brand, strength, manufacturer, or batch is registered.

### B. International normalized medicine concepts — RxNorm / NLM
- API overview: https://lhncbc.nlm.nih.gov/RxNav/APIs/RxNormAPIs.html
- Current Prescribable API: https://lhncbc.nlm.nih.gov/RxNav/APIs/PrescribableAPIs.html
- RxNorm supports normalized ingredient, clinical drug, branded drug and pack concepts. Keep concept types distinct: IN/PIN/MIN are ingredient concepts; SCD/SCDG/SCDC are clinical drug concepts; SBD/SBDG/SBDC are branded concepts; GPCK/BPCK are packs.
- The Current Prescribable subset is a public-domain subset approximating medicines marketed in the US, including some OTC medicines. It excludes many third-party source vocabularies. It is useful for normalized international indexing, not Iraqi registration evidence.
- API terms and rate limits must be followed. The NLM documents a standard request limit and an optional higher-throughput tier with a UMLS API key; PharmaNex should begin with the no-key public tier and conservative batching.

### C. Structured product labeling — DailyMed / NLM
- API documentation: https://dailymed.nlm.nih.gov/dailymed/app-support-web-services.cfm
- V2 SPL list: https://dailymed.nlm.nih.gov/dailymed/webservices-help/v2/spls_api.cfm
- DailyMed provides current structured product labels and label history. Store SPL set ID, labeler, revision date, and exact source URL. Do not merge a label from one manufacturer/strength/formulation into every product containing the same ingredient.

### D. US listing data — openFDA NDC
- Documentation: https://open.fda.gov/apis/drug/ndc/
- NDC records are submitted by labelers and updated daily. The FDA explicitly states that NDC listing does not mean FDA approval and that submitted information is not verified by FDA.
- Use only for US product listing metadata, never as proof of Iraqi registration, local availability, or clinical approval.

## 2. Iraqi regulatory context

The Iraqi Ministry of Health describes the Directorate of Technical Affairs as the national regulatory authority for medicines, including marketing authorization, inspection, licensing, quality testing and pharmacovigilance. See:
- https://moh.gov.iq/upload/1375.pdf

The Ministry's GUDEA service is the preferred public-facing path found in this research for product/batch and QR verification. An official Government Services Portal entry says not all medicines currently found in pharmacies are yet included, so absence from a GUDEA lookup must not automatically be labeled counterfeit or unregistered.

A 2026 peer-reviewed report about GUDEA describes large-scale platform activity, including 22,120 medicine items in system records. This is a reported operational count, not a downloadable, deduplicated list of 22,120 unique active ingredients and not evidence that PharmaNex has imported them:
- https://www.ajms.iq/index.php/ALRAFIDAIN/article/view/3094

## 3. Data model — never collapse these entities

1. Ingredient concept: one active ingredient or defined multi-ingredient combination.
2. Clinical drug: ingredient(s) + strength + dose form + route.
3. Branded product: clinical drug linked to a specific brand/labeler/manufacturer and market.
4. Pack / serialized pack: package configuration, GTIN/NDC or Iraqi serialized QR/serial/batch identifiers.
5. Label version: exact regulatory label or leaflet revision.

A 30-tablet pack and a 60-tablet pack must not inflate the count of unique clinical medicines. Different strengths or dosage forms may be separate clinical drug concepts, but must remain linked to the same ingredient concept.

## 4. Required verification states

- `verified_iraq`: exact product identity checked against an Iraqi Ministry/GUDEA record.
- `verified_label_only`: exact manufacturer/product label found, but Iraqi registration not established.
- `normalized_concept_only`: concept exists in RxNorm or another normalization vocabulary; no market claim.
- `candidate_unverified`: discovered candidate awaiting source review.
- `not_found_in_checked_source`: no match in the specific source checked; this is not proof of non-registration.
- `conflicting_sources`: conflicting identity, strength, manufacturer, registration, or label details.

Always store `source_name`, `source_record_id`, `source_url`, `retrieved_at`, `label_revision_date`, `market_country`, and `verification_status` where applicable.

## 5. 5,000-item acceptance criteria

The 5,000 target must be reported as a measured count of unique, validated clinical drug concepts/products after deduplication, not the sum of ingredient names, brands, packs, NDCs, GTINs, or duplicate labels.

Publish separate counts:
- unique ingredients / combinations
- unique clinical drugs (ingredient + strength + form + route)
- branded products
- pack identifiers
- exact products verified in Iraq
- records with current official labels
- candidate or incomplete records

No dosing, contraindication, interaction, pregnancy, renal, or hepatic advice should be inferred from a name-only catalog record. Those fields require the exact product label or an authoritative clinical reference and review. Missing information must remain visibly missing / unverified.

## 6. Implementation plan

1. Import active RxNorm ingredient and clinical-drug concepts using documented TTY types.
2. Enrich label-linked records from DailyMed V2, retaining exact SPL identity and revision.
3. Use openFDA NDC only as US listing metadata.
4. Add an Iraqi GUDEA verification workflow for brand, strength, manufacturer, QR/serial and batch matching; do not scrape or bypass access controls.
5. Deduplicate by stable source identifiers first, then normalized ingredient + strength + form + route; retain provenance for every merge.
6. Build a human-reviewed category map. RxClass/ATC class membership can assist classification but should not be treated as clinical guidance.
7. Generate a count report and reject the 5,000 claim until acceptance criteria are met.

## Safety statement

PharmaNex is an educational and professional information aid. It is not a substitute for a prescriber's or pharmacist's patient-specific clinical judgment. No unverified catalog field may be presented as a treatment instruction.
