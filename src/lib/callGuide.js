// Clinical logic for the Call Guide.
// Grading adapted from NCI CTCAE v5.0 and the Ontario Health (CCO) diarrhea guide.
// Illustrative only — oral Velorix and VERIFY are fictional.

export const QUESTIONS = {
  sym: { q: 'What is the patient calling about?', options: [
    ['diar', 'Diarrhea'],
    ['hfsr', 'Hand or foot skin changes', 'redness, peeling, blisters, pain'],
    ['other', 'Something else'],
  ] },
  stools: { q: 'How many more bowel movements than usual in the last 24 hours?', options: [
    ['s1', '1 to 3 more'], ['s2', '4 to 6 more'], ['s3', '7 or more'],
  ] },
  flags: { q: 'Any of these warning signs?', multi: true, options: [
    ['fever', 'Fever of 38°C or higher'],
    ['dizzy', "Dizzy, or can't keep fluids down"],
    ['urine', 'Peeing much less than usual'],
    ['blood', 'Blood in stool, or black stool'],
    ['pain', 'Severe belly pain'],
    ['none', 'No warning signs'],
  ] },
  skin: { q: 'What do their hands or feet look like?', options: [
    ['k1', 'Red, tingling or numb, but not painful'],
    ['k2', 'Painful, with redness, peeling or blisters'],
    ['k3', 'Very painful, with open sores or deep blisters'],
  ] },
  infect: { q: 'Any signs of infection?', multi: true, options: [
    ['fever', 'Fever of 38°C or higher'],
    ['spread', 'Redness or warmth spreading'],
    ['pus', 'Pus or fluid draining'],
    ['none', 'No signs of infection'],
  ] },
  func: { q: 'Is it stopping them from doing normal things?', options: [
    ['f1', 'No, managing fine'],
    ['f2', 'Yes, some things', 'e.g. stayed home from work, hard to walk far'],
    ['f3', "Yes, can't take care of themselves", 'needs help washing, eating or walking'],
  ] },
  meds: { q: 'Are they taking any of these?', multi: true, options: [
    ['thinner', 'A blood thinner', 'e.g. warfarin, apixaban'],
    ['acid', 'An acid reducer', 'e.g. pantoprazole, famotidine, antacids'],
    ['none', 'Neither'],
  ] },
  dose: { q: "Did they take today's oral Velorix doses?", options: [
    ['d1', 'Yes, both'], ['d2', 'Missed one'], ['d3', 'Not sure'],
  ] },
  conc: { q: 'Did they mention any other worries?', multi: true, options: [
    ['cost', 'Paying for the drug after the study'],
    ['rural', 'Living far from the cancer centre'],
    ['who', 'Not knowing who to call'],
    ['none', 'No other worries'],
  ] },
};

export const PATHS = {
  diar: ['sym', 'stools', 'flags', 'func', 'meds', 'dose', 'conc', 'result'],
  hfsr: ['sym', 'skin', 'infect', 'func', 'meds', 'dose', 'conc', 'result'],
  other: ['sym', 'other'],
};

export const SYMPTOM = { diar: 'diarrhea', hfsr: 'hand-foot skin reaction' };

const RED_FLAGS = ['fever', 'dizzy', 'blood', 'pain', 'urine'];

export const TEAMS = [
  { k: 'safety', n: 'Drug Safety', d: 'Records the side effect formally' },
  { k: 'clin', n: 'Clinical Development', d: 'Builds it into Phase III safety data' },
  { k: 'reg', n: 'Regulatory Affairs', d: 'Shapes the product monograph warnings' },
  { k: 'access', n: 'Market Access', d: 'Flags coverage and access gaps' },
  { k: 'medaff', n: 'Medical Affairs', d: 'Updates training and these resources' },
];
export const teamName = (k) => TEAMS.find((t) => t.k === k)?.n ?? k;

export const stepsFor = (a) => PATHS[a.sym] || PATHS.diar;

export function grade(a) {
  let g;
  if (a.sym === 'hfsr') g = a.skin === 'k3' ? 3 : a.skin === 'k2' ? 2 : 1;
  else g = a.stools === 's3' ? 3 : a.stools === 's2' ? 2 : 1;
  if (a.func === 'f2') g = Math.max(g, 2);
  if (a.func === 'f3') g = 3;
  return g;
}

export function outcome(a) {
  const g = grade(a);
  if (a.sym === 'hfsr') {
    const inf = (a.infect || []).filter((x) => x !== 'none');
    if (inf.includes('fever') || inf.length >= 2) return 'er';
    return g >= 2 || inf.length ? 'today' : 'home';
  }
  if (g >= 3 || (a.flags || []).some((x) => RED_FLAGS.includes(x))) return 'er';
  return g === 2 ? 'today' : 'home';
}

export const OUTCOMES = {
  diar: {
    home: ['Manage at home', 'Drink plenty of fluids and take the anti-diarrheal the team prescribed. Tell the study team next business day. Call back if it gets worse.'],
    today: ['Call the study team today', "Contact the oncology or study team's on-call line now. They'll decide whether to hold the dose."],
    er: ['Go to emergency now', "Send the patient to emergency (call 911 if they can't travel safely), then let the study team know."],
  },
  hfsr: {
    home: ['Manage at home', 'Moisturize often, wear soft socks and roomy shoes, avoid hot water and friction. Tell the study team next business day.'],
    today: ['Call the study team today', "Contact the oncology or study team's on-call line now. They'll decide whether to hold or lower the dose."],
    er: ['Seek urgent care now', 'Possible skin infection. Send to emergency or urgent care, then let the study team know.'],
  },
};

export function tips(a) {
  const m = a.meds || [], c = a.conc || [], out = [];
  if (m.includes('thinner')) out.push(a.sym === 'diar'
    ? 'Blood thinner: ask about bleeding. If on warfarin, check INR sooner.'
    : 'Blood thinner: watch for bleeding from blisters or cracked skin.');
  if (m.includes('acid')) out.push("Acid reducer: note which one and when it's taken.");
  if (a.dose === 'd2') out.push("Missed dose: don't double up. Take the next dose at the usual time.");
  if (a.dose === 'd3') out.push('Unsure about doses: check the patient diary together.');
  if (c.includes('rural')) out.push('Confirm the nearest emergency department or urgent care.');
  return out;
}

// What each EPIC team does with THIS call
export function actions(a, reportAE) {
  const r = {}, m = a.meds || [], c = a.conc || [], o = outcome(a), g = grade(a), s = SYMPTOM[a.sym];
  if (reportAE) r.safety = `Logs grade ${g} ${s} as an adverse event`;
  const interaction = m.includes('thinner') || m.includes('acid');
  if (o !== 'home' || interaction) {
    const parts = [];
    if (o !== 'home') parts.push(a.sym === 'hfsr'
      ? 'Adds hand-foot reactions needing a call to Phase III safety data'
      : 'Adds time from symptom to report to Phase III safety data');
    if (interaction) parts.push((parts.length ? 'and ' : '') + 'flags the interaction for a drug-interaction study');
    r.clin = parts.join(', ');
  }
  if (interaction) r.reg = `Reviews ${m.includes('thinner') ? 'blood thinner' : 'acid reducer'} wording for the product monograph`;
  if (c.includes('cost') || c.includes('rural')) r.access = c.includes('cost') ? 'Flags a coverage worry for after the study ends' : 'Flags a rural access gap';
  if (c.includes('who') || a.dose === 'd3') r.medaff = c.includes('who') ? 'Adds "who to call" to pharmacist training' : 'Updates missed-dose education';
  return r;
}
