# PharmaNex medication information safety policy

This policy applies to all medicine content, dose tools, interaction checks, prescription analysis, and AI-generated explanations.

## Non-negotiable rules
1. Never invent, infer, or autocomplete a dose when an authoritative source or reviewed rule is unavailable.
2. Never present an AI-generated answer as a verified clinical instruction.
3. Every clinical claim must carry a traceable source, publication/version date, and review status.
4. If sources conflict, populations differ, or required patient details are missing, show the uncertainty and stop short of a patient-specific recommendation.
5. Distinguish adult, pediatric, geriatric, pregnancy/lactation, renal/hepatic impairment, route, dosage form, and indication where relevant.
6. Dose rules must include units, frequency, route, duration where applicable, maximum single and daily dose, contraindications, and calculation assumptions.
7. Barcode/GTIN matching must not be treated as proof of product authenticity or local market availability.
8. Do not store identifiable patient data in the public repository or demo frontend.

## Review workflow
- Draft content is marked unreviewed.
- A qualified reviewer checks the source, applicability, units, and warnings.
- Approved content records reviewer role, review date, source version, and next review date.
- Expired or withdrawn references trigger a review state and must not silently remain approved.

## User-facing disclaimer
PharmaNex is an educational and reference aid. It does not replace professional assessment, local prescribing rules, product labeling, or a clinician's judgment. Users must verify critical information against current official references and local product information.

## Initial demo catalog
The medicines shown in the first frontend prototype are navigation/search examples only. They contain no dose recommendations and are not an approved drug database.