# EPIC Medical Affairs Portal

A prototype HCP portal built for the **UW EPIC Industry Case Competition (2026)**, Medical Affairs team.

It shows how EPIC Medical Affairs could support the circle of care for patients taking **oral Velorix** in the VERIFY open-label extension: a side-effect Call Guide for pharmacists and nurses, quick-reference resources, a printable patient handout, and a contact form. Each report is routed to the EPIC team that can act on it.

> **Prototype only.** EPIC Therapeutics, oral Velorix and the VERIFY trial are fictional. Clinical content is adapted from public sources for illustration and is **not for clinical use**.

## Pages

| Page | What it does |
|---|---|
| **Home** | "What do you need?": three entry points |
| **Call Guide** | Pick the side effect (diarrhea, hand-foot skin changes, other), answer a few questions, get one next step: home care, call the study team today, or emergency |
| **Resources** | Diarrhea plan, drug interactions, missed doses, hand-foot care, learning modules |
| **Handout** (`#handout`) | One-page, plain-language "Who do I call?" sheet for patients, printable |
| **Contact Us** | Ask Medical Information, report a side effect (Drug Safety), or share feedback |
| **Presenter view** (`#present`, link in footer) | KC's case from the competition: the Call Guide beside a panel showing what each EPIC team does with the report |

## Mock sign-in

The portal opens on a **study site sign-in** screen. The password is **`VERIFY`**.

This is **illustrative only**: the check runs in the browser and is not real security. It shows that before Health Canada approval the portal would be restricted to VERIFY study sites, not public. Submissions are stored only in the viewer's own browser (`localStorage`). Nothing is sent to a server.

## Run locally

Requires [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

## Deploy to GitHub Pages

1. Create a new repository on GitHub and push this folder to the `main` branch.
2. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`. Your site will be at `https://<your-username>.github.io/<repo-name>/`.

## Project structure

```
src/
  App.jsx               layout, navigation, hash routing, sign-in state
  components/
    Gate.jsx            mock study-site sign-in
    Phone.jsx           the Call Guide (phone frame)
    Pages.jsx           Home, Call Guide, Resources, Contact, Handout, Presenter
    Cross.jsx           logo mark
  lib/
    callGuide.js        questions, grading, outcomes and team routing
    storage.js          localStorage submissions + hash router
  styles.css
```

## Sources

1. National Cancer Institute. Common Terminology Criteria for Adverse Events (CTCAE) v5.0.
2. Ontario Health (Cancer Care Ontario). Symptom Management Guide: Diarrhea.
3. McLellan B, et al. Regorafenib-associated hand–foot skin reaction: practical advice. *Ann Oncol.* 2015;26(10):2017–26.
4. Health Canada, MedEffect Canada. Innovative Medicines Canada, Code of Ethical Practices.
5. UW EPIC Industry Case Competition Package, November 2026.
