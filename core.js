
const READ_ON = "29 Nov 2026";

const SRC = {
  elssD:   {u:"https://www.hdfcfund.com/explore/mutual-funds/hdfc-elss-tax-saver-fund/direct", t:"HDFC MF — ELSS Tax Saver Fund, Direct Plan"},
  elssR:   {u:"https://www.hdfcfund.com/explore/mutual-funds/hdfc-elss-tax-saver-fund/regular", t:"HDFC MF — ELSS Tax Saver Fund, Regular Plan"},
  flexiD:  {u:"https://www.hdfcfund.com/explore/mutual-funds/hdfc-flexi-cap-fund/direct", t:"HDFC MF — Flexi Cap Fund, Direct Plan"},
  largeD:  {u:"https://www.hdfcfund.com/explore/mutual-funds/hdfc-large-cap-fund/direct", t:"HDFC MF — Large Cap Fund, Direct Plan"},
  midD:    {u:"https://www.hdfcfund.com/explore/mutual-funds/hdfc-mid-cap-fund/direct", t:"HDFC MF — Mid Cap Fund, Direct Plan"},
  sebiFaq: {u:"https://www.sebi.gov.in/sebi_data/faqfiles/sep-2024/1727242783639.pdf", t:"SEBI — FAQs for Mutual Fund Investors (as on 31 Aug 2024)"},
  amfiCat: {u:"https://www.amfiindia.com/investor/knowledge-center-info?zoneName=CategorizationOfMutualFundSchemes", t:"AMFI — Categorization of Mutual Fund Schemes"},
  amfiTer: {u:"https://www.amfiindia.com/investor/knowledge-center-info?zoneName=expenseRatio", t:"AMFI — Expense Ratio"},
  amfiCas: {u:"https://portal.amfiindia.com/spages/FAQ%20on%20CAS.pdf", t:"AMFI — FAQs on Consolidated Account Statement"},
  hdfcDvR: {u:"https://www.hdfcfund.com/learn/blog/direct-plans-vs-regular-plans-whats-difference", t:"HDFC MF — Direct Plans vs Regular Plans"},
  camsCg:  {u:"https://www.camsonline.com/Investors/Statements/Capital-Gain&Capital-Loss-statement", t:"CAMS — Capital Gain & Loss Statement"},
  camsCas: {u:"https://www.camsonline.com/Investors/Statements/Active-Statement", t:"CAMS — Consolidated Account Statement"},
  kfinCas: {u:"https://mfs.kfintech.com/investor/General/ConsolidatedAccountStatement", t:"KFintech — Consolidated Account Statement"},
  hdfcNav: {u:"https://www.hdfcfund.com/nav-and-idcw", t:"HDFC MF — NAV and IDCW"},
  hdfcEq:  {u:"https://www.hdfcfund.com/explore/mutual-funds/equity", t:"HDFC MF — Equity Schemes"},
  largeSid:{u:"https://files.hdfcfund.com/s3fs-public/SID/2025-05/SID%20-%20HDFC%20Large%20Cap%20Fund%20dated%20May%2030,%202025.pdf", t:"HDFC MF — Large Cap Fund SID (30 May 2025)"},
  sebiEdu: {u:"https://www.hdfcfund.com/statutory-disclosure/sebi-investor-education-booklet", t:"SEBI Investor Education Booklet (hosted by HDFC MF)"}
};

