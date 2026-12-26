"use strict";
const $=id=>document.getElementById(id);
const I={
 en:{title:"Oat BD — ওট",sub:"Oats (Avena sativa) in Bangladesh: a 30-hectare minor cereal with no local grain variety yet — facts, uses, planner, kitchen scaler, log and quiz. Works offline.",tabs:["Guide","Uses","Plan","Kitchen","Log","Quiz","Data"],search:"Search uses…",all:"All",food:"Food",fodder:"Fodder",industry:"Industry",none:"No uses match.",areaDec:"Plot area (decimal; 33 decimal = 1 bigha)",sowDate:"Sowing date (optional)",calc:"Calculate",planNote:"Estimates only, labelled by source: BD grain 1.08 t/ha (2020-21 mean), minor-cereal level about 2.0 t/ha, fodder seed 30 kg/ha (Mymensingh trial), green fodder 27.05 t/ha per cut (Savar 2023). Not a yield promise; ask your local DAE/BLRI office.",dryGrams:"Dry oats (grams)",kitchenNote:"USDA FDC 173904 per 100 g dry; beta-glucan about 4 g/100 g. The 3 g/day figure is the FDA/EU claim basis within a suitable diet, not medical advice.",date:"Date",kind:"Kind",kg:"Amount (kg)",note:"Note (optional)",add:"Add entry",grain:"Grain",green:"Green fodder",hay:"Hay",emptyLog:"No entries yet.",del:"Delete",totals:"Totals",export:"Export JSON",import:"Paste exported JSON to import",importBtn:"Import",erase:"Erase all data",badImport:"Import rejected: not a valid oat-bd export. Nothing changed.",okImport:"Imported.",erased:"Erased.",confirmErase:"Erase all log and quiz data?",invalid:"Please check the highlighted values.",future:"Date cannot be in the future.",best:"Best score",score:"Score",next:"Next",restart:"Restart quiz",foot:"Muse Project Factory Ω run #753 · Sources are labelled on every card · No live prices, no medical claims · Data stays in your browser (localStorage).",
  planLines:p=>`Area: ${fmt(p.decimal,lang,1)} decimal = ${fmt(p.ha,lang,4)} ha = ${fmt(p.bigha,lang,2)} bigha = ${fmt(p.acre,lang,3)} acre\nGrain at BD 2020-21 mean 1.08 t/ha: ${fmt(p.grainBd,lang,3)} t\nGrain at minor-cereal level 2.0 t/ha: ${fmt(p.grainMinor,lang,3)} t\nFodder seed at 30 kg/ha: ${fmt(p.seedFodderKg,lang,1)} kg\nGreen fodder at 27.05 t/ha per cut: ${fmt(p.greenFodderT,lang,2)} t`,
  sowIn:d=>`Sowing month is in the Nov-Dec cool-season window used in BD trials. Fodder cut at +67 days: ${digits(d,lang)}`,
  sowOut:d=>`Outside the Nov-Dec window of the BD trials - expect heat stress risk. Fodder cut at +67 days would be: ${digits(d,lang)}`,
  kitchenLines:k=>`${fmt(k.grams,lang,0)} g dry = ${fmt(k.servings40,lang,2)} x 40 g servings\nEnergy ${fmt(k.kcal,lang,0)} kcal · Protein ${fmt(k.protein,lang,1)} g · Fat ${fmt(k.fat,lang,1)} g\nCarbohydrate ${fmt(k.carbs,lang,1)} g · Fibre ${fmt(k.fibre,lang,1)} g\nBeta-glucan about ${fmt(k.beta,lang,2)} g = ${fmt(k.betaPctOf3,lang,0)}% of the 3 g/day claim basis (about 75 g dry oats at 4%)`},
 bn:{title:"ওট BD — Oat",sub:"বাংলাদেশে ওট (Avena sativa): মাত্র ৩০ হেক্টরের ক্ষুদ্র দানাশস্য, এখনো স্থানীয় দানা জাত নেই — তথ্য, ব্যবহার, পরিকল্পনা, রান্নাঘর হিসাব, লগ ও কুইজ। অফলাইনে চলে।",tabs:["গাইড","ব্যবহার","পরিকল্পনা","রান্নাঘর","লগ","কুইজ","ডেটা"],search:"ব্যবহার খুঁজুন…",all:"সব",food:"খাবার",fodder:"পশুখাদ্য",industry:"শিল্প",none:"কোনো ব্যবহার মিলল না।",areaDec:"জমির পরিমাণ (শতাংশ; ৩৩ শতাংশ = ১ বিঘা)",sowDate:"বপনের তারিখ (ঐচ্ছিক)",calc:"হিসাব করুন",planNote:"শুধু অনুমান, উৎসসহ: বাংলাদেশে দানা ১.০৮ টন/হেক্টর (২০২০-২১ গড়), ক্ষুদ্র দানাশস্যের স্তর প্রায় ২.০ টন/হেক্টর, খাদ্য বীজ ৩০ কেজি/হেক্টর (ময়মনসিংহ পরীক্ষা), সবুজ খাদ্য প্রতি কাটে ২৭.০৫ টন/হেক্টর (সাভার ২০২৩)। ফলনের প্রতিশ্রুতি নয়; স্থানীয় DAE/BLRI অফিসে জিজ্ঞাসা করুন।",dryGrams:"শুকনো ওট (গ্রাম)",kitchenNote:"USDA FDC 173904, শুকনো প্রতি ১০০ গ্রামে; বিটা-গ্লুকান প্রায় ৪ গ্রাম/১০০ গ্রাম। দিনে ৩ গ্রাম হলো উপযুক্ত খাদ্যের মধ্যে FDA/EU দাবির ভিত্তি, চিকিৎসা পরামর্শ নয়।",date:"তারিখ",kind:"ধরন",kg:"পরিমাণ (কেজি)",note:"নোট (ঐচ্ছিক)",add:"যোগ করুন",grain:"দানা",green:"সবুজ খাদ্য",hay:"খড়",emptyLog:"এখনো কোনো এন্ট্রি নেই।",del:"মুছুন",totals:"মোট",export:"JSON রপ্তানি",import:"আমদানির জন্য রপ্তানি করা JSON বসান",importBtn:"আমদানি",erase:"সব ডেটা মুছুন",badImport:"আমদানি বাতিল: বৈধ oat-bd রপ্তানি নয়। কিছু বদলায়নি।",okImport:"আমদানি হয়েছে।",erased:"মুছে ফেলা হয়েছে।",confirmErase:"সব লগ ও কুইজ ডেটা মুছবেন?",invalid:"মানগুলো যাচাই করুন।",future:"তারিখ ভবিষ্যতে হতে পারে না।",best:"সেরা স্কোর",score:"স্কোর",next:"পরের",restart:"কুইজ আবার শুরু",foot:"Muse Project Factory Ω রান #753 · প্রতিটি কার্ডে উৎস দেওয়া আছে · লাইভ দাম নয়, চিকিৎসা দাবি নয় · ডেটা আপনার ব্রাউজারেই থাকে (localStorage)।",
  planLines:p=>`জমি: ${fmt(p.decimal,lang,1)} শতাংশ = ${fmt(p.ha,lang,4)} হেক্টর = ${fmt(p.bigha,lang,2)} বিঘা = ${fmt(p.acre,lang,3)} একর\nবাংলাদেশ ২০২০-২১ গড় ১.০৮ টন/হেক্টরে দানা: ${fmt(p.grainBd,lang,3)} টন\nক্ষুদ্র দানাশস্যের স্তর ২.০ টন/হেক্টরে দানা: ${fmt(p.grainMinor,lang,3)} টন\n৩০ কেজি/হেক্টরে খাদ্য বীজ: ${fmt(p.seedFodderKg,lang,1)} কেজি\nপ্রতি কাটে ২৭.০৫ টন/হেক্টরে সবুজ খাদ্য: ${fmt(p.greenFodderT,lang,2)} টন`,
  sowIn:d=>`বপনের মাস বাংলাদেশের পরীক্ষার নভেম্বর–ডিসেম্বর শীতকালীন সময়ে আছে। +৬৭ দিনে খাদ্য কাটা: ${digits(d,lang)}`,
  sowOut:d=>`বাংলাদেশের পরীক্ষার নভেম্বর–ডিসেম্বর সময়ের বাইরে — গরমের চাপের ঝুঁকি থাকতে পারে। +৬৭ দিনে কাটা হতো: ${digits(d,lang)}`,
  kitchenLines:k=>`${fmt(k.grams,lang,0)} গ্রাম শুকনো = ${fmt(k.servings40,lang,2)} × ৪০ গ্রাম পরিবেশন\nশক্তি ${fmt(k.kcal,lang,0)} কিলোক্যালরি · প্রোটিন ${fmt(k.protein,lang,1)} গ্রাম · চর্বি ${fmt(k.fat,lang,1)} গ্রাম\nশর্করা ${fmt(k.carbs,lang,1)} গ্রাম · আঁশ ${fmt(k.fibre,lang,1)} গ্রাম\nবিটা-গ্লুকান প্রায় ${fmt(k.beta,lang,2)} গ্রাম = দিনে ৩ গ্রাম দাবির ভিত্তির ${fmt(k.betaPctOf3,lang,0)}% (৪% হারে প্রায় ৭৫ গ্রাম শুকনো ওট)`}
};
let lang=localStorage.getItem("oat-bd-lang")||"en";
let log=[];try{log=JSON.parse(localStorage.getItem("oat-bd-log")||"[]");if(!Array.isArray(log))log=[];}catch(_){log=[];}
let best=Number(localStorage.getItem("oat-bd-best")||0)||0;
let tab="guide",quizIdx=0,quizScore=0,quizAnswered=false;
const TABS=["guide","uses","plan","kitchen","log","quiz","data"];
function save(){localStorage.setItem("oat-bd-log",JSON.stringify(log));localStorage.setItem("oat-bd-best",String(best));localStorage.setItem("oat-bd-lang",lang);}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function render(){
 const t=I[lang];document.documentElement.lang=lang==="bn"?"bn":"en";
 $("title").textContent=t.title;$("subtitle").textContent=t.sub;$("foot").textContent=t.foot;
 $("langBtn").textContent=lang==="en"?"বাংলা":"English";
 $("tabs").innerHTML=TABS.map((id,i)=>`<button type="button" role="tab" data-tab="${id}" aria-selected="${tab===id}">${esc(t.tabs[i])}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
 TABS.forEach(id=>$("tab-"+id).hidden=tab!==id);
 document.querySelectorAll("[data-i]").forEach(el=>{el.textContent=t[el.dataset.i]||el.dataset.i;});
 $("facts").innerHTML=FACTS.map(f=>`<article class="card"><h3>${esc(f[lang].t)}</h3><p>${esc(f[lang].b)}</p><p class="src">${esc(f[lang].s)}</p></article>`).join("");
 $("useSearch").placeholder=t.search;
 const cat=$("useCat").value||"all";
 $("useCat").innerHTML=["all","food","fodder","industry"].map(c=>`<option value="${c}"${c===cat?" selected":""}>${esc(t[c])}</option>`).join("");
 renderUses();
 $("logKind").innerHTML=["grain","green","hay"].map(k=>`<option value="${k}">${esc(t[k])}</option>`).join("");
 renderLog();renderQuiz();
}
function renderUses(){
 const t=I[lang],q=($("useSearch").value||"").trim().toLowerCase(),cat=$("useCat").value||"all";
 const list=USES.filter(u=>(cat==="all"||u.cat===cat)&&(!q||u.en.t.toLowerCase().includes(q)||u.bn.t.includes(q)||u.en.b.toLowerCase().includes(q)||u.bn.b.includes(q)));
 $("uses").innerHTML=list.map(u=>`<article class="card"><h3>${esc(u[lang].t)}</h3><p>${esc(u[lang].b)}</p><p class="src">${esc(t[u.cat])}</p></article>`).join("");
 $("usesEmpty").hidden=list.length>0;$("usesEmpty").textContent=t.none;
}
function renderLog(){
 const t=I[lang],tt=totals(log);
 $("logTotals").textContent=log.length?`${t.totals}: ${t.grain} ${fmt(tt.grain,lang,1)} kg · ${t.green} ${fmt(tt.green,lang,1)} kg · ${t.hay} ${fmt(tt.hay,lang,1)} kg (${fmt(tt.count,lang,0)})`:"";
 $("logEmpty").textContent=log.length?"":t.emptyLog;
 $("logList").innerHTML=log.map((e,i)=>`<li><span>${esc(digits(e.date,lang))} · ${esc(t[e.kind]||e.kind)} · ${fmt(e.kg,lang,1)} kg${e.note?" · "+esc(e.note):""}</span><button type="button" data-del="${i}">${esc(t.del)}</button></li>`).join("");
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{log.splice(+b.dataset.del,1);save();renderLog();});
}
function renderQuiz(){
 const t=I[lang],box=$("quizBox");
 if(quizIdx>=QUIZ.length){box.innerHTML=`<div class="result">${t.score}: ${fmt(quizScore,lang,0)}/${fmt(QUIZ.length,lang,0)} · ${t.best}: ${fmt(best,lang,0)}/${fmt(QUIZ.length,lang,0)}</div><button type="button" id="qRestart">${esc(t.restart)}</button>`;
  $("qRestart").onclick=()=>{quizIdx=0;quizScore=0;quizAnswered=false;renderQuiz();};return;}
 const q=QUIZ[quizIdx];
 box.innerHTML=`<p>${fmt(quizIdx+1,lang,0)}/${fmt(QUIZ.length,lang,0)} · ${t.best}: ${fmt(best,lang,0)}</p><h3>${esc(q.q[lang])}</h3>`+
  q.opts.map((o,i)=>`<button type="button" class="quizopt" data-opt="${i}">${esc(o[lang])}</button>`).join("")+
  `<p id="qWhy"></p><button type="button" id="qNext" hidden>${esc(t.next)}</button>`;
 document.querySelectorAll(".quizopt").forEach(b=>b.onclick=()=>{
  if(quizAnswered)return;quizAnswered=true;const i=+b.dataset.opt;
  document.querySelectorAll(".quizopt").forEach((x,j)=>{if(j===q.a)x.classList.add("right");else if(j===i)x.classList.add("wrong");});
  if(i===q.a)quizScore++;
  $("qWhy").textContent=q.why[lang];$("qNext").hidden=false;});
 $("qNext").onclick=()=>{quizIdx++;quizAnswered=false;if(quizIdx>=QUIZ.length&&quizScore>best){best=quizScore;save();}renderQuiz();};
}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";save();render();};
$("useSearch").oninput=renderUses;$("useCat").onchange=renderUses;
$("planForm").onsubmit=e=>{e.preventDefault();const t=I[lang];const p=plan($("areaDec").value);
 if(!p){$("planErr").textContent=t.invalid;$("planOut").textContent="";return;}
 $("planErr").textContent="";let out=t.planLines(p);
 if($("sowDate").value){const s=sowingCheck($("sowDate").value);if(s)out+="\n"+(s.inWindow?t.sowIn(s.fodderCut):t.sowOut(s.fodderCut));}
 $("planOut").textContent=out;};
$("kitchenForm").onsubmit=e=>{e.preventDefault();const t=I[lang];const k=kitchen($("dryGrams").value);
 if(!k){$("kitchenErr").textContent=t.invalid;$("kitchenOut").textContent="";return;}
 $("kitchenErr").textContent="";$("kitchenOut").textContent=t.kitchenLines(k);};
$("logForm").onsubmit=e=>{e.preventDefault();const t=I[lang];
 const entry={date:$("logDate").value,kind:$("logKind").value,kg:Number($("logKg").value),note:$("logNote").value.trim()};
 const today=new Date().toISOString().slice(0,10);const errs=validateLog(entry,today);
 if(errs.length){$("logErr").textContent=errs.includes("future")?t.future:t.invalid;return;}
 $("logErr").textContent="";log.push(entry);save();renderLog();$("logKg").value="";$("logNote").value="";};
$("exportBtn").onclick=()=>{$("importText").value=JSON.stringify({app:"oat-bd",log,best},null,2);};
$("importBtn").onclick=()=>{const r=parseImport($("importText").value);
 if(!r){$("dataMsg").textContent=I[lang].badImport;return;}
 log=r.log;best=r.best;save();render();$("dataMsg").textContent=I[lang].okImport;};
$("eraseBtn").onclick=()=>{if(!confirm(I[lang].confirmErase))return;log=[];best=0;save();render();$("dataMsg").textContent=I[lang].erased;};
render();
