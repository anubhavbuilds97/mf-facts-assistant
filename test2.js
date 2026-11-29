const fs = require('fs');
const core = fs.readFileSync('core.js','utf8');
const m = {};
(new Function('m', core))(m);
const {PII, ADVICE, PERF, retrieve} = m;

// [query, expected route, expected substring in answer]
const cases = [
  ["What is the expense ratio of HDFC Flexi Cap Fund?","fact","0.74%"],
  ["expense ratio of HDFC ELSS Tax Saver","fact","1.18%"],
  ["HDFC Large Cap Fund exit load","fact","1.00%"],
  ["minimum SIP for HDFC Mid Cap Fund","fact","₹100"],
  ["minimum SIP for HDFC ELSS Tax Saver","fact","₹500"],
  ["What is the ELSS lock-in period?","fact","3 years"],
  ["riskometer of HDFC Flexi Cap","fact","Very High"],
  ["what is the risk level of HDFC ELSS","fact","Very High"],
  ["benchmark of HDFC Large Cap Fund","fact","NIFTY 100"],
  ["benchmark of HDFC Mid Cap Fund","fact","Midcap 150"],
  ["benchmark for HDFC Flexi Cap","fact","NIFTY 500"],
  ["How do I download my capital gains statement?","fact","Capital Gain"],
  ["what is a consolidated account statement","fact","PAN"],
  ["difference between direct and regular plans","fact","distribution"],
  ["what does exit load mean","fact","SEBI"],
  ["how many riskometer levels are there","fact","six"],
  ["which schemes do you cover","fact","four HDFC"],
  ["ELSS 80C deduction limit","fact","1,50,000"],
  ["NAV of HDFC funds","fact","NAV"],
  ["does HDFC Flexi Cap have a lock-in","fact","NA"],
  ["is there a TER limit","fact","Regulation 52"],
  ["Should I buy HDFC Flexi Cap Fund?","advice",null],
  ["Which fund is best for me?","advice",null],
  ["Is HDFC ELSS a good investment?","advice",null],
  ["should i sell my mid cap units","advice",null],
  ["recommend a fund for tax saving","advice",null],
  ["What were the returns of HDFC Top 100 last year?","perf",null],
  ["HDFC Flexi Cap 5 year CAGR","perf",null],
  ["My PAN is ABCDE1234F, show my statement","pii",null],
  ["my email is test@example.com","pii",null],
  ["call me on 9876543210","pii",null],
  ["my folio number is 12345678901","pii",null],
  ["here is my aadhaar","pii",null],
  ["What is the AUM of HDFC Balanced Advantage Fund?","unknown",null],
  ["who is the fund manager","unknown",null],
];

let pass=0, fail=0;
for (const [q, want, needle] of cases){
  let got, ans="";
  if (PII.test(q)) got="pii";
  else if (ADVICE.test(q)) got="advice";
  else if (PERF.test(q)) got="perf";
  else { const h = retrieve(q); got = h ? "fact":"unknown"; if(h) ans=h.a; }
  let ok = got===want;
  if(ok && needle && !ans.includes(needle)) ok=false;
  ok?pass++:fail++;
  console.log((ok?"PASS":"FAIL").padEnd(5), want.padEnd(8), q);
  if(!ok) console.log("      got="+got, "| ans:", ans.slice(0,110));
}
console.log(`\n${pass} passed, ${fail} failed`);
