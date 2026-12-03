import React from 'react';
import {
  QUESTIONS, OUTCOMES, SYMPTOM, stepsFor, grade, outcome, tips, actions, teamName,
} from '../lib/callGuide.js';

export const emptyCall = () => ({ step: -1, a: {}, reportAE: true, done: null });

// The Call Guide in a phone frame. State lives in App so the
// Call Guide page and Presenter view share the same call.
export default function Phone({ call, setCall, onSubmit }) {
  const steps = stepsFor(call.a);
  const total = steps.length - 1;
  const id = steps[call.step];
  const pct = call.step < 0 ? 0 : Math.round((call.step / total) * 100);

  const go = (d) => setCall((c) => ({ ...c, step: Math.max(-1, Math.min(stepsFor(c.a).length - 1, c.step + d)) }));

  const pick = (qid, key) => {
    const q = QUESTIONS[qid];
    if (q.multi) {
      setCall((c) => {
        let cur = (c.a[qid] || []).filter((x) => x !== 'none');
        cur = key === 'none' ? ['none'] : cur.includes(key) ? cur.filter((x) => x !== key) : [...cur, key];
        return { ...c, a: { ...c.a, [qid]: cur } };
      });
      return;
    }
    // single choice: record, then advance automatically
    setCall((c) => {
      const a = qid === 'sym' && c.a.sym !== key ? { sym: key } : { ...c.a, [qid]: key };
      return { ...c, a };
    });
    const at = call.step;
    setTimeout(() => setCall((c) => (c.step === at && !c.done ? { ...c, step: c.step + 1 } : c)), 220);
  };

  const finish = () => {
    const acts = actions(call.a, call.reportAE);
    onSubmit({ src: 'Call Guide · ' + SYMPTOM[call.a.sym], out: outcome(call.a), routes: Object.keys(acts), acts });
    setCall((c) => ({ ...c, done: acts }));
  };

  let body;
  if (call.done) {
    const keys = Object.keys(call.done);
    body = (
      <>
        <span className="step-k">Done</span>
        <h3>Report sent to EPIC</h3>
        <div className="ok"><b>Shared with:</b>
          <ul className="pts">{keys.length ? keys.map((k) => <li key={k}>{teamName(k)}</li>) : <li>Medical Affairs, for review</li>}</ul>
        </div>
        <p className="note">Thank you. Your report helps make oral Velorix safer for the next patient.</p>
        <div className="nav2"><button className="btn" onClick={() => setCall(emptyCall())}>Start a new call</button></div>
      </>
    );
  } else if (call.step < 0) {
    body = (
      <>
        <span className="step-k">Call Guide</span>
        <h3>A patient on oral Velorix is calling about a side effect</h3>
        <p style={{ fontSize: 15, margin: 0 }}>Answer a few quick questions. You'll get one clear next step.</p>
        <p className="note">About 60 seconds.</p>
        <div className="nav2"><button className="btn" onClick={() => go(1)}>Start</button></div>
      </>
    );
  } else if (id === 'other') {
    body = (
      <>
        <span className="step-k">Something else</span>
        <h3>Other side effects or questions</h3>
        <div className="out er"><small>If severe</small><span className="cap">Emergency or 911</span>
          <p>Chest pain, trouble breathing, fainting, or the patient seems very unwell.</p></div>
        <ul className="pts">
          <li>Otherwise, contact the oncology or study team's on-call line.</li>
          <li>For drug information, ask EPIC Medical Information.</li>
        </ul>
        <div className="nav2"><button className="btn ghost" onClick={() => go(-1)}>Back</button><a className="btn" href="#contact">Contact EPIC</a></div>
      </>
    );
  } else if (id === 'result') {
    const o = outcome(call.a);
    const [title, text] = OUTCOMES[call.a.sym][o];
    body = (
      <>
        <div className={`out ${o}`}>
          <small>Next step · grade {grade(call.a)} {SYMPTOM[call.a.sym]}</small>
          <span className="cap">{title}</span><p>{text}</p>
        </div>
        <ul className="pts">
          {tips(call.a).map((t) => <li key={t}>{t}</li>)}
          <li>Give the patient the <a href="#handout">"Who do I call?" handout</a>.</li>
        </ul>
        <label className="tog">
          <input type="checkbox" checked={call.reportAE} onChange={(e) => setCall((c) => ({ ...c, reportAE: e.target.checked }))} />
          Also report this side effect to EPIC
        </label>
        <div className="nav2"><button className="btn ghost" onClick={() => go(-1)}>Back</button><button className="btn" onClick={finish}>Finish</button></div>
      </>
    );
  } else {
    const q = QUESTIONS[id];
    const cur = call.a[id] || (q.multi ? [] : null);
    const ok = q.multi ? cur.length > 0 : !!cur;
    body = (
      <>
        <span className="step-k">Question {call.step + 1} of {total}</span>
        <h3>{q.q}</h3>
        {q.multi && <p className="hint">Choose all that apply</p>}
        <div className="chips">
          {q.options.map(([k, t, s]) => (
            <button key={k} className="chip" aria-pressed={q.multi ? cur.includes(k) : cur === k} onClick={() => pick(id, k)}>
              {t}{s && <small>{s}</small>}
            </button>
          ))}
        </div>
        <div className="nav2">
          <button className="btn ghost" onClick={() => go(-1)}>Back</button>
          {q.multi && <button className="btn" disabled={!ok} onClick={() => go(1)}>Next</button>}
        </div>
      </>
    );
  }

  return (
    <div className="phone"><div className="screen">
      <div className="pbar"><i style={{ width: pct + '%' }} /></div>
      {body}
    </div></div>
  );
}
