# Loop State — personal-website

Last run: 2026-07-11 12:45 UTC (L1 · **synthetic** demo traffic)
Data: `data/synthetic-traffic.json` · period 2026-06-27 → 2026-07-11 (14d)

## Site decisions

Human layout calls. Not a triage run — do not treat this section as Analytics findings.

- 2026-12-02 — Featured work is a carousel of tutoring tools, in order: P6 visual maths (`foundation-p6-math`), Number builders (`p1-math-foundations`), Sight word adventure (`learn-sight-words`). Chinese conversation practice, Halal food finder SG, DramaK companion, PM learning OS, Perso scout, and Eat what are a compact "Other experiments" list (click placement stays `grid`). Classroom slides (`teaching-lesson-plan`) was removed from the page and from `data/projects.ts`. Do not recommend restoring it or the old spotlight cards.
- 2026-12-31 — Added the December builds. The carousel keeps its first three slides, then adds Pizza Rush (`pizza-rush`), Dewdrop Island (`dewdrop-maths-quest`), and Math Rush (`math-challenge`). Other experiments now opens with Hideout, Exit Lah!, Learning Power-up Kit (code only, no demo), and drift. Sight word adventure links to its no-login version, so its demo clicks before and after this date go to different sites.
- 2026-12-31 — Both sections now list newest projects first, sorted by `createdAt` in `data/projects.ts`. This replaces the fixed carousel order in the two entries above. The carousel opens with Dewdrop Island.

## High Priority (experiments to run)

- [ ] **Double down on LinkedIn** — 74 linkedin + 41 UTM-launch = 62% of impressions. Schedule a 2nd post featuring `search-halal-food` (top demo CTR) with UTM `utm_campaign=halal-spotlight`
- [ ] **SEO: target long-tail that already impresses** — GSC synthetic shows `halal food finder singapore` and `ai product manager portfolio` with impressions but near-zero clicks → propose title/description tweak for human review (do not auto-edit)
- [ ] **CTR: boost hero demo for `learn-chinese`** — spotlight peer `search-halal-food` leads demos (9 vs 6); test swapping hero CTA project or sharpening chinese personalNote (PR review required). Stale layout: there is no hero project CTA and no spotlight trio — see Site decisions.
- [ ] **Promote `kdrama-learn` in spotlight?** — grid-only but 4 demo clicks (beats `pmos`). Stale layout: DramaK is in Other experiments, not a featured slot — see Site decisions.

## Watch List

- Overall demo CTR **15.6%** (29/186) — healthy for cold portfolio traffic; don't over-optimize layout yet
- Scroll-to-projects rate **52%** — hero is doing its job; CTR work is below the fold
- `teaching-lesson-plan` — removed from the site on 2026-12-02. Synthetic history still shows 4 GitHub clicks and no demo; do not put the project back.
- Organic Google **18** impressions (9.7%) — growing slowly; branded query `natalie ho yi na` drives most GSC clicks
- Direct **38** — likely profile-link bookmarks; hard to attribute further

## Hypotheses

### Impressions & sources (primary)
1. LinkedIn will be the top traffic source early on — **confirmed (synthetic)** — linkedin+utm dominate
2. UTM-tagged shares make source attribution reliable vs raw referrer — **confirmed (synthetic)** — launch campaign cleanly attributed (41)
3. JSON-LD Person schema helps branded search — **plausible (synthetic)** — branded queries lead GSC clicks; causation unproven

### SEO
4. Title + description with project names improve long-tail discovery — **partial (synthetic)** — project-ish queries impress but under-click; copy experiment warranted
5. OG image improves LinkedIn/Twitter link click-through — **inconclusive** — LinkedIn volume high; no A/B on OG

### Demo CTR (secondary)
6. Screenshot thumbnails increase demo CTR vs text-only — **untested** (all cards already have images)
7. Spotlight placement drives clicks to spotlight trio — **confirmed (synthetic)** — featured placement = 15/29 demo clicks; `search-halal-food` leads
8. Personal "I built this because" copy outperforms Problem/Solution — **untested** (no A/B)

## Recent Noise (ignored this run)

- Twitter (4) + referral (2) — too small to act on
- Synthetic GSC CTR 11.3% looks optimistic for early branded search — treat as demo shape, not a KPI target

## Post-run critique

Synthetic mode unlocked the full priority stack (impressions → SEO → CTR) in one pass. Next demo cycle: mutate `synthetic-traffic.json` (e.g. cut LinkedIn 50%, spike Google) and re-run triage to show how STATE recommendations flip.

---
Updated by loop-click-triage skill · **synthetic demo**. See `LOOP.md` for cadence and gates.
