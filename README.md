# Launch Steroid

![Launch Steroid hero](assets/hero.svg)

**Launch with numbers, not hope.**

> Proof: waitlist funnel conversion at every step, CAC per channel ranked by paying customers, dated checklist/timeline and clean UTM links.
> **Try it: open `index.html`, enter your funnel, see which channel actually pays.**

## The problem
Launch plans live in five tabs: a waitlist guess here, channel hopes there, a checklist in a doc, and UTM links invented on the day — so nobody knows which channel actually produced paying customers.

## The result
One launch cockpit: each channel flows visitor → signup → activated → paying with CAC and projected revenue, the checklist tracks readiness, the timeline dates itself from launch day, and the UTM builder produces consistent, copy-ready links for every channel.

## Try it in 10 seconds
Open `index.html` in any modern browser — or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Click **Load sample**, tweak the numbers, and watch every total, ranking and
recommendation update instantly. No sign-up, no build step, no CDN.

## What it does
- **Waitlist/channel funnel** — conversion at every step, blended rates, CAC per signup.
- **Best-channel callout** — ranked by paying customers, not vanity visitors.
- **Launch checklist** — progress bar, add your own tasks, persisted locally.
- **Timeline + UTM builder** — milestones auto-dated from launch day; slugified, encoded tracking links.
- **Local-first:** data lives in `localStorage`; export/import JSON any time.
- **Accessible & mobile:** labelled controls, keyboard focus, live status,
  responsive layout.
- **Tested pure logic:** `node tests/test.js` extracts the engine between
  `//PURE_START` / `//PURE_END` in `index.html` and runs its assertions.

## Honest limits
Funnel rates are your assumptions, not benchmarks — small rate errors compound across three steps. It does not send email, host a waitlist, or read analytics; pair the UTM links with your analytics tool to replace projections with reality.

Estimates are only as good as the numbers you type in. This is a planning
aid, not financial, legal or HR advice.

## Privacy
Nothing leaves your device. No analytics, no network calls, no personal data
required — the sample data is fictional.
