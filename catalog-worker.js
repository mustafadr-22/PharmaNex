let records=null;
let loading=null;
const groupMap={pain:"analgesics",antibiotic:"anti_infectives",chronic:"endocrine",digestive:"gastrointestinal"};
async function load(){
  if(records) return records;
  if(!loading) loading=fetch("./data/rxnorm-catalog.json",{cache:"force-cache"}).then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.json();}).then(data=>(data.records||[]).map(r=>({
    id:String(r.id||r.rxcui||r.name),
    name:String(r.name||""),
    generic:String(r.name||""),
    ar:String(r.name||""),
    arGeneric:String(r.synonym||r.name||""),
    group:r.category||"other",
    classAr:"مفهوم دوائي موحّد — غير متحقق للسوق العراقي",
    classEn:"Normalized drug concept — Iraq market not verified",
    letter:String(r.name||"?").charAt(0).toUpperCase(),
    sourceTag:"NLM",
    rxcui:r.rxcui,
    verificationStatus:r.verification_status,
    sourceUrl:r.source_url,
    marketCountry:r.market_country
  }))).then(items=>{records=items;return records;});
  return loading;
}
self.onmessage=async event=>{
  const msg=event.data||{};
  try{
    if(msg.type==="init"){await load();self.postMessage({type:"ready",count:records.length});return;}
    if(msg.type!=="search")return;
    const all=await load();
    const q=String(msg.query||"").toLocaleLowerCase();
    const filter=msg.filter||"all";
    const matched=[];
    let total=0;
    for(const d of all){
      const group=groupMap[d.group]||d.group||"other";
      if(filter!=="all"&&group!==filter)continue;
      if(q&&!((d.name+" "+d.generic+" "+d.ar+" "+d.arGeneric).toLocaleLowerCase().includes(q)))continue;
      total++;
      if(matched.length<100)matched.push(d);
    }
    self.postMessage({type:"results",requestId:msg.requestId,rows:matched,total});
  }catch(error){self.postMessage({type:"error",message:String(error&&error.message||error)});}
};