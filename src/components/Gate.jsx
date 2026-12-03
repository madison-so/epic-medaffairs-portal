import React, { useEffect, useRef, useState } from 'react';
import Cross from './Cross.jsx';

// Mock sign-in. ILLUSTRATIVE ONLY: the password is checked in the browser
// and is not real security. It shows the portal would be restricted to
// VERIFY study sites before Health Canada approval.
const DEMO_PASSWORD = 'VERIFY';

export default function Gate({ onUnlock }) {
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const input = useRef(null);
  useEffect(() => { input.current?.focus(); }, []);

  const submit = (e) => {
    e.preventDefault();
    if (pw.trim().toUpperCase() === DEMO_PASSWORD) { setErr(''); onUnlock(); }
    else { setErr('Incorrect password. Contact your EPIC study monitor for access.'); input.current?.select(); }
  };

  return (
    <div className="gate">
      <form className="gbox" onSubmit={submit}>
        <Cross size={44} />
        <h1>Study site sign-in</h1>
        <p style={{ margin: '0 0 16px', color: 'var(--mute)' }}>
          EPIC Medical Affairs portal for VERIFY open-label extension sites. Access is restricted to authorized investigators and site staff.
        </p>
        <label htmlFor="gpw">Site access password</label>
        <input id="gpw" ref={input} type="password" autoComplete="off" required value={pw} onChange={(e) => setPw(e.target.value)} />
        <p className="gerr" aria-live="polite">{err}</p>
        <button className="btn" type="submit" style={{ width: '100%' }}>Sign in</button>
        <p className="demo-pw"><b>Prototype only:</b> the password is <b>VERIFY</b>. This shows the real portal would not be public before Health Canada approval.</p>
      </form>
    </div>
  );
}
