import React, { useState } from 'react';
import Phone from './Phone.jsx';
import Cross from './Cross.jsx';
import { TEAMS } from '../lib/callGuide.js';

export function Home() {
  const items = [
    ['#guide', 'A patient is calling about side effects', 'Diarrhea, hand-foot skin changes or other symptoms: get clear next steps'],
    ['#resources', 'Look up a resource', 'Side effect plans, drug interactions, missed doses, patient handout'],
    ['#contact', 'Contact EPIC', 'Ask a question or report a side effect'],
  ];
  return (
    <section className="view on">
      <h1>Supporting VERIFY extension participants</h1>
      <p className="lead">For investigators, study nurses and pharmacists caring for participants taking oral Velorix in the VERIFY open-label extension.</p>
      <h3 style={{ marginTop: 38 }}>What do you need?</h3>
      <div className="bigs">
        {items.map(([href, title, sub], i) => (
          <a key={href} className="big" href={href}>
            <span className="num">{i + 1}</span>
            <span><b>{title}</b><span>{sub}</span></span>
            <span className="arr" aria-hidden="true">→</span>
          </a>
        ))}
      </div>
      <div className="why"><span className="stat">2</span>
        <p style={{ margin: 0 }}>VERIFY trial participants were hospitalized for dehydration after their symptoms were recognized too late. This portal helps you catch them early.</p>
      </div>
    </section>
  );
}

export function CallGuide(props) {
  return (
    <section className="view on">
      <div className="guide">
        <div>
          <h2>Call Guide</h2>
          <p className="lead">Use this when a patient on oral Velorix calls about a side effect, such as diarrhea or hand-foot skin changes, especially after clinic hours.</p>
          <div className="how">
            <div><span className="num">1</span>Pick the side effect, then answer a few quick questions</div>
            <div><span className="num">2</span>Get one clear next step: home care, call the team today, or emergency</div>
            <div><span className="num">3</span>Send a report to EPIC in one tap</div>
          </div>
          <p className="note" style={{ fontSize: 14, marginTop: 22 }}>
            Supports your judgment. Decisions about holding or changing a dose stay with the oncology or study team. Grading based on NCI CTCAE v5.0, the Ontario Health (CCO) diarrhea guide and published hand-foot skin reaction guidance.
          </p>
        </div>
        <Phone {...props} />
      </div>
    </section>
  );
}

const RESOURCES = [
  { t: 'Diarrhea: what to do', items: [
    <><b>Fewer than 4 extra stools a day:</b> fluids and anti-diarrheal as the team directed. Tell the team next business day.</>,
    <><b>4–6 extra, or stopping usual activities:</b> call the oncology or study team today.</>,
    <><b>7 or more, or any warning sign:</b> <span className="em">Emergency</span></>,
  ], note: "Warning signs: fever 38°C or higher, dizziness, can't keep fluids down, much less urine, blood or black stool, severe belly pain." },
  { t: 'Drug interactions', items: [
    <><b>Blood thinners:</b> diarrhea can change INR on warfarin, so check sooner. Blood in stool means emergency.</>,
    <><b>Acid reducers:</b> may affect absorption. Note which one and when it's taken. Velorix-specific data is still being studied.</>,
    'Review all prescriptions, over-the-counter and natural products at every refill.',
  ] },
  { t: 'Missed doses', items: [
    'Never take two doses to catch up.',
    'Take the next dose at the usual time unless the study team says otherwise.',
    'Write it in the patient diary and tell the team.',
  ] },
  { t: 'Hand-foot skin reaction', items: [
    'Before starting: check hands and feet, remove calluses.',
    'During treatment: moisturize often, avoid friction and tight shoes.',
    'Painful redness or blisters: contact the study team.',
  ] },
  { t: 'Patient handout: who do I call?', items: [
    <><b>Go to emergency or call 911:</b> any warning sign.</>,
    <><b>Call the study team today:</b> 4 or more extra stools, or can't do usual activities.</>,
    <><b>Tell your pharmacist:</b> mild symptoms, missed doses, new medicines.</>,
  ], link: true },
  { t: 'Learning modules', items: [
    'What changes when cancer therapy moves from IV to oral',
    'Grading and managing side effects',
    'Supporting rural and uninsured patients',
  ] },
];

