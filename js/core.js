"use strict";
/* Oat BD core logic - pure, Node-testable. No network, no secrets. */
const FACTS=[
 {id:"tiny",en:{t:"A 30-hectare crop in Bangladesh",b:"In 2020-21 oats covered about 30 ha in Bangladesh - 0.6% of the country's 4,813 ha of minor cereals - grown by roughly 183 farmers, at a mean yield of 1.08 t/ha.",s:"Food Security 2023, minor cereals in Bangladesh (DAE/BARI/NGO data, May 2021)"},bn:{t:"বাংলাদেশে মাত্র ৩০ হেক্টরের ফসল",b:"২০২০-২১ সালে বাংলাদেশে ওট ছিল প্রায় ৩০ হেক্টর — দেশের ৪,৮১৩ হেক্টর ক্ষুদ্র দানাশস্যের ০.৬% — প্রায় ১৮৩ জন কৃষক, গড় ফলন ১.০৮ টন/হেক্টর।",s:"Food Security 2023 (DAE/BARI/NGO তথ্য, মে ২০২১)"}},
 {id:"nolocal",en:{t:"No local grain variety yet",b:"Bangladesh has no released local grain-oat variety for human food, so supply relies on imports. Only two forage varieties, Oat-Kent and Oat Swan, had been studied for ruminant fodder.",s:"Australian J. Crop Science 17(12), 2023"},bn:{t:"এখনো স্থানীয় দানা জাত নেই",b:"মানুষের খাবারের জন্য বাংলাদেশে এখনো কোনো স্থানীয় ওট জাত অবমুক্ত হয়নি, তাই সরবরাহ আমদানিনির্ভর। গবাদি খাদ্যের জন্য শুধু Oat-Kent ও Oat Swan জাত নিয়ে গবেষণা হয়েছে।",s:"Australian J. Crop Science 17(12), 2023"}},
 {id:"dinajpur",en:{t:"100 US lines trialled in Dinajpur",b:"North South University with the University of Florida introduced 100 oat accessions and evaluated them in Dinajpur from November 2019 to April 2020 - a pioneer step toward breeding a Bangladesh-adapted grain oat.",s:"Australian J. Crop Science 17(12), 2023"},bn:{t:"দিনাজপুরে ১০০টি মার্কিন লাইন পরীক্ষা",b:"নর্থ সাউথ বিশ্ববিদ্যালয় ও ফ্লোরিডা বিশ্ববিদ্যালয় ১০০টি ওট অ্যাক্সেশন এনে ২০১৯ সালের নভেম্বর থেকে ২০২০ সালের এপ্রিল পর্যন্ত দিনাজপুরে মূল্যায়ন করে — বাংলাদেশ-উপযোগী জাত উদ্ভাবনের প্রথম ধাপ।",s:"Australian J. Crop Science 17(12), 2023"}},
 {id:"world",en:{t:"22.4 million tonnes worldwide (2024)",b:"World oat production was 22.4 million tonnes in 2024, led by Canada (3.4 Mt, 15%) and Russia (3.0 Mt, 13%), followed by Poland and Australia.",s:"FAOSTAT 2024 via Wikipedia / Commodity Origins"},bn:{t:"বিশ্বে ২২.৪ মিলিয়ন টন (২০২৪)",b:"২০২৪ সালে বিশ্বে ওট উৎপাদন ছিল ২২.৪ মিলিয়ন টন; শীর্ষে কানাডা (৩.৪ মিলিয়ন টন, ১৫%) ও রাশিয়া (৩.০ মিলিয়ন টন, ১৩%), তারপর পোল্যান্ড ও অস্ট্রেলিয়া।",s:"FAOSTAT 2024"}},
 {id:"nutrition",en:{t:"379 kcal, 13.2 g protein per 100 g dry",b:"Dry regular/quick oats give 379 kcal, 13.2 g protein, 6.5 g fat, 67.7 g carbohydrate and 10.1 g fibre per 100 g. A normal 40 g serving is about 152 kcal.",s:"USDA FoodData Central FDC 173904"},bn:{t:"শুকনো ১০০ গ্রামে ৩৭৯ কিলোক্যালরি, ১৩.২ গ্রাম প্রোটিন",b:"শুকনো ওটে প্রতি ১০০ গ্রামে ৩৭৯ কিলোক্যালরি, ১৩.২ গ্রাম প্রোটিন, ৬.৫ গ্রাম চর্বি, ৬৭.৭ গ্রাম শর্করা ও ১০.১ গ্রাম আঁশ থাকে। স্বাভাবিক ৪০ গ্রাম পরিবেশন প্রায় ১৫২ কিলোক্যালরি।",s:"USDA FoodData Central FDC 173904"}},
 {id:"beta",en:{t:"Beta-glucan: the 3 g rule",b:"Oats are rich in beta-glucan soluble fibre (about 4 g per 100 g dry). The US FDA authorised claim and the EU claim both rest on at least 3 g of oat beta-glucan a day as part of a suitable diet - not a promise for any one person.",s:"FDA 21 CFR 101.81; EU Regulation 1160/2011"},bn:{t:"বিটা-গ্লুকান: ৩ গ্রামের নিয়ম",b:"ওটে বিটা-গ্লুকান দ্রবণীয় আঁশ বেশি (শুকনো ১০০ গ্রামে প্রায় ৪ গ্রাম)। যুক্তরাষ্ট্রের FDA ও EU-এর দাবি দুটোই উপযুক্ত খাদ্যের অংশ হিসেবে দিনে অন্তত ৩ গ্রাম ওট বিটা-গ্লুকানের ওপর ভিত্তি করে — কারো ব্যক্তিগত প্রতিশ্রুতি নয়।",s:"FDA 21 CFR 101.81; EU Regulation 1160/2011"}},
 {id:"fodder",en:{t:"Savar fodder: 27 t/ha green biomass",b:"A 2023 Savar (Dhaka) survey of 30 oat-fodder households recorded green biomass of 27.05 t/ha per cut and crude protein of 9.06% in oat grass.",s:"Int. J. Natural & Social Sciences 10(2), 2023 (BLRI authors)"},bn:{t:"সাভারে সবুজ খাদ্য: ২৭ টন/হেক্টর",b:"২০২৩ সালে সাভারের ৩০টি ওট-খাদ্য পরিবারের জরিপে প্রতি কাটে সবুজ জৈবভর ২৭.০৫ টন/হেক্টর ও ওট ঘাসে অপরিশোধিত প্রোটিন ৯.০৬% পাওয়া যায়।",s:"Int. J. Natural & Social Sciences 10(2), 2023"}},
 {id:"bau",en:{t:"Mymensingh trial: 30 kg/ha, cut at 67 days",b:"At Bangladesh Agricultural University, Mymensingh, fodder oat seed from CCBDF Savar was broadcast at 30 kg/ha and harvested 67 days after sowing, alongside gama and sorghum forages.",s:"Bangladesh J. Animal Science 39(1&2), 2010"},bn:{t:"ময়মনসিংহ পরীক্ষা: ৩০ কেজি/হেক্টর, ৬৭ দিনে কাটা",b:"বাংলাদেশ কৃষি বিশ্ববিদ্যালয়, ময়মনসিংহে সাভার CCBDF থেকে আনা বীজ ৩০ কেজি/হেক্টর হারে ছিটিয়ে বপন করে ৬৭ দিন পর কাটা হয়, গামা ও জোয়ার খাদ্যের পাশাপাশি।",s:"Bangladesh J. Animal Science 39(1&2), 2010"}}
];
const USES=[
 {id:"porridge",cat:"food",en:{t:"Porridge / oatmeal",b:"Rolled or quick oats cooked in water or milk; dry 40 g is a typical serving."},bn:{t:"পোরিজ / ওটমিল",b:"পানি বা দুধে রান্না করা রোলড বা কুইক ওট; শুকনো ৪০ গ্রাম স্বাভাবিক পরিবেশন।"}},
 {id:"bran",cat:"food",en:{t:"Oat bran",b:"The fibre-rich outer layer; richer in beta-glucan than flakes (FDA minimum 5.5% for the claim)."},bn:{t:"ওট ব্র্যান (ভুসি)",b:"আঁশসমৃদ্ধ বাইরের স্তর; ফ্লেক্সের চেয়ে বিটা-গ্লুকান বেশি (দাবির জন্য FDA ন্যূনতম ৫.৫%)।"}},
 {id:"flour",cat:"food",en:{t:"Oat flour & baking",b:"Whole oat flour for breads, biscuits and mixes; no gluten network, so blends behave differently from wheat."},bn:{t:"ওটের আটা ও বেকিং",b:"রুটি, বিস্কুট ও মিশ্রণের জন্য পূর্ণ ওটের আটা; গ্লুটেন জাল নেই বলে গমের চেয়ে আচরণ আলাদা।"}},
 {id:"drink",cat:"food",en:{t:"Oat drink",b:"Water-extracted oat beverage; check the label for added sugar and fortification - products vary widely."},bn:{t:"ওট পানীয়",b:"পানি দিয়ে তৈরি ওট পানীয়; যোগ করা চিনি ও পুষ্টি-সংযোজন লেবেলে দেখুন — পণ্যভেদে অনেক পার্থক্য।"}},
 {id:"greenfodder",cat:"fodder",en:{t:"Green fodder",b:"Cool-season green feed for cattle and goats; Savar growers recorded about 27 t/ha green biomass per cut."},bn:{t:"সবুজ পশুখাদ্য",b:"গরু-ছাগলের শীতকালীন সবুজ খাদ্য; সাভারের চাষিরা প্রতি কাটে প্রায় ২৭ টন/হেক্টর পেয়েছেন।"}},
 {id:"hay",cat:"fodder",en:{t:"Hay & straw bedding",b:"Dried oat forage and straw used as roughage and animal bedding where available."},bn:{t:"খড় ও বিছানা",b:"শুকনো ওট খাদ্য ও খড় রাফেজ এবং পশুর বিছানা হিসেবে ব্যবহৃত হয়।"}},
 {id:"cosmetic",cat:"industry",en:{t:"Colloidal oatmeal (skin care)",b:"Finely ground oats used in soaps and bath products; a cosmetic use, not a medical treatment claim."},bn:{t:"কলয়েডাল ওটমিল (ত্বকের যত্ন)",b:"মিহি গুঁড়ো ওট সাবান ও স্নান-পণ্যে ব্যবহৃত হয়; এটি প্রসাধনী ব্যবহার, চিকিৎসার দাবি নয়।"}}
];
const QUIZ=[
 {q:{en:"About how much land grew oats in Bangladesh in 2020-21?",bn:"২০২০-২১ সালে বাংলাদেশে প্রায় কত জমিতে ওট ছিল?"},opts:[{en:"30 ha",bn:"৩০ হেক্টর"},{en:"3,033 ha",bn:"৩,০৩৩ হেক্টর"},{en:"4,813 ha",bn:"৪,৮১৩ হেক্টর"},{en:"362 ha",bn:"৩৬২ হেক্টর"}],a:0,why:{en:"30 ha (0.6% of minor cereals); 3,033 ha was foxtail millet and 362 ha barley.",bn:"৩০ হেক্টর (ক্ষুদ্র দানাশস্যের ০.৬%); ৩,০৩৩ হেক্টর ছিল কাউন, ৩৬২ হেক্টর যব।"}},
 {q:{en:"Which forage oat varieties had been studied in Bangladesh?",bn:"বাংলাদেশে কোন খাদ্য-ওট জাত নিয়ে গবেষণা হয়েছিল?"},opts:[{en:"Kent and Swan",bn:"Kent ও Swan"},{en:"BARI Oat-1 and 2",bn:"BARI Oat-1 ও 2"},{en:"BRRI dhan-1",bn:"BRRI ধান-১"},{en:"None at all",bn:"একটিও নয়"}],a:0,why:{en:"Oat-Kent and Oat Swan for ruminant forage; no local grain variety yet.",bn:"গবাদি খাদ্যের জন্য Oat-Kent ও Oat Swan; স্থানীয় দানা জাত এখনো নেই।"}},
 {q:{en:"Where were 100 US oat accessions trialled in 2019-20?",bn:"২০১৯-২০ সালে ১০০টি মার্কিন ওট লাইন কোথায় পরীক্ষা হয়?"},opts:[{en:"Dinajpur",bn:"দিনাজপুর"},{en:"Savar",bn:"সাভার"},{en:"Gazipur",bn:"গাজীপুর"},{en:"Mymensingh",bn:"ময়মনসিংহ"}],a:0,why:{en:"Dinajpur, Nov 2019-Apr 2020, NSU with University of Florida.",bn:"দিনাজপুর, নভেম্বর ২০১৯–এপ্রিল ২০২০, NSU ও ফ্লোরিডা বিশ্ববিদ্যালয়।"}},
 {q:{en:"Top oat producer in 2024 (FAOSTAT)?",bn:"২০২৪ সালে শীর্ষ ওট উৎপাদক (FAOSTAT)?"},opts:[{en:"Canada",bn:"কানাডা"},{en:"Russia",bn:"রাশিয়া"},{en:"Poland",bn:"পোল্যান্ড"},{en:"Australia",bn:"অস্ট্রেলিয়া"}],a:0,why:{en:"Canada 3.4 Mt (15%), Russia second at 3.0 Mt.",bn:"কানাডা ৩.৪ মিলিয়ন টন (১৫%), রাশিয়া দ্বিতীয় ৩.০ মিলিয়ন টন।"}},
 {q:{en:"Protein in 100 g dry oats (USDA)?",bn:"শুকনো ১০০ গ্রাম ওটে প্রোটিন (USDA)?"},opts:[{en:"13.2 g",bn:"১৩.২ গ্রাম"},{en:"2.5 g",bn:"২.৫ গ্রাম"},{en:"25 g",bn:"২৫ গ্রাম"},{en:"6.5 g",bn:"৬.৫ গ্রাম"}],a:0,why:{en:"13.2 g dry; 2.5 g is per 100 g cooked, 6.5 g is the fat.",bn:"শুকনোতে ১৩.২ গ্রাম; ২.৫ গ্রাম রান্না করা প্রতি ১০০ গ্রামে, ৬.৫ গ্রাম চর্বি।"}},
 {q:{en:"Daily beta-glucan amount behind the FDA/EU claim?",bn:"FDA/EU দাবির পেছনে দৈনিক বিটা-গ্লুকানের পরিমাণ?"},opts:[{en:"At least 3 g",bn:"অন্তত ৩ গ্রাম"},{en:"0.75 g total",bn:"মোট ০.৭৫ গ্রাম"},{en:"10 g",bn:"১০ গ্রাম"},{en:"1 g",bn:"১ গ্রাম"}],a:0,why:{en:"3 g/day; 0.75 g is the minimum per serving to carry the FDA claim.",bn:"দিনে ৩ গ্রাম; ০.৭৫ গ্রাম হলো প্রতি পরিবেশনে FDA দাবির ন্যূনতম।"}},
 {q:{en:"Green biomass per cut recorded in Savar (2023)?",bn:"সাভারে প্রতি কাটে সবুজ জৈবভর (২০২৩)?"},opts:[{en:"About 27 t/ha",bn:"প্রায় ২৭ টন/হেক্টর"},{en:"1.08 t/ha",bn:"১.০৮ টন/হেক্টর"},{en:"40 t/ha",bn:"৪০ টন/হেক্টর"},{en:"5 t/ha",bn:"৫ টন/হেক্টর"}],a:0,why:{en:"27.05 t/ha oat; 40.18 t/ha was Baksha grass, 1.08 t/ha the grain yield.",bn:"ওট ২৭.০৫ টন/হেক্টর; ৪০.১৮ ছিল বাকশা ঘাস, ১.০৮ দানার ফলন।"}},
 {q:{en:"Seed rate in the Mymensingh fodder trial?",bn:"ময়মনসিংহ খাদ্য পরীক্ষায় বীজের হার?"},opts:[{en:"30 kg/ha broadcast",bn:"ছিটিয়ে ৩০ কেজি/হেক্টর"},{en:"100 kg/ha",bn:"১০০ কেজি/হেক্টর"},{en:"5 kg/ha",bn:"৫ কেজি/হেক্টর"},{en:"200 kg/ha",bn:"২০০ কেজি/হেক্টর"}],a:0,why:{en:"30 kg/ha broadcast, harvested 67 days after sowing.",bn:"ছিটিয়ে ৩০ কেজি/হেক্টর, বপনের ৬৭ দিন পর কাটা।"}}
];
const DECIMAL_HA=0.00404686; /* 1 decimal = 40.4686 m2 */
function area(decimal){const d=Number(decimal);if(!isFinite(d)||d<=0||d>100000)return null;const ha=d*DECIMAL_HA;return{decimal:d,ha,bigha:d/33,acre:d/100};}
function plan(decimal){
 const a=area(decimal);if(!a)return null;
 return{...a,
  grainBd:a.ha*1.08, grainMinor:a.ha*2.0,
  seedFodderKg:a.ha*30,
  greenFodderT:a.ha*27.05};
}
function kitchen(grams){
 const g=Number(grams);if(!isFinite(g)||g<=0||g>5000)return null;const f=g/100;
 return{grams:g,kcal:379*f,protein:13.15*f,fat:6.52*f,carbs:67.7*f,fibre:10.1*f,beta:4*f,servings40:g/40,betaPctOf3:(4*f)/3*100,gramsFor3gBeta:75};
}
function sowingCheck(dateStr){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(dateStr||""))return null;
 const d=new Date(dateStr+"T00:00:00Z");if(isNaN(d))return null;
 const m=d.getUTCMonth()+1;
 const inWindow=(m===11||m===12);
 const fodderCut=new Date(d.getTime()+67*864e5);
 return{month:m,inWindow,fodderCut:fodderCut.toISOString().slice(0,10)};
}
function validateLog(e,today){
 const errs=[];
 if(!e||typeof e!=="object")return["entry"];
 if(!/^\d{4}-\d{2}-\d{2}$/.test(e.date||""))errs.push("date");
 else if(today&&e.date>today)errs.push("future");
 const kg=Number(e.kg);if(!isFinite(kg)||kg<=0||kg>1000000)errs.push("kg");
 if(!["grain","green","hay"].includes(e.kind))errs.push("kind");
 if(e.note!=null&&(typeof e.note!=="string"||e.note.length>200))errs.push("note");
 return errs;
}
function totals(log){const t={grain:0,green:0,hay:0,count:0};for(const e of log||[]){if(t[e.kind]!=null){t[e.kind]+=Number(e.kg)||0;t.count++;}}return t;}
function parseImport(text){
 let o;try{o=JSON.parse(text);}catch(_){return null;}
 if(!o||o.app!=="oat-bd"||!Array.isArray(o.log)||o.log.length>1000)return null;
 for(const e of o.log){if(validateLog(e,"9999-12-31").length)return null;}
 const best=(typeof o.best==="number"&&o.best>=0&&o.best<=QUIZ.length)?o.best:0;
 return{log:o.log,best};
}
const BN_DIGITS="০১২৩৪৫৬৭৮৯";
function digits(s,lang){s=String(s);return lang==="bn"?s.replace(/[0-9]/g,c=>BN_DIGITS[+c]):s;}
function fmt(n,lang,dp=2){const v=Number(n);const s=isFinite(v)?v.toLocaleString("en-US",{minimumFractionDigits:dp,maximumFractionDigits:dp}):"-";return digits(s,lang);}
if(typeof module!=="undefined")module.exports={FACTS,USES,QUIZ,area,plan,kitchen,sowingCheck,validateLog,totals,parseImport,digits,fmt};