// Each fact: keys = scheme tokens, topic tokens, answer (<=3 sentences), source
const FACTS = [
  // ---- Expense ratio ----
  {s:["elss","taxsaver","tax saver","80c"], t:["expense","ter","ratio","charge","fee","cost"],
   a:"HDFC ELSS Tax Saver Fund shows a total expense ratio of 1.18% on the Direct Plan and 1.75% on the Regular Plan. Both figures include additional expenses and GST on management fees, if any.", src:["elssD","elssR"]},
  {s:["flexi","flexicap","flexi cap"], t:["expense","ter","ratio","charge","fee","cost"],
   a:"HDFC Flexi Cap Fund shows a total expense ratio of 0.74% on the Direct Plan. The figure includes additional expenses and GST on management fees, if any.", src:["flexiD"]},
  {s:["large","top 100","top100","largecap","bluechip"], t:["expense","ter","ratio","charge","fee","cost"],
   a:"HDFC Large Cap Fund (formerly HDFC Top 100 Fund) shows a total expense ratio of 0.99% on the Direct Plan. The figure includes additional expenses and GST on management fees, if any.", src:["largeD"]},
  {s:["mid","midcap","mid cap"], t:["expense","ter","ratio","charge","fee","cost"],
   a:"HDFC Mid Cap Fund shows a total expense ratio of 0.74% on the Direct Plan. The figure includes additional expenses and GST on management fees, if any.", src:["midD"]},
  {s:[], t:["expense","ter","ratio"], g:["limit","cap","maximum","regulation","slab","rule"],
   a:"AMFI states that TER limits were revised effective 1 April 2020 and that the limits are set under Regulation 52 of the SEBI (Mutual Funds) Regulations. A scheme may charge up to 30 basis points more if inflows from beyond the top 30 cities meet the stated thresholds.", src:["amfiTer"]},
  {s:[], t:["direct","regular"], g:["difference","vs","versus","between","compare"],
   a:"HDFC MF states that Direct Plans carry a lower expense ratio because no distribution costs are involved, while Regular Plans include distributor commission. On the ELSS Tax Saver Fund this shows as 1.18% Direct against 1.75% Regular.", src:["hdfcDvR","elssR"]},

  // ---- Exit load ----
  {s:["elss","taxsaver","tax saver"], t:["exit","load","redeem","redemption","switch"],
   a:"HDFC ELSS Tax Saver Fund carries an exit load of NIL. Units are instead subject to the statutory three-year lock-in.", src:["elssD"]},
  {s:["flexi","flexicap","flexi cap"], t:["exit","load","redeem","redemption","switch"],
   a:"HDFC Flexi Cap Fund charges an exit load of 1.00% if units are redeemed or switched out within 1 year from the date of allotment. No exit load applies after 1 year.", src:["flexiD"]},
  {s:["large","top 100","top100","largecap"], t:["exit","load","redeem","redemption","switch"],
   a:"HDFC Large Cap Fund charges an exit load of 1.00% if units are redeemed or switched out within 1 year from the date of allotment. No exit load applies after 1 year.", src:["largeD"]},
  {s:["mid","midcap","mid cap"], t:["exit","load","redeem","redemption","switch"],
   a:"HDFC Mid Cap Fund charges an exit load of 1.00% if units are redeemed or switched out within 1 year from the date of allotment. No exit load applies after 1 year.", src:["midD"]},
  {s:[], t:["exit","load"], g:["what","mean","meaning","define","how"],
   a:"SEBI describes exit load as a charge for redeeming units early, calculated as a percentage of NAV. A fund cannot raise the exit load beyond the level stated in its offer document, and any change applies only to prospective investments.", src:["sebiFaq"]},

  // ---- Minimum SIP / investment ----
  {s:["elss","taxsaver","tax saver"], t:["sip","minimum","min","invest","amount","start"],
   a:"HDFC ELSS Tax Saver Fund lists a minimum SIP of ₹500, and ₹500 for both the initial application and additional purchases.", src:["elssD"]},
  {s:["flexi","flexicap","flexi cap"], t:["sip","minimum","min","invest","amount","start"],
   a:"HDFC Flexi Cap Fund lists a minimum SIP of ₹100.", src:["flexiD"]},
  {s:["large","top 100","top100","largecap"], t:["sip","minimum","min","invest","amount","start"],
   a:"HDFC Large Cap Fund lists a minimum SIP of ₹100.", src:["largeD"]},
  {s:["mid","midcap","mid cap"], t:["sip","minimum","min","invest","amount","start"],
   a:"HDFC Mid Cap Fund lists a minimum SIP of ₹100.", src:["midD"]},

  // ---- Lock-in ----
  {s:["elss","taxsaver","tax saver","80c"], t:["lock","lockin","lock-in","blocked","withdraw"],
   a:"ELSS has a lock-in period of 3 years, which AMFI notes is the shortest among tax-saving options under Section 80C. HDFC ELSS Tax Saver Fund lists this same three-year lock-in on its scheme page.", src:["amfiCat","elssD"]},
  {s:["flexi","large","mid","top 100","midcap","largecap","flexicap"], t:["lock","lockin","lock-in"],
   a:"HDFC Flexi Cap, Large Cap and Mid Cap Fund scheme pages all list the lock-in period as NA, meaning no lock-in applies. An exit load may still apply on redemption within 1 year.", src:["flexiD","largeD"]},
  {s:["elss","taxsaver","tax saver","80c"], t:["80c","deduction","tax","section","save"],
   a:"AMFI states that ELSS invests at least 80% in stocks under the Equity Linked Saving Scheme, 2005, and is currently eligible for deduction under Section 80C up to ₹1,50,000. SEBI notes this deduction sits under the old tax regime.", src:["amfiCat","sebiFaq"]},

  // ---- Riskometer ----
  {s:["elss","flexi","large","mid","top 100","midcap","largecap","flexicap","taxsaver","tax saver"], t:["risk","riskometer","risky","volatility"],
   a:"All four schemes in this corpus — HDFC ELSS Tax Saver, Flexi Cap, Large Cap and Mid Cap — show a riskometer reading of Very High on their scheme pages.", src:["elssD","flexiD"]},
  {s:[], t:["risk","riskometer"], g:["level","levels","what","mean","scale","how many"],
   a:"SEBI's investor FAQ lists six riskometer levels: Low, Low to Moderate, Moderate, Moderately High, High and Very High. The meter is shown on each scheme to indicate its risk level.", src:["sebiFaq"]},

  // ---- Benchmark ----
  {s:["elss","taxsaver","tax saver"], t:["benchmark","index","tracks","compared"],
   a:"HDFC ELSS Tax Saver Fund is benchmarked against the NIFTY 500 Total Returns Index.", src:["elssD"]},
  {s:["flexi","flexicap","flexi cap"], t:["benchmark","index","tracks","compared"],
   a:"HDFC Flexi Cap Fund is benchmarked against the NIFTY 500 Total Returns Index.", src:["flexiD"]},
  {s:["large","top 100","top100","largecap"], t:["benchmark","index","tracks","compared"],
   a:"HDFC Large Cap Fund is benchmarked against the NIFTY 100 (Total Return Index).", src:["largeD"]},
  {s:["mid","midcap","mid cap"], t:["benchmark","index","tracks","compared"],
   a:"HDFC Mid Cap Fund is benchmarked against the NIFTY Midcap 150 Index (Total Returns Index).", src:["midD"]},

  // ---- Statements ----
  {s:[], t:["capital gain","capital gains","gains statement","cg statement","tax statement"],
   a:"CAMS provides a Capital Gain and Loss Statement for mutual fund investments through its investor services page. KFintech serves the schemes it registers separately, so you may need both if your folios span registrars.", src:["camsCg","kfinCas"]},
  {s:[], t:["cas","consolidated","account statement","statement","portfolio statement"],
   a:"A Consolidated Account Statement combines transactions across all your mutual fund folios, identified by PAN. SEBI requires a CAS for each calendar month on or before the fifteenth day of the following month, and a half-yearly statement for folios with no transactions.", src:["sebiFaq","amfiCas"]},
  {s:[], t:["download","get","obtain","where"], g:["statement","cas","account"],
   a:"Consolidated Account Statements are available from the registrars: CAMS and KFintech both offer investor statement services on their websites. The AMFI FAQ notes CAS was originally despatched by post, so check the registrar's current online option.", src:["camsCas","kfinCas"]},

  // ---- NAV ----
  {s:[], t:["nav","net asset value","price","unit price"],
   a:"HDFC MF publishes daily NAV and IDCW figures for all its schemes on its NAV page. SEBI notes that the daily NAV is disclosed after expenses have been deducted.", src:["hdfcNav","sebiFaq"]},

  // ---- Scheme list / category ----
  {s:[], t:["which schemes","what schemes","list","covered","scope","funds"],
   a:"This assistant covers four HDFC schemes: ELSS Tax Saver Fund, Flexi Cap Fund, Large Cap Fund (formerly Top 100) and Mid Cap Fund. The full HDFC equity range is listed on the AMC's site.", src:["hdfcEq"]},
  {s:[], t:["category","categories","categorisation","categorization","type of fund"],
   a:"AMFI explains SEBI's scheme categorisation, including that large, mid and small cap stocks are formally defined. ELSS is categorised separately with its 80% minimum equity allocation.", src:["amfiCat"]}
];