export function Resources() {
  return (
    <section className="view on">
      <h2>Resources</h2>
      <p className="lead">Quick references for counselling patients on oral Velorix.</p>
      <div className="res">
        {RESOURCES.map((r) => (
          <div className="card" key={r.t}>
            <h3>{r.t}</h3>
            <ul>{r.items.map((it, i) => <li key={i}>{it}</li>)}</ul>
            {r.note && <p className="note">{r.note}</p>}
            {r.link && <p style={{ margin: '12px 0 0' }}><a className="btn" href="#handout">Open printable handout</a></p>}
          </div>
        ))}
      </div>
    </section>
  );
}

const CONTACT = {
  medinfo: { label: 'Ask a question', sub: 'Answered by Medical Information within 1 business day', topics: ['Drug interactions', 'Dosing', 'Managing side effects', 'Something else'], x: 'Your question', ph: 'e.g. Any timing guidance for a patient also taking pantoprazole?', btn: 'Send question', src: 'Question' },
  ae: { label: 'Report a side effect', sub: 'Sent to EPIC Drug Safety', topics: ['Diarrhea', 'Dehydration', 'Hand-foot skin reaction', 'Bleeding', 'Something else'], x: 'What happened?', ph: 'When it started, how severe, what was done.', btn: 'Send report', src: 'Side effect report' },
  insight: { label: 'Share feedback', sub: "Tell us what you're seeing in practice", topics: ['Training need', 'Safety observation', 'Access or cost barrier', 'Something else'], x: 'What are you seeing?', ph: "e.g. Patients in rural areas can't reach the cancer centre on weekends.", btn: 'Send feedback', src: 'Feedback' },
};

export function Contact({ onSubmit }) {
  const [kind, setKind] = useState('medinfo');
  const [topic, setTopic] = useState(CONTACT.medinfo.topics[0]);
  const [text, setText] = useState('');
  const [sent, setSent] = useState('');
  const c = CONTACT[kind];

  const choose = (k) => { setKind(k); setTopic(CONTACT[k].topics[0]); setSent(''); };
  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    let routes = kind === 'medinfo' ? ['medaff'] : kind === 'ae' ? ['safety', 'clin']
      : [topic === 'Safety observation' ? 'clin' : topic === 'Access or cost barrier' ? 'access' : 'medaff'];
    if (kind === 'medinfo' && topic === 'Drug interactions') routes = [...routes, 'reg'];
    onSubmit({ src: `${c.src}: ${topic}`, text: text.trim().slice(0, 200), routes });
    setText('');
    setSent("Thanks, it's been sent. " + (kind === 'medinfo' ? "We'll reply within 1 business day." : ''));
  };

  return (
    <section className="view on">
      <h2>Contact EPIC</h2>
      <p className="lead">What would you like to do?</p>
      <div className="picks" role="group" aria-label="Contact type">
        {Object.entries(CONTACT).map(([k, v]) => (
          <button key={k} className="pick" aria-pressed={kind === k} onClick={() => choose(k)}><b>{v.label}</b><span>{v.sub}</span></button>
        ))}
      </div>
      <form onSubmit={submit}>
        <label htmlFor="c-topic">Topic</label>
        <select id="c-topic" value={topic} onChange={(e) => setTopic(e.target.value)}>{c.topics.map((t) => <option key={t}>{t}</option>)}</select>
        <label htmlFor="c-text">{c.x}</label>
        <textarea id="c-text" required placeholder={c.ph} value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn" type="submit">{c.btn}</button>
        <p className="sent" aria-live="polite">{sent}</p>
        <p className="note">Please don't include patient names.{kind === 'ae' && ' After approval, side effects are also reportable through Health Canada MedEffect.'}</p>
      </form>
    </section>
  );
}

