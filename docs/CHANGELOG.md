# Changelog

## 2026-11-26 · Phase 0 · Setup
- Scaffolded Vite + React + TypeScript (strict) from the official react-ts template (linting via the template's oxlint).
- Added Tailwind CSS v4 (@tailwindcss/vite), React Router (HashRouter), Recharts, Zustand and Vitest.
- Placeholder pages (Landing, Onboarding, Results, Portfolio, Plan) with shared nav and disclaimer footer.
- Added CLAUDE.md, prompts/PROMPT_LOG.md, README.md; created the GitHub repo joachimuldahl/human-capital-copilot.
- Live on Vercel: https://building-your-wealth.vercel.app/ (README updated).

## 2026-11-26 · Phase 1 · Engine
- src/engine: assumptions, types, riskBand, humanCapital, target (caps G1–G4, binding), glidePath, allocation (bisection), risk (stress, margin, loan, LETF drag), portfolio (exposures, look-through, concentration, overlap, risk fit), explain (templates + €/×/% formatters).
- 82 Vitest tests reproduce every value in BUILD_SPEC section 9; engine coverage 100% lines / 99% branches (`npm run coverage`, new dev dependency @vitest/coverage-v8, approved).
- Fixed: a risk-fit gap of exactly ±0.15 was misclassified because of floating-point error (now uses a 1e-9 tolerance).
- Formatters round half away from zero so Apple shows 14.4% (not 14.3%) as in the spec.

## 2026-11-26 · Setup · Automatic prompt logging
- UserPromptSubmit hook (.claude/hooks/log-prompt.mjs) logs every prompt verbatim to prompts/PROMPT_LOG_AUTO.md; "nolog:" prompts are skipped.
- Backfilled earlier prompts from the session transcript; CLAUDE.md now says C-entries reference auto-log timestamps.

## 2026-11-26 · Phase 2 · Data + stores
- src/data: personas, products (14, all illustrative, TER pending), look-through, demo portfolios, quick-entry mapping.
- src/store: profileStore (persisted; persona switching never overwrites "My answers"; setAnswer/loadPersona/reset) and portfolioStore (demo vs quick entry, persisted).
- Engine: resolveProfile + onboarding defaults (income10y = +3%/yr, max loss = 30% of F follow the other answers until set); two new assumptions.
- Engine tests now run on the real src/data, so section 9 also verifies the data. 110 tests.

## 2026-11-26 · Phase 3 · Landing, Onboarding, Results
- Landing (hero, CTAs, how it works, persona cards, research line); Onboarding (16 questions in 4 steps + review, "Why we ask", knowledge check + opt-in switch, live needle: sticky panel on desktop, bottom bar on mobile); Results (hero, binding badge + explanation, 4 driver cards, lifetime balance sheet, glide path chart, what-if sliders, CTAs, empty state).
- Components: Card, Badge/IllustrativeBadge, StatTile, Explain, NeedleBar, PersonaCards, PersonaSwitcher, GlideChart, accessible form fields. All numbers and wording come from src/engine (new text helpers in explain.ts).
- Server-render page tests check the presets (1.50× / 1.20× / 0.34× / 0.67×), the live needle and the empty state. 122 tests.
- Pages load lazily: the first page load dropped from 718 kB to 278 kB (Recharts only loads with Results).

## 2026-11-26 · Phase 4 · Portfolio
- Portfolio page: demo/quick-entry source selector, mismatch banner ("Use €x as my invested amount", > 5%), net worth, risk-fit gauge (0–2.5×), crash test vs the user's limit, accounts list, and tabs for asset class (donut), region, sector, concentration (top 10 with flags and sources) and overlap, each with a "What this means" caption.
- Engine: assetClassValues, overlapPairs, portfolioMismatch, holdingShares, and caption templates (risk fit, stress, asset classes, regions, sectors incl. job-sector warning, concentration, overlap).
- Page tests reproduce the section 9 portfolio table, Sofie's Apple 14.4% alert and the 15.0% overlap. 144 tests.

## 2026-11-26 · Phase 5 · Plan
- Plan page: gate cards (G1 buffer, G2 debt), gold/crypto satellite sliders with the crypto explanation, target vs current (grouped bars + table in % and €), example products per sleeve ("Example, not advice"), crash test now vs target, leverage panel only above 1× (loan, interest, margin buffer, broker loan vs leveraged ETF with volatility-drag warning), "How to get there", Assumptions dialog generated from assumptions.ts.
- Engine: plan.ts (planSleeves, planLoan, planChanges, mostUnderweight, monthlySavings) and plan text templates.
- Page tests reproduce the section 9 target allocations and crash losses, the leverage panel rule and the gate cards. 163 tests.

## 2026-11-26 · Phase 6 · Polish + ship
- Headless-Chrome QA of 16 page states at 375 px and 1280 px: no console errors, no horizontal overflow. Fixed: Plan table wider than a phone screen, tab rows cut off (now wrap), donut chart warning in hidden tabs.
- Wording: income-type card title ("Mixed"), asset-class caption grammar.
- README rewritten for submission (live link, pitch, features, how to run, team, disclaimer); draft docs/Application-Description.md with screenshots in docs/screenshots/.

## 2026-11-26 · Phase 3b · Design system, "Why we ask", Method page
- Section 15 tokens across the app: self-hosted Inter with tabular figures, 64px header with underline nav, 1120px width, 12px cards, type scale (nothing above 28px except hero numbers), 40px buttons, segmented persona switcher, Method link in the footer.
- Onboarding rebuilt: step header + 4-segment progress, privacy line, question blocks, 44px inputs with thousands separators, slider value pills, radio cards, "I'm not sure" (Q6/8/14), summary panel with semicircle gauge, Preliminary chip and drivers; 56px bar on mobile.
- "Why we ask" is a 4-part panel with the section 16 text and a live effect line from the new engine helper answerEffect (one open at a time). The G4 explanation no longer quotes the default loss limit as the user's words.
- New Method page (/#/method) with Sofie's worked example from the engine, assumption justifications, gates, limitations and references. 181 tests.

## 2026-11-26 · Phase 3b follow-up
- Header fits one 64px row on phones; Results hero uses the semicircle gauge; gauge labels no longer hide under the needle.
- Application description updated for the new features, with fresh screenshots. New `npm run zip` builds the submission ZIP from the last commit.

## 2026-11-26 · Bug fix · Onboarding estimate before step 4
- targetEEE gets a `pending` option that skips the loss limit (G4) and leverage gate (G3) until Q14/Q16 are answered; section 9 results unchanged.
- The onboarding panel shows "Estimate" with "Estimate from your answers so far. Your loss limit and the leverage check come in step 4 and can lower this." and never names an unanswered limit; effect lines follow the same rule. 191 tests.

## 2026-11-26 · Spec v1.3 imported
- BUILD_SPEC.md v1.3 (dark redesign, one question per screen, Phase 3c prompt) and reference mockups in docs/design/ (never served by the app).
- Added @fontsource-variable/space-grotesk (self-hosted) for Phase 3c; not used yet.

## 2026-11-26 · Phase 3c · Dark redesign (spec v1.3)
- New dark design tokens (lime accent, sky, amber; Space Grotesk + Inter, self-hosted), shared `components/ui.ts`, new header with logo tile, Method in the nav and the persona control (Sofie · Mads · Lea · Jonas · Me) in the header.
- Onboarding is now one question per screen (`#/onboarding?q=1…17`), with Enter to continue, a `<details>` "Why we ask" card, a step progress bar and a phone bottom bar that opens the panel as a sheet. The pending-gates estimate logic is unchanged.
- Landing, Results (hero card, glide-path markers, balance sheet with the portfolio's actual risk), Portfolio, Plan and Method restyled; the gauge is now a progress arc (lime ≥ 1.0×, sky below).
- No engine or data changes. 193 tests; browser check at 375/1280 px clean; Lighthouse accessibility 100. Screenshots refreshed.

## 2026-11-26 · Phase 3c follow-up · Gaps from the audit
- Onboarding panel: "What drives this" shows "not answered yet" for risk attitude (Q12–13) and a new Limits row (Q14/Q16), then names the limit that applies.
- Accessibility: chart SVGs inside aria-hidden wrappers are no longer keyboard-focusable (Recharts accessibilityLayer off, pie rootTabIndex −1).
- Lighthouse accessibility now 100 on all pages with a demo person loaded, phone and desktop; description and two screenshots updated.

## 2026-11-26 · Phase 3d · Currency and income input (spec v1.4)
- Currency question before Q1 (7 currencies, preselected from the browser locale); fixed ECB rates of 17 Nov 2026 in src/data/fx.ts. Personas, demo portfolios, defaults, slider ranges and the €5,000 borrowing minimum are converted; changing currency converts stored answers.
- Q3/Q5/Q6/Q14 are a typed field plus a log slider; Q6 spans 0.5×–5× today's income (typed up to 20×) with a notice above 12% a year. growthCap raised to 0.12.
- Side panel: explanation shown once (estimate note + binding sentence only from answered limits or the 1.5× cap); "≈ 100% of wealth" when nothing is invested.
- Method page: FX table with date and source, growth-cap note. 87 new tests, including currency invariance for every persona × currency.

## 2026-11-26 · Team delivery · Damien's package audited
- Added Damien's package (`team/damien/Headroom_package/`); the 10 third-party factsheet PDFs are git-ignored (URLs stay in `etfs.csv`).
- docs/audit-damien.md: inventory, factsheet check of all 10 ETFs (no errors found), example users, description citations, conflicts with the build, recommendations.
- prompts/team/damien.md: Damien's prompts as a summary (not verbatim, originals requested), linked from the description (section 7) and PROMPT_LOG.md.

## 2026-11-26 · Spec v1.5 · Verified ETF data for five products
- VWCE, SPY5 (S&P 500), EQQQ (Nasdaq-100), AGGH and PHAU now use Damien's verified factsheet data (ticker, ISIN, TER, top holdings, regions, sectors), generated by `npm run data:etf` and checked against his CSVs by a drift test; they lose the "Illustrative data" badge.
- Look-through changes: Sofie's Apple 14.4% (€1,437), VWCE/EQQQ overlap 20.5%, new "Other countries" region with a footnote for VWCE. No Risk Capacity, allocation or stress value changed.
- Method page lists each verified product's source and date; description adds Damien's evidence, the research that disagrees, the tagline, the "Headroom" note and team contributions.

## 2026-11-26 · Design-phase prompt log
- Added prompts/design-phase-log.md (D-entries from the Claude/Cowork design phase). Remarks about teammates' workload are shortened with a visible marker; two personal account-setup entries (D-005, D-007) are omitted, as noted in the file.
- Auto prompt log: two lines listing account-related search terms shortened with a visible marker.

## 2026-11-28 · Hand-in preparation
- README brought up to date: currency choice, verified product data, `npm run data:etf`, prompt files, Damien's folder and audit, disclaimer.
- design-phase-log.md: D-009 now notes that D-007 is omitted.

## 2026-11-28 · Final submission
- Team contributions section; human checks filled; Damien's original prompts (mostly French) with his English summary; description exported to PDF (12 pages); Lighthouse accessibility 100 re-measured on all pages.
- Damien's folder renamed to lowercase `team/damien/` (paths updated everywhere); his original-prompts .docx added. Description dated 14 Dec 2026.

## 2026-11-28 · Results wording for extreme inputs
- Limits card: only the safety cap and a binding loss limit show multiples; the loss limit otherwise shows the user's amount ("€6,500 · not limiting"); buffer, debt and borrowing rules read "ok", "applies" or "not limiting".
- The model value before limits reads "far above the 1.5× cap" above 10×; the hero says "about the same risk" at exactly 1.00×.
- What-if loss slider runs from 0 to the largest loss at 1.5× (0.75 × invested, at least 500) and shows what a 50% crash would cost at the current target. Onboarding Q3 asks "Did you mean …?" for amounts below 100.

## 2026-11-28 · Spec v1.6 · Q16 rework
- Bug fix: "Knowledge check passed" only shows when all three answers are given and correct; the answers are saved and shown again.
- Q16 is skipped when borrowing can't change the result (target without the borrowing rule ≤ 1.0×); the counter becomes "of 15".
- Q16 starts with "Would you consider borrowing to invest?" (Yes / No / Not sure); only Yes leads to the knowledge check and opt-in. Results explain a declined loan; Why-we-ask cites ESMA suitability.

## 2026-11-28 · Sticky header
- The main header and the onboarding top bar stay at the top while scrolling; anchor jumps and the onboarding side panel start below them.

## 2026-11-28 · Spec v1.7 · Plan page redesign (section 19)
- Engine: `projection.ts` (expected real return and volatility of a mix, 5,000 seeded log-normal paths with p10/p50/p90, odds of ending below money paid in, one-year good/typical/bad range where "bad" is the existing crash test) and `planView.ts` (summary sentence, adaptive callout, odds, captions, numbered checklist, own-vs-plan bars). New projection assumptions; section 9 values unchanged.
- Plan page: summary hero → growth fan chart (5/10/20/30 years or until retirement, vs current mix or all in cash) → good/bad-year tab (amber; red only above the user's limit) → what you'd own → products → how to get there → Advanced (borrowing, satellites).
- Method page: new "Projections" section with formulas, returns table and limitations. Description: honest-range paragraph, Plan and Method screenshots retaken, PDF regenerated (13 pages).

## 2026-12-08 · Final polish from the live-site review (spec 19.6)
- No "Ticker to verify": unverified products show the name and the illustrative label; the cash account has no ticker line. Landing example tiles wrap and scale, so nothing is cut off at any width or currency.
- Results what-if: the loss slider runs to max(0.75 × invested, the stored value, 500). Onboarding side panel shows "—" and "Answer a few questions to see your estimate" until Q3–Q5 are answered.
- Plan: good, typical and 1-in-10 bad year (same return model) in one row and "Rare crash, like 2008" with the limit check in its own row; growth chart shades the middle half strongly and 8 in 10 lightly, scales to the plan's p75 with round ticks and a "↑" note when the 1-in-10 good case runs off the top.
- All 11 screenshots retaken; description PDF regenerated; Lighthouse accessibility 100 on the changed pages.

## 2026-12-08 · Final submission
- Design-phase log entries D-024 to D-027 merged into prompts/design-phase-log.md (additions file removed). Description dated 8 Dec 2026; PDF regenerated (13 pages).
- Checked: lowercase team/damien with Damien's original-prompts .docx committed and factsheet PDFs ignored; every link and path in README, docs/ and prompts/ resolves with exact capitals; all 27 human-check lines filled.

## 2026-12-08 · Team names
- Description gets a title block (Building Your Wealth · Stellenbosch Business School; team with full names); full names in its Team contributions section and the README team section. PDF regenerated (13 pages).