const ADVICE = /\b(should i|shall i|should we|is it good|is it worth|worth (it|buying|investing)|recommend|suggest|advice|advise|best fund|which fund|better fund|buy or|sell or|invest in|good investment|safe to|will i (make|get|earn)|how much will|profitable|beat|outperform|portfolio|allocate|allocation|switch to|exit now|hold or)\b/i;
const PERF = /\b(return|returns|cagr|xirr|performance|how much (did|has|will)|gained|growth rate|past year|last year|1 year|3 year|5 year|annualis|annualiz|compare performance)\b/i;
const PII = /(\b[A-Z]{5}\d{4}[A-Z]\b)|(\b\d{4}\s?\d{4}\s?\d{4}\b)|(\b\d{9,18}\b)|([\w.\-]+@[\w\-]+\.\w{2,})|(\b(?:\+?91[\-\s]?)?[6-9]\d{9}\b)|\b(otp|aadhaar|aadhar|my pan|pan is|pan no|pan number|account number|a\/c no|folio number|folio no)\b/i;

const log = null;
const form = null;
const qIn = null;
const welcome = null;

// Pad to " a b c " so phrase lookups land on whole-word boundaries.
// Without this, "ter" matches inside "riskometer" and returns the wrong fact.
function norm(s){
  const core = (s||"").toLowerCase()
    .replace(/[^a-z0-9₹\s-]/g," ")
    .replace(/-/g," ")
    .replace(/\s+/g," ")
    .trim();
  return " " + core + " ";
}
function has(nPadded, phrase){
  return nPadded.includes(" " + phrase.replace(/-/g," ") + " ");
}