export function Handout() {
  return (
    <section className="view on">
      <div className="ho-bar">
        <a className="btn ghost" href="#resources">← Back to Resources</a>
        <button className="btn" onClick={() => window.print()}>Print handout</button>
      </div>
      <article className="ho">
        <div className="ho-top"><Cross size={44} white /><div><h1>Taking oral Velorix at home</h1><p>Side effects: what to do and who to call</p></div></div>
        <div className="ho-in">
          <div className="lvl r"><span className="ic">!</span><h2>Go to emergency or call 911 now if you have</h2><ul>
            <li>A fever of 38°C (100.4°F) or higher</li><li>Diarrhea 7 or more extra times in a day</li>
            <li>Dizziness, or you can't keep fluids down</li><li>Blood in your stool, or black stool</li>
            <li>Severe belly pain</li><li>Skin on hands or feet that is hot, red and spreading, or draining pus</li></ul></div>
          <div className="lvl b"><span className="ic">☎</span><h2>Call your study team today if you have</h2><ul>
            <li>Diarrhea 4 to 6 extra times in a day</li><li>Painful redness, peeling or blisters on your hands or feet</li>
            <li>A side effect that stops you from doing your usual activities</li></ul></div>
          <div className="lvl g"><span className="ic">✎</span><h2>Tell your pharmacist or study team soon if you</h2><ul>
            <li>Have mild diarrhea (1 to 3 extra times a day)</li><li>Have red or tingling hands or feet that don't hurt</li>
            <li>Missed a dose, or want to start a new medicine</li></ul></div>
          <div className="ho-cols">
            <div className="ho-box"><h3>If you have diarrhea</h3><ul>
              <li>Drink lots of fluids: water, broth, rehydration drinks. Take small sips often.</li>
              <li>Eat small, plain meals. Avoid greasy or spicy food, alcohol and coffee.</li>
              <li>Take your anti-diarrhea medicine exactly as your team told you.</li></ul></div>
            <div className="ho-box"><h3>Caring for your hands and feet</h3><ul>
              <li>Use a thick moisturizer at least twice a day.</li><li>Wear cotton socks, gloves and roomy, soft shoes.</li>
              <li>Avoid hot water, rubbing, and standing or walking for a long time.</li></ul></div>
            <div className="ho-box"><h3>If you miss a dose</h3><ul>
              <li>Do not take two doses to catch up.</li>
              <li>Take your next dose at the usual time, unless your study team tells you something different.</li></ul></div>
            <div className="ho-box"><h3>Other medicines</h3><ul>
              <li>Ask your pharmacist before starting any new medicine, vitamin or herbal product.</li>
              <li>Tell us if you take a blood thinner, or medicine for heartburn or stomach acid.</li></ul></div>
          </div>
          <div className="ho-box"><h3>My contacts</h3><div className="blank">
            <b>Study team on-call line</b><span /><b>My pharmacy</b><span /><b>My cancer centre</b><span /><b>Nearest emergency department</b><span /></div></div>
        </div>
        <p className="ho-foot">Oral Velorix is investigational and not approved by Health Canada. Approved by the research ethics board for VERIFY participants. This handout does not replace advice from your health care team. Adapted from Ontario Health (CCO) symptom guides and NCI CTCAE v5.0. UW EPIC case competition prototype; oral Velorix is fictional.</p>
      </article>
    </section>
  );
}

const OUT_LABEL = { home: 'Home care', today: 'Team today', er: 'Emergency' };

export function Presenter({ call, setCall, subs, add, clear }) {
  const last = subs[subs.length - 1];
  const acts = last ? (last.acts || Object.fromEntries((last.routes || []).map((k) => [k, 'Received: ' + last.src]))) : {};
  const calls = subs.filter((s) => s.out);
  const escalated = calls.filter((s) => s.out !== 'home').length;
  return (
    <section className="view on">
      <h2>KC's Saturday, 7:40 PM</h2>
      <p className="lead">KC, one month into oral Velorix in the VERIFY extension, calls his study site's after-hours line about diarrhea. He also takes a blood thinner and an acid reducer. The on-call pharmacist answers.</p>
      <div className="duo">
        <div>
          <div className="lbl"><span className="num">1</span><h3>What the on-call pharmacist sees</h3></div>
          <Phone call={call} setCall={setCall} onSubmit={add} />
        </div>
        <div>
          <div className="lbl"><span className="num">2</span><h3>Where it goes inside EPIC</h3></div>
          {last && <p className="note" style={{ margin: '0 0 10px' }}>Latest: <b>{last.src}</b></p>}
          <div className="teams">
            {TEAMS.map((t) => {
              const on = acts[t.k];
              return (
                <div key={t.k + (last?.t ?? '')} className={`team${on ? ' flash-in' : last ? ' off' : ''}`}>
                  <h4>{t.n}</h4><p>{on || (last ? 'Not needed for this call' : t.d)}</p><b>{on ? '✓' : ''}</b>
                </div>
              );
            })}
          </div>
          {!last && <p className="note">Nothing yet. Run the call on the left and watch where it goes.</p>}
          {calls.length > 0 && <p className="note" style={{ marginTop: 14 }}>KPI · calls escalated the same day: <b>{Math.round((escalated / calls.length) * 100)}%</b> of {calls.length}</p>}
          <div className="tools"><button className="btn ghost" onClick={clear}>Clear</button></div>
        </div>
      </div>
      <p className="note" style={{ fontSize: 15, marginTop: 22 }}>
        <b>Years 1–3:</b> VERIFY study sites only. <b>Years 4–5, after Health Canada approval:</b> the same Call Guide goes to every community pharmacist, aligned to the product monograph.
      </p>
    </section>
  );
}
