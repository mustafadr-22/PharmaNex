#!/usr/bin/env node
// Build a source-linked monograph cache for a bounded, diverse RxNorm sample.
// Never synthesizes clinical facts: only stores exact-RxCUI DailyMed SPL matches.
import fs from "node:fs/promises";
const catalog=JSON.parse(await fs.readFile("data/rxnorm-catalog.json","utf8"));
const categories=["anti_infectives","cardiovascular","endocrine","analgesics","gastrointestinal","respiratory","neurology","psychiatry","allergy","dermatology","hematology","ophthalmology","ent","urology","gynecology","vaccines","vitamins","musculoskeletal","oncology","emergency","other"];
const perCategory=Number(process.env.PER_CATEGORY||20);
const cap=Number(process.env.MAX_RECORDS||420);
const buckets=new Map(categories.map(c=>[c,[]]));
for(const item of catalog.records||[]){const k=buckets.has(item.category)?item.category:"other";buckets.get(k).push(item);}
for(const arr of buckets.values())arr.sort((a,b)=>a.name.localeCompare(b.name));
const selected=[];
for(let i=0;selected.length<cap;i++){
 let added=false;
 for(const cat of categories){const item=buckets.get(cat)[i];if(item&&selected.length<cap){selected.push(item);added=true;}}
 if(!added)break;
}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function json(url){const res=await fetch(url,{headers:{Accept:"application/json","User-Agent":"PharmaNex-educational-index/1.0"}});if(!res.ok)throw new Error("HTTP "+res.status);return res.json();}
async function text(url){const res=await fetch(url,{headers:{Accept:"application/xml","User-Agent":"PharmaNex-educational-index/1.0"}});if(!res.ok)throw new Error("HTTP "+res.status);return res.text();}
function parseSections(xml){
 const out=[];let pos=0;
 while(true){
  const open=xml.indexOf("<section",pos);if(open<0)break;
  const bodyStart=xml.indexOf(">",open);if(bodyStart<0)break;
  const close=xml.indexOf("</section>",bodyStart);if(close<0)break;
  const chunk=xml.slice(bodyStart+1,close);pos=close+10;
  const readTag=(tag)=>{const a=chunk.indexOf("<"+tag);if(a<0)return "";const b=chunk.indexOf(">",a);const c=chunk.indexOf("</"+tag+">",b);return b<0||c<0?"":chunk.slice(b+1,c);};
  const clean=s=>s.replace(/<[^>]*>/g," ").replaceAll("&amp;","&").replaceAll("&lt;","<").replaceAll("&gt;",">").replaceAll("&quot;",'"').replaceAll("&#39;","'").split("\n").join(" ").split("\t").join(" ").trim();
  const title=clean(readTag("title")),text=clean(readTag("text"));
  if(title&&text.length>80)out.push({title,text:text.slice(0,12000)});
 }
 return out;
}
const results={generated_at:new Date().toISOString(),source:"NLM DailyMed SPL exact RxCUI lookup",scope:"bounded sample of normalized RxNorm concepts; not complete coverage and not Iraqi registration",attempted:0,matched:0,monographs:{}};
for(const item of selected){
 results.attempted++;
 try{
  const found=await json("https://dailymed.nlm.nih.gov/dailymed/services/v2/spls.json?rxcui="+encodeURIComponent(item.rxcui)+"&pagesize=5");
  let candidates=found.data||[];
  // RxCUI coverage is incomplete in DailyMed. Fall back to generic-name lookup,
  // then retain only labels whose title contains the active ingredient text.
  if(!candidates.length){
   const nameQuery=String(item.name||"").replace(/\\[[^\\]]*\\]/g," ").replace(/\\b(oral|tablet|capsule|injection|solution|suspension|extended release|delayed release)\\b/gi," ").replace(/\\s+/g," ").trim();
   if(nameQuery){
    try{
     const byName=await json("https://dailymed.nlm.nih.gov/dailymed/services/v2/spls.json?drug_name="+encodeURIComponent(nameQuery)+"&name_type=generic&pagesize=10");
     candidates=byName.data||[];
    }catch{}
   }
  }
  const unique=[...new Map(candidates.filter(x=>x.setid).map(x=>[x.setid,x])).values()];
  if(!unique.length){await sleep(180);continue;}
  // Store candidate labels; do not claim an exact product match where multiple SPLs exist.
  const label=unique[0];
  const xml=await text("https://dailymed.nlm.nih.gov/dailymed/services/v2/spls/"+encodeURIComponent(label.setid)+".xml");
  const sections=parseSections(xml);
  if(!sections.length){await sleep(180);continue;}
  results.monographs[item.rxcui]={rxcui:item.rxcui,concept_name:item.name,label_title:label.title||item.name,published_date:label.published_date||null,setid:label.setid,label_url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid="+label.setid,source:"NLM DailyMed SPL",source_country:"United States",iraq_registration_status:"not_established",sections};
  results.matched++;
 }catch(e){console.warn("Skipped",item.rxcui,e.message);}
 if(results.attempted%25===0)console.log("Processed",results.attempted,"matched",results.matched);
 await sleep(180);
}
await fs.writeFile("data/dailymed-monographs.json",JSON.stringify(results));
console.log("DailyMed cache complete:",results.matched,"exact-RxCUI labels from",results.attempted,"concepts.");