function score(fact, q){
  const n = norm(q);
  let topic = 0, scheme = 0, guard = 0;
  for(const t of fact.t){ if(has(n,t)) topic++; }
  if(!topic) return -1;
  if(fact.s.length){
    for(const s of fact.s){ if(has(n,s)) scheme++; }
    if(!scheme) return -1;              // scheme-specific fact needs its scheme named
  }
  if(fact.g){
    for(const g of fact.g){ if(has(n,g)) guard++; }
    if(!guard) return -1;
  }
  return topic*2 + scheme*3 + guard + (fact.s.length ? 1 : 0);
}

function retrieve(q){
  let best = null, bestScore = 0;
  for(const f of FACTS){
    const sc = score(f, q);
    if(sc > bestScore){ bestScore = sc; best = f; }
  }
  return best;
}

function citeHtml(keys){
  const k = keys[0];
  const s = SRC[k];
  return '<div class="cite">Source: <a href="'+s.u+'" target="_blank" rel="noopener noreferrer">'+s.t+'</a></div>';
}

function answer(q){
  if(PII.test(q)){
    return {cls:"block", flag:"Not accepted",
      html:"<p>I can't accept PAN, Aadhaar, account or folio numbers, OTPs, phone numbers or email addresses, and nothing you type here is stored. Please ask the question without those details.</p>"
        + '<div class="cite">Reference: <a href="'+SRC.sebiEdu.u+'" target="_blank" rel="noopener noreferrer">'+SRC.sebiEdu.t+'</a></div>'};
  }
  if(ADVICE.test(q)){
    return {cls:"refuse", flag:"Facts only",
      html:"<p>I can't tell you what to buy, sell or hold, or judge whether a scheme suits you. I can give you the published facts — expense ratio, exit load, minimum SIP, lock-in, riskometer or benchmark — and you can take the decision from there.</p>"
        + '<div class="cite">Investor education: <a href="'+SRC.sebiEdu.u+'" target="_blank" rel="noopener noreferrer">'+SRC.sebiEdu.t+'</a></div>'};
  }
  if(PERF.test(q)){
    return {cls:"refuse", flag:"No performance claims",
      html:"<p>I don't calculate or compare returns. Published performance figures sit in the scheme's own factsheet and NAV disclosures on the AMC site.</p>"
        + '<div class="cite">Source: <a href="'+SRC.hdfcNav.u+'" target="_blank" rel="noopener noreferrer">'+SRC.hdfcNav.t+'</a></div>'};
  }
  const hit = retrieve(q);
  if(!hit){
    return {cls:"", flag:null,
      html:"<p>I don't have that in my sources. I cover expense ratio, exit load, minimum SIP, ELSS lock-in, riskometer, benchmark and statement downloads for four HDFC schemes: ELSS Tax Saver, Flexi Cap, Large Cap and Mid Cap.</p>"
        + '<div class="cite">Scheme list: <a href="'+SRC.hdfcEq.u+'" target="_blank" rel="noopener noreferrer">'+SRC.hdfcEq.t+'</a></div>'};
  }
  return {cls:"", flag:null, html:"<p>"+hit.a+"</p>"+citeHtml(hit.src), stamp:true};
}

function ask(text){
  const q = (text||"").trim();
  if(!q) return;
  if(welcome) welcome.remove();

  const turn = document.createElement('div');
  turn.className = 'turn';

  const qEl = document.createElement('div');
  qEl.className = 'q';
  qEl.textContent = q;
  turn.appendChild(qEl);

  const r = answer(q);
  const aEl = document.createElement('div');
  aEl.className = 'a ' + r.cls;
  aEl.innerHTML = (r.flag ? '<span class="flag '+r.cls+'">'+r.flag+'</span><br>' : '')
    + r.html
    + (r.stamp ? '<div class="stamp">Last updated from sources: '+READ_ON+'</div>' : '');
  turn.appendChild(aEl);

  log.appendChild(turn);
  log.scrollTop = log.scrollHeight;
  qIn.value = '';
}


m.PII=PII; m.ADVICE=ADVICE; m.PERF=PERF; m.retrieve=retrieve; m.answer=answer;
