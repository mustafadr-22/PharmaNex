const T={ar:{workspace:"مساحة العمل",overview:"الرئيسية",drug_library:"موسوعة الأدوية",dose_tools:"أدوات الجرعات",interactions:"التداخلات الدوائية",clinical_cases:"الحالات السريرية",learning:"التعلم والاختبارات",safety_first:"السلامة أولاً",safety_note:"المعلومة الدوائية يجب أن تكون موثقة.",hero_tag:"منصتك الصيدلانية المتكاملة",hero_title:"المعرفة الدوائية،<br><span>بثقة ووضوح.</span>",hero_desc:"مرجع علمي ومساعد تعليمي يجمع المعلومات الدوائية والأدوات الصيدلانية في مساحة واحدة.",explore:"استكشف موسوعة الأدوية",quick_access:"وصول سريع",start_here:"ابدأ من هنا",tools_growing:"نعمل على توسيع الأدوات والمراجع",drug_library_desc:"ابحث عن الدواء ومعلوماته الأساسية",interactions_desc:"أداة مراجعة التداخلات قيد التطوير",cases_desc:"تعلّم من سيناريوهات تعليمية",learning_desc:"اختبر معلوماتك وطوّر مهاراتك",prototype_notice:"نسخة تأسيسية قيد التطوير",prototype_desc:"المحتوى الظاهر حالياً تجريبي. لا تستخدم هذه النسخة لاتخاذ قرارات علاجية أو لتحديد جرعات المرضى.",reference_center:"المركز المعرفي",catalog_intro:"فهرس منظم للأدوية الشائعة كنقطة انطلاق. ستظهر البيانات العلمية المعتمدة بعد ربط النشرات الرسمية ومراجعتها.",search_placeholder:"ابحث بالاسم التجاري أو العلمي أو المادة الفعالة...",sample_entries:"فهرس تجريبي",not_verified:"بيانات توضيحية غير معتمدة سريرياً",in_development:"قيد التطوير",module_desc:"سيتم بناء هذه الوحدة وربطها بمراجع موثوقة واختبارها قبل إتاحتها.",back_home:"العودة للرئيسية",footer_note:"مرجع تعليمي · ليس بديلاً عن التقييم المهني",catalog_count:"عنصر في الفهرس التجريبي",catalog_tip:"اختر بطاقة لعرض بطاقة تعريف تعليمية",demo_monograph:"بطاقة تعريف تجريبية",demo_warning:"هذه بطاقة توضيحية وليست مرجعاً علاجياً. لم تتم مراجعة معلومات الجرعات أو الاستخدام.",class_label:"التصنيف",status_label:"حالة المحتوى",unverified_label:"غير موثق سريرياً",source_label:"المصدر",source_pending:"بانتظار ربط النشرة الرسمية والمراجع الدوائية",no_results:"لا توجد نتائج مطابقة. جرّب كلمة بحث أخرى.",all:"الكل",pain:"مسكنات",antibiotic:"مضادات حيوية",chronic:"أمراض مزمنة",digestive:"الجهاز الهضمي",demo:"تجريبي"},en:{workspace:"Workspace",overview:"Overview",drug_library:"Drug Library",dose_tools:"Dose Tools",interactions:"Drug Interactions",clinical_cases:"Clinical Cases",learning:"Learning & Quizzes",safety_first:"Safety first",safety_note:"Drug information must be sourced.",hero_tag:"Your integrated pharmaceutical platform",hero_title:"Pharmaceutical knowledge,<br><span>with clarity and confidence.</span>",hero_desc:"A scientific reference and learning companion bringing medicine information and pharmacy tools into one workspace.",explore:"Explore drug library",quick_access:"QUICK ACCESS",start_here:"Start here",tools_growing:"Expanding tools and references",drug_library_desc:"Search medicines and core information",interactions_desc:"Interaction review tool in development",cases_desc:"Learn through clinical scenarios",learning_desc:"Test your knowledge and build skills",prototype_notice:"Foundational version in development",prototype_desc:"Current entries are illustrative only. Do not use this version for treatment decisions or patient dosing.",reference_center:"KNOWLEDGE CENTER",catalog_intro:"An organized starter index of common medicines. Verified scientific information will appear after official labeling and references are integrated and reviewed.",search_placeholder:"Search brand, generic, or active ingredient...",sample_entries:"Demo index",not_verified:"Illustrative data — not clinically verified",in_development:"IN DEVELOPMENT",module_desc:"This module will be built, connected to trusted references, and tested before release.",back_home:"Back to overview",footer_note:"Educational reference · Not a substitute for professional judgment",catalog_count:"items in demo index",catalog_tip:"Select a card to view its educational profile",demo_monograph:"DEMO MEDICINE PROFILE",demo_warning:"This is an illustrative profile, not a treatment reference. Dose and use information has not been reviewed.",class_label:"CLASSIFICATION",status_label:"CONTENT STATUS",unverified_label:"Not clinically verified",source_label:"SOURCE",source_pending:"Official labeling and medicine references pending integration",no_results:"No matching results. Try another search term.",all:"All",pain:"Analgesics",antibiotic:"Antibiotics",chronic:"Chronic care",digestive:"Digestive",demo:"DEMO"}};
let medicines=[
{id:"paracetamol",name:"Paracetamol",generic:"Acetaminophen",ar:"باراسيتامول",arGeneric:"أسيتامينوفين",group:"pain",classAr:"مسكن وخافض للحرارة",classEn:"Analgesic / antipyretic",letter:"P"},
{id:"ibuprofen",name:"Ibuprofen",generic:"Ibuprofen",ar:"إيبوبروفين",arGeneric:"إيبوبروفين",group:"pain",classAr:"مضاد التهاب غير ستيرويدي",classEn:"Non-steroidal anti-inflammatory drug",letter:"I"},
{id:"amoxicillin",name:"Amoxicillin",generic:"Amoxicillin",ar:"أموكسيسيلين",arGeneric:"أموكسيسيلين",group:"antibiotic",classAr:"مضاد حيوي من مجموعة البنسلين",classEn:"Aminopenicillin antibiotic",letter:"A"},
{id:"azithromycin",name:"Azithromycin",generic:"Azithromycin",ar:"أزيثروميسين",arGeneric:"أزيثروميسين",group:"antibiotic",classAr:"مضاد حيوي من مجموعة الماكروليدات",classEn:"Macrolide antibiotic",letter:"A"},
{id:"metformin",name:"Metformin",generic:"Metformin",ar:"ميتفورمين",arGeneric:"ميتفورمين",group:"chronic",classAr:"خافض لسكر الدم من مجموعة البيغوانيد",classEn:"Biguanide antihyperglycemic",letter:"M"},
{id:"atorvastatin",name:"Atorvastatin",generic:"Atorvastatin",ar:"أتورفاستاتين",arGeneric:"أتورفاستاتين",group:"chronic",classAr:"مثبط إنزيم HMG‑CoA reductase",classEn:"HMG-CoA reductase inhibitor",letter:"A"},
{id:"amlodipine",name:"Amlodipine",generic:"Amlodipine",ar:"أملوديبين",arGeneric:"أملوديبين",group:"chronic",classAr:"حاصر قنوات الكالسيوم",classEn:"Calcium channel blocker",letter:"A"},
{id:"omeprazole",name:"Omeprazole",generic:"Omeprazole",ar:"أوميبرازول",arGeneric:"أوميبرازول",group:"digestive",classAr:"مثبط مضخة البروتون",classEn:"Proton pump inhibitor",letter:"O"},
{id:"pantoprazole",name:"Pantoprazole",generic:"Pantoprazole",ar:"بانتوبرازول",arGeneric:"بانتوبرازول",group:"digestive",classAr:"مثبط مضخة البروتون",classEn:"Proton pump inhibitor",letter:"P"},
{id:"ondansetron",name:"Ondansetron",generic:"Ondansetron",ar:"أوندانسيترون",arGeneric:"أوندانسيترون",group:"digestive",classAr:"مضاد لمستقبلات 5‑HT3",classEn:"5-HT3 receptor antagonist",letter:"O"}
];
const categories=[["all","الكل","All"],["analgesics","المسكنات وخافضات الحرارة","Analgesics & antipyretics"],["anti_infectives","المضادات الحيوية ومضادات العدوى","Antibiotics & anti-infectives"],["cardiovascular","أدوية القلب والضغط","Cardiovascular & antihypertensives"],["endocrine","السكري والغدد والهرمونات","Diabetes, endocrine & hormones"],["gastrointestinal","الجهاز الهضمي","Gastrointestinal"],["respiratory","الجهاز التنفسي","Respiratory"],["neurology","الأعصاب والصرع","Neurology & epilepsy"],["psychiatry","الصحة النفسية","Psychiatry"],["allergy","الحساسية والمناعة","Allergy & immunology"],["dermatology","الجلدية","Dermatology"],["musculoskeletal","العظام والمفاصل والروماتيزم","Musculoskeletal & rheumatology"],["hematology","الدم والتخثر","Hematology & coagulation"],["oncology","الأورام","Oncology"],["ophthalmology","العيون","Ophthalmology"],["ent","الأنف والأذن والحنجرة","ENT"],["urology","المسالك البولية","Urology"],["gynecology","النسائية والتوليد","Gynecology & obstetrics"],["vaccines","اللقاحات","Vaccines"],["vitamins","الفيتامينات والمعادن","Vitamins & minerals"],["emergency","الطوارئ والتخدير","Emergency & anesthesia"],["other","أدوية أخرى","Other"]];const groupMap={pain:"analgesics",antibiotic:"anti_infectives",chronic:"endocrine",digestive:"gastrointestinal"};let lang="ar",view="home",activeFilter="all";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const label=k=>T[lang][k]||k;
function renderCategoryFilters(){const host=$("#drugFilters");host.innerHTML=categories.map(([id,ar,en])=>'<button class="filter-chip '+(activeFilter===id?'active':'')+'" data-filter="'+id+'">'+(lang==="ar"?ar:en)+'</button>').join("");}
function applyLang(){document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";$$("[data-i18n]").forEach(e=>{let k=e.dataset.i18n;if(T[lang][k])e.innerHTML=T[lang][k]});$$("[data-i18n-placeholder]").forEach(e=>e.placeholder=T[lang][e.dataset.i18nPlaceholder]||"");$("#langBtn").textContent=lang==="ar"?"EN":"ع";const keys={home:"overview",drugs:"drug_library",interactions:"interactions",cases:"clinical_cases",learning:"learning",calculator:"dose_tools"};$("#pageTitle").textContent=label(keys[view]||"overview");if(view!=="home"&&view!=="drugs")$("#placeholderTitle").textContent=lang==="ar"?"هذه الوحدة قادمة":"This module is coming soon";if(view==="drugs")renderCategoryFilters();}
function renderDrugs(q=""){const query=q.trim().toLowerCase();if(catalogWorker){catalogRequest++;catalogWorker.postMessage({type:"search",requestId:catalogRequest,query,filter:activeFilter,lang});return;}const rows=medicines.filter(d=>(activeFilter==="all"||(groupMap[d.group]||d.group||"other")===activeFilter)&&(!query||[d.name,d.generic,d.ar,d.arGeneric].join(" ").toLowerCase().includes(query)));renderDrugRows(rows.slice(0,100),rows.length);}
const catalogItems=new Map();
function openDrug(id){
 const item=catalogItems.get(String(id));
 const d=medicines.find(x=>x.id===String(id))||medicines.find(x=>item&&x.name.toLowerCase()===String(item.name||"").toLowerCase());
 const x=d?window.drugDetails?.[d.id]:null;
 const name=d?(lang==="ar"?d.ar:d.name):(item?.name||String(id));
 $("#modalDrugName").textContent=name;
 $("#modalDrugGeneric").textContent=d?(lang==="ar"?"الاسم العلمي: "+d.arGeneric:"Generic name: "+d.generic):(lang==="ar"?"المفهوم الدوائي: "+(item?.generic||item?.name||"غير محدد"):"Drug concept: "+(item?.generic||item?.name||"Not specified"));
 $("#modalDrugClass").textContent=d?(lang==="ar"?d.classAr:d.classEn):(lang==="ar"?"مفهوم دوائي موحّد — غير متحقق للسوق العراقي":"Normalized medicine concept — Iraq market not verified");
 const sections=[["mechanism","آلية العمل","Mechanism"],["uses","الاستعمالات","Uses"],["avoid","موانع الاستعمال","Contraindications"],["cautions","التحذيرات والاحتياطات","Warnings & precautions"],["adverse","الآثار الجانبية","Adverse effects"],["interactions","التداخلات الدوائية","Drug interactions"],["special","الحمل والرضاعة والفئات الخاصة","Pregnancy, lactation & special groups"],["monitor","المتابعة والفحوصات","Monitoring"],["admin","طريقة الاستعمال والإرشادات","Administration & counseling"],["overdose","الجرعة الزائدة","Overdose"],["dose","الجرعات","Dosing"],["forms","الأشكال والتركيزات","Dosage forms"]];
 const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 if(x){
  $("#modalDetails").innerHTML=sections.map(([k,ar,en])=>'<article class="monograph-section"><h3>'+(lang==="ar"?ar:en)+'</h3><p>'+esc(x[k]||"غير متوفر ضمن الملخص الحالي")+'</p></article>').join("")+'<div class="monograph-source"><b>'+(lang==="ar"?"مرجع النشرة الرسمية":"Official label reference")+'</b><a href="'+esc(x.source)+'" target="_blank" rel="noopener">DailyMed — '+esc(d.name)+'</a><p>'+(lang==="ar"?"المصدر الأمريكي لا يثبت تسجيل المنتج أو توفره في العراق. تحقق من النشرة المحلية للعلامة التجارية والتركيز المحدد.":"A US label does not establish Iraqi registration or availability.")+'</p></div>';
 }else{
  $("#modalDetails").innerHTML='<article class="monograph-section"><h3>'+(lang==="ar"?"ملخص السجل":"Record summary")+'</h3><p>'+(lang==="ar"?"هذا سجل لمفهوم دوائي من فهرس RxNorm. لا تتوفر له حالياً نشرة محلية مراجعة أو تفاصيل سريرية موثقة داخل المنصة.":"This is an RxNorm medicine concept. A reviewed local leaflet and verified clinical monograph are not currently available.")+'</p></article><article class="monograph-section"><h3>'+(lang==="ar"?"حالة التحقق":"Verification status")+'</h3><p>'+(lang==="ar"?"غير متحقق من التسجيل أو التوفر في العراق. لا تستنتج الجرعات أو الاستعمالات من هذا السجل.":"Iraqi registration and availability are unverified. Do not infer doses or indications from this record.")+'</p><p>RxCUI: '+esc(item?.rxcui||id)+'</p></article><div class="monograph-source"><b>'+(lang==="ar"?"المصدر":"Source")+'</b><p>NLM RxNorm</p></div>';
 }
 $("#drugModal").classList.remove("hidden");
 if(!x && item) loadDailyMedMonograph(item,id);
}
async function loadDailyMedMonograph(item,id){
 const host=$("#modalDetails");
 const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const term=String(item.generic||item.name||"").trim();
 if(!term)return;
 host.insertAdjacentHTML("afterbegin",'<p class="empty-state" id="liveLabelStatus">'+(lang==="ar"?"جارٍ البحث عن النشرة الدوائية الرسمية...":"Searching official drug labels...")+'</p>');
 try{
  const endpoint="https://dailymed.nlm.nih.gov/dailymed/services/v2/spls.json?drug_name="+encodeURIComponent(term)+"&name_type=generic&pagesize=5";
  const response=await fetch(endpoint,{headers:{Accept:"application/json"}});
  if(!response.ok)throw new Error("DailyMed HTTP "+response.status);
  const result=await response.json();
  if(!$("#drugModal")||$("#drugModal").classList.contains("hidden")||!$("#modalDrugName").textContent)return;
  const candidates=Array.isArray(result.data)?result.data:[];
  const status=$("#liveLabelStatus");
  if(!candidates.length){
   if(status)status.textContent=lang==="ar"?"لم نعثر على نشرة مطابقة في DailyMed. هذا لا يعني أن الدواء غير مسجل في العراق.":"No matching DailyMed label was found. This does not indicate Iraqi registration status.";
   host.insertAdjacentHTML("beforeend",'<div class="monograph-source"><a target="_blank" rel="noopener" href="https://dailymed.nlm.nih.gov/dailymed/search.cfm?query='+encodeURIComponent(term)+'">'+(lang==="ar"?"فتح بحث النشرات":"Search official labels")+'</a></div>');
   return;
  }
  const chosen=candidates[0], setid=chosen.setid;
  const labelUrl="https://dailymed.nlm.nih.gov/dailymed/services/v2/spls/"+encodeURIComponent(setid)+".xml";
  const labelResponse=await fetch(labelUrl);
  if(!labelResponse.ok)throw new Error("Label document unavailable");
  const xmlText=await labelResponse.text();
  const xml=new DOMParser().parseFromString(xmlText,"application/xml");
  if(xml.querySelector("parsererror"))throw new Error("Invalid SPL XML");
  const sections=[...xml.getElementsByTagName("section")];
  const extracted=[];
  for(const section of sections){
   const title=section.getElementsByTagName("title")[0]?.textContent?.trim();
   const textNode=section.getElementsByTagName("text")[0];
   const body=(textNode?.textContent||"").replace(/\\s+/g," ").trim();
   if(title&&body&&body.length>30)extracted.push({title,body:body.slice(0,6500)});
  }
  const relevant=extracted.slice(0,18);
  if(status)status.remove();
  const pub=chosen.published_date||"";
  const title=chosen.title||term;
  const sectionsHtml=relevant.map(s=>'<article class="monograph-section"><h3>'+esc(s.title)+'</h3><p>'+esc(s.body)+'</p></article>').join("");
  const labelLink="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid="+encodeURIComponent(setid);
  host.insertAdjacentHTML("beforeend",'<div class="monograph-section"><h3>'+(lang==="ar"?"النشرة الرسمية المسترجعة":"Retrieved official label")+'</h3><p>'+esc(title)+(pub?" · "+esc(pub):"")+'</p><p>'+(lang==="ar"?"المحتوى التالي مقتطف من نشرة أمريكية منشورة في DailyMed، وليس إثباتاً للتسجيل أو التوفر في العراق. تحقق من نشرة الشركة والمنتج المحلي.":"The following is extracted from a US DailyMed label; it does not establish Iraqi registration or availability. Verify the local product leaflet.")+'</p><a target="_blank" rel="noopener" href="'+labelLink+'">DailyMed — '+esc(title)+'</a></div>'+sectionsHtml);
  if(!relevant.length)host.insertAdjacentHTML("beforeend",'<p class="empty-state">'+(lang==="ar"?"تم العثور على النشرة لكن تعذر استخراج أقسامها آلياً. افتح المصدر الرسمي.":"Label found, but its sections could not be parsed automatically. Open the official source.")+'</p>');
 }catch(error){
  const status=$("#liveLabelStatus");
  if(status)status.textContent=lang==="ar"?"تعذر تحميل النشرة تلقائياً حالياً. يمكنك فتح بحث DailyMed للمادة الفعالة.":"Could not load the label automatically. You can search DailyMed for this ingredient.";
  host.insertAdjacentHTML("beforeend",'<div class="monograph-source"><a target="_blank" rel="noopener" href="https://dailymed.nlm.nih.gov/dailymed/search.cfm?query='+encodeURIComponent(term)+'">DailyMed — '+esc(term)+'</a></div>');
  console.warn("DailyMed lookup:",error);
 }
}
function closeDrug(){ $("#drugModal").classList.add("hidden");}
function showView(v){view=v;$("#homeView").classList.toggle("hidden",v!=="home");$("#drugsView").classList.toggle("hidden",v!=="drugs");$("#placeholderView").classList.toggle("hidden",v==="home"||v==="drugs");$$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===v));applyLang();if(v==="drugs"){renderCategoryFilters();ensureCatalogLoaded();renderDrugs($("#drugSearch").value);}$("#sidebar").classList.remove("open");window.scrollTo(0,0);}
$$(".nav-item").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));$$("[data-go]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.go)));$("#exploreBtn").addEventListener("click",()=>showView("drugs"));$("#backHome").addEventListener("click",()=>showView("home"));$("#langBtn").addEventListener("click",()=>{lang=lang==="ar"?"en":"ar";applyLang();renderDrugs($("#drugSearch").value);});$("#themeBtn").addEventListener("click",()=>document.documentElement.classList.toggle("dark"));$("#menuBtn").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));let searchTimer;$("#drugSearch").addEventListener("input",e=>{const value=e.target.value;clearTimeout(searchTimer);searchTimer=setTimeout(()=>renderDrugs(value),180);});$("#drugFilters").addEventListener("click",e=>{const chip=e.target.closest("[data-filter]");if(!chip)return;activeFilter=chip.dataset.filter;renderCategoryFilters();renderDrugs($("#drugSearch").value);});$("#drugList").addEventListener("click",e=>{const row=e.target.closest("button[data-drug]");if(!row)return;e.preventDefault();const id=row.getAttribute("data-drug");openDrug(id);});$("#closeDrugModal").addEventListener("click",closeDrug);$("#drugModal").addEventListener("click",e=>{if(e.target.id==="drugModal")closeDrug();});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDrug();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();showView("drugs");$("#drugSearch").focus();}});applyLang();
// Large catalog indexing and filtering run in a Web Worker, never on the UI thread.
let catalogWorker=null;
let catalogRequest=0;
function ensureCatalogLoaded(){
  if(!("Worker" in window)) return;
  if(catalogWorker) return;
  try {
    catalogWorker=new Worker("./catalog-worker.js?v=20270101");
    catalogWorker.onmessage=(event)=>{
      const data=event.data||{};
      if(data.type==="ready"){
        const meta=document.querySelector(".catalog-meta b");
        if(meta) meta.textContent=lang==="ar"?"فهرس دوائي موحّد — RxNorm":"Normalized medicine index — RxNorm";
        const note=document.querySelector(".catalog-meta span");
        if(note) note.textContent=lang==="ar"?"مفاهيم دوائية أمريكية المصدر؛ لا تثبت التسجيل العراقي أو توفر الدواء":"US-source concepts; does not establish Iraqi registration or availability";
        return;
      }
      if(data.type==="results" && data.requestId===catalogRequest) renderDrugRows(data.rows||[],data.total||0);
      if(data.type==="error") console.warn("Catalog worker:",data.message);
    };
    catalogWorker.postMessage({type:"init"});
  } catch(error) { console.warn("Catalog worker unavailable",error); catalogWorker=null; }
}
function renderDrugRows(rows,total){
  catalogItems.clear(); rows.forEach(d=>catalogItems.set(String(d.id),d));
  $("#resultCount").textContent=Number(total).toLocaleString();
  $("#drugList").innerHTML=rows.length?rows.map(d=>'<button type="button" class="drug-row" data-drug="'+d.id+'"><span class="drug-symbol">'+(d.letter||"?")+'</span><span class="drug-info"><b>'+(lang==="ar"?(d.ar||d.name):d.name)+'</b><small>'+(lang==="ar"?(d.arGeneric||d.generic||d.name):(d.generic||d.name))+'</small></span><span class="drug-class">'+(lang==="ar"?(d.classAr||"مفهوم دوائي موحّد — غير متحقق محلياً"):(d.classEn||"Normalized concept — not locally verified"))+'</span><span class="demo-tag">'+(d.sourceTag||"NLM")+'</span><span class="drug-arrow">↗</span></button>').join(""):'<p class="empty-state">'+label("no_results")+'</p>';
  if(total>rows.length) $("#drugList").insertAdjacentHTML("beforeend",'<p class="empty-state">'+(lang==="ar"?"تظهر أول "+rows.length+" نتيجة. استخدم البحث لتضييق النتائج.":"Showing first "+rows.length+" results. Refine your search.")+'</p>');
}

function openLearningStage(id){["caseStage","quizStage"].forEach(x=>document.getElementById(x)?.classList.add("hidden"));document.getElementById(id)?.classList.remove("hidden");}
document.getElementById("startCase")?.addEventListener("click",()=>openLearningStage("caseStage"));
document.getElementById("startQuiz")?.addEventListener("click",()=>openLearningStage("quizStage"));
document.querySelectorAll("[data-close-stage]").forEach(b=>b.addEventListener("click",()=>b.closest(".learning-stage")?.classList.add("hidden")));
document.querySelectorAll("[data-question]").forEach(group=>group.querySelectorAll("[data-answer]").forEach(btn=>btn.addEventListener("click",()=>{
 const isCase=group.dataset.question==="case", correct=isCase?"b":"a", feedback=document.getElementById(isCase?"caseFeedback":"quizFeedback");
 group.querySelectorAll("button").forEach(x=>{x.disabled=true;x.classList.toggle("chosen",x===btn);x.classList.toggle("correct",x.dataset.answer===correct);});
 feedback.textContent=btn.dataset.answer===correct?(lang==="ar"?"إجابة صحيحة. أحسنت!":"Correct. Well done!"):(lang==="ar"?"ليست الإجابة الأفضل. راجع الخيار المميز وتفسيره.":"Not the best answer. Review the highlighted option.");
 feedback.classList.remove("hidden");feedback.classList.toggle("good",btn.dataset.answer===correct);
})));

document.getElementById("homeSearch")?.addEventListener("click",()=>{showView("drugs");document.getElementById("drugSearch")?.focus();});
document.getElementById("homeSearch")?.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();showView("drugs");document.getElementById("drugSearch")?.focus();}});
document.querySelectorAll("[data-category]").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.category;showView("drugs");renderCategoryFilters();renderDrugs(document.getElementById("drugSearch")?.value||"");}));
