# PharmaNex | فارمانكس

**Your Intelligent Pharmaceutical Companion**  
An independent Arabic/English pharmaceutical learning and reference platform for pharmacy students and practicing pharmacists.

## Project principles
- Independent repository and deployment; no Floot dependency.
- Arabic and English interface (RTL/LTR).
- Mobile-first, accessible, responsive design.
- Medication safety first: no invented doses, no unsupported prescribing, and clear source/version attribution.
- Educational support does not replace a pharmacist's or prescriber's clinical judgment.

## Initial scope
This repository starts with a static, deployable foundation. Planned modules:
1. Drug monographs and searchable medicine catalog.
2. Verified dose references with age/weight context, maximum-dose limits, route, formulation, and citations.
3. Drug interaction screening and prescription review.
4. Barcode/GTIN lookup where authoritative data is available.
5. Clinical cases, learning paths, and assessments.
6. AI assistant grounded in approved references, with uncertainty and citations shown.

## Safety and data policy
- Never calculate or recommend a patient-specific dose from an unverified free-text guess.
- A dose result must be backed by a reviewed rule, source, version/date, population, route, formulation, and maximum limit.
- Missing or conflicting evidence must produce a clear "not verified" state.
- Do not commit API keys, service-role keys, patient data, or other secrets.
- Any future clinical content requires review before being presented as authoritative.

## Development
The first milestone is a frontend prototype that can be hosted independently. Backend services, authentication, data providers, and AI integrations will be added only after their access, licensing, and cost are checked.

## Owner
Mustafa M Hadi

## License
No license has been granted yet. All rights reserved unless a license is added explicitly.
