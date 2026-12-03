import React, { useState } from 'react';
import Gate from './components/Gate.jsx';
import Cross from './components/Cross.jsx';
import { emptyCall } from './components/Phone.jsx';
import { Home, CallGuide, Resources, Contact, Handout, Presenter } from './components/Pages.jsx';
import { useSubmissions, useHashRoute } from './lib/storage.js';

const VIEWS = ['home', 'guide', 'resources', 'contact', 'handout', 'present'];
const NAV = [['home', 'Home'], ['guide', 'Call Guide'], ['resources', 'Resources'], ['contact', 'Contact Us']];

const readGate = () => { try { return sessionStorage.getItem('epicGate') === '1'; } catch { return false; } };

export default function App() {
  const view = useHashRoute(VIEWS);
  const [signedIn, setSignedIn] = useState(readGate);
  const [call, setCall] = useState(emptyCall);
  const { subs, add, clear } = useSubmissions();

  const unlock = () => { setSignedIn(true); try { sessionStorage.setItem('epicGate', '1'); } catch { /* ignore */ } };
  const signOut = () => { setSignedIn(false); try { sessionStorage.removeItem('epicGate'); } catch { /* ignore */ } };

  const page = {
    home: <Home />,
    guide: <CallGuide call={call} setCall={setCall} onSubmit={add} />,
    resources: <Resources />,
    contact: <Contact onSubmit={add} />,
    handout: <Handout />,
    present: <Presenter call={call} setCall={setCall} subs={subs} add={add} clear={clear} />,
  }[view];

  return (
    <>
      <div className="glow" aria-hidden="true" />
      {!signedIn && <Gate onUnlock={unlock} />}
      <header>
        <div className="hd">
          <a className="brand" href="#home"><Cross /><b>EPIC MEDICAL AFFAIRS</b></a>
          <nav aria-label="Main">
            {NAV.map(([k, label]) => (
              <a key={k} href={'#' + k} aria-current={view === k ? 'page' : undefined}>{label}</a>
            ))}
          </nav>
          <button className="signout" type="button" onClick={signOut}>Sign out</button>
        </div>
        <div className="banner">Restricted to VERIFY open-label extension study sites. Oral Velorix is investigational and not approved by Health Canada. Non-promotional.</div>
      </header>
      <main className="wrap">{page}</main>
      <footer><div className="wrap">
        <p><b>Prototype for the UW EPIC Industry Case Competition.</b> EPIC Therapeutics, oral Velorix and VERIFY are fictional. Content is adapted from public sources for illustration and is not for clinical use. <a href="#present">Presenter view</a></p>
        <ol>
          <li>National Cancer Institute. CTCAE v5.0.</li>
          <li>Ontario Health (Cancer Care Ontario). Symptom Management Guide: Diarrhea.</li>
          <li>McLellan B, et al. Ann Oncol. 2015;26(10):2017–26 (hand-foot skin reaction).</li>
          <li>Health Canada, MedEffect Canada. Innovative Medicines Canada, Code of Ethical Practices.</li>
          <li>UW EPIC Industry Case Competition Package, November 2026.</li>
        </ol>
      </div></footer>
    </>
  );
}
