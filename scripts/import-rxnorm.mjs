#!/usr/bin/env node
// Build a normalized, source-attributed catalog from the public RxNorm Prescribable API.
// This imports concepts, not proof of Iraqi registration and not clinical guidance.
import fs from "node:fs/promises";

const API = "https://rxnav.nlm.nih.gov/REST/Prescribe";
const TTY = ["SCD", "SBD"]; // clinical drug and branded drug concepts; exclude packs
const groups = [
  ["analgesics", /analges|acetaminophen|paracetamol|ibuprofen|naproxen|diclofenac|opioid|tramadol|morphine/i],
  ["anti_infectives", /antibiotic|antiviral|antifungal|antimicrobial|penicillin|cephalosporin|macrolide|quinolone|tetracycline|azole|anthelmintic/i],
  ["cardiovascular", /cardio|hypertens|blood pressure|heart|statin|anticoagulant|antiplatelet|diuretic|amlodipine|losartan|enalapril/i],
  ["endocrine", /diabet|insulin|thyroid|hormone|metformin|glucose|corticosteroid/i],
  ["gastrointestinal", /gastric|gastro|proton pump|omeprazole|pantoprazole|antiemetic|laxative|antacid/i],
  ["respiratory", /respirat|asthma|bronchodilator|inhal|cough|decongestant|antihistamine/i],
  ["neurology", /neurolog|antiepileptic|seizure|migraine|parkinson|gabapentin|pregabalin/i],
  ["psychiatry", /antidepress|antipsych|anxiolytic|psychiatr|sedative|benzodiazepine/i],
  ["allergy", /allerg|immun|antihistamine/i],
  ["dermatology", /dermat|topical|acne|psoriasis|eczema/i],
  ["musculoskeletal", /musculoskeletal|rheumat|arthritis|muscle relax|osteoporosis/i],
  ["hematology", /hematolog|coagulation|anemia|iron|thrombo|factor/i],
  ["oncology", /oncolog|antineoplastic|chemotherap|kinase inhibitor/i],
  ["ophthalmology", /ophthalm|ocular|ophthalmic|glaucoma/i],
  ["ent", /otic|nasal|ear|throat|sinus/i],
  ["urology", /urolog|urinary|prostate|bladder/i],
  ["gynecology", /gynecol|obstetric|contracept|estrogen|progesterone/i],
  ["vaccines", /vaccine|immunization/i],
  ["vitamins", /vitamin|mineral|supplement|electrolyte/i],
  ["emergency", /anesthe|emergency|resuscitation|vasopressor/i]
];

function classify(name) {
  for (const [id, re] of groups) if (re.test(name)) return id;
  return "other";
}
async function get(url) {
  const res = await fetch(url, {headers: {"Accept":"application/json","User-Agent":"PharmaNexCatalog/1.0"}});
  if (!res.ok) throw new Error(`RxNorm API ${res.status}: ${url}`);
  return res.json();
}
const byId = new Map();
for (const tty of TTY) {
  const url = `${API}/allconcepts.json?tty=${tty}`;
  const json = await get(url);
  const groupsFound = json?.minConceptGroup?.minConcept || [];
  for (const c of groupsFound) {
    if (!c.rxcui || !c.name) continue;
    byId.set(c.rxcui, {
      id: `rxnorm-${c.rxcui}`,
      rxcui: c.rxcui,
      name: c.name,
      synonym: c.synonym || "",
      term_type: c.tty || tty,
      category: classify(c.name),
      source: "RxNorm Prescribable (NLM)",
      source_url: `https://rxnav.nlm.nih.gov/REST/Prescribe/rxcui/${c.rxcui}/properties.json`,
      market_country: "US-subset",
      iraq_registration_status: "unknown_not_checked",
      verification_status: "normalized_concept_only",
      dosing_status: "not_provided",
      clinical_review_required: true
    });
  }
}
const records = [...byId.values()].sort((a,b)=>a.name.localeCompare(b.name));
const out = {
  generated_at: new Date().toISOString(),
  source: "NLM RxNorm Prescribable API",
  source_url: "https://lhncbc.nlm.nih.gov/RxNav/APIs/PrescribableAPIs.html",
  record_type: "normalized clinical drug concepts; not Iraqi product registrations",
  unique_rxcui_count: records.length,
  term_types: TTY,
  records
};
await fs.mkdir("data", {recursive:true});
await fs.writeFile("data/rxnorm-catalog.json", JSON.stringify(out));
console.log(`Wrote ${records.length} unique RxNorm clinical/branded concepts.`);
if (records.length < 100) throw new Error("Unexpectedly small RxNorm response; refusing to publish incomplete catalog.");
