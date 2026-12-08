# Prompt log: Human Capital Copilot
Design phase (Claude, Cowork project): see prompts/design-phase-log.md (export of project doc "07 Prompt log", entries D-001 onward).
Build phase (Claude Code): entries below. Every prompt verbatim.
From C-003 on, prompts are captured automatically in prompts/PROMPT_LOG_AUTO.md (hook); C-entries reference its timestamps instead of copying the prompt.

Team prompts: Damien → `prompts/team/damien.md` (his original prompts, verbatim and mostly in French, provided on 28 Nov 2026, followed by an English summary).

### C-001 · 2026-11-26 · Joachim · Claude Code · Phase 0
**Prompt:**
> Read BUILD_SPEC.md fully. Do Phase 0 (sections 3, 4, 10, 10.1, 11, 13). Start with the pre-flight and wait for my confirmations. Stop when the Phase 0 acceptance criteria pass, then remind me to do Part E (Vercel).

(Mid-task follow-up from Joachim: "just don't touch anything outside of human-capital-copilot.")
**What the AI did:** Ran the pre-flight (no parent repo, no parent CLAUDE.md, identity confirmed), scaffolded Vite React-TS with Tailwind v4, HashRouter, Recharts, Zustand and Vitest, built placeholder pages with nav and footer, wrote CLAUDE.md, this log and the changelog, committed and created the public GitHub repo.
**Files changed:** package.json, vite.config.ts, tsconfig*.json, index.html, .oxlintrc.json, .gitignore, src/ (main, App, routes + test, components/Nav, Footer, Placeholder, pages/*), CLAUDE.md, README.md, docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ · lint ✔ · build ✔
**Human check:** Joachim confirmed Git name/email and GitHub account (Joachim Uldahl / joth20ae@student.cbs.dk / joachimuldahl) and approved the GitHub repo creation.
**Lesson:** The current Vite template uses oxlint instead of ESLint; `npm run lint` still works as the spec expects.

### C-002 · 2026-11-26 · Joachim · Claude Code · Phase 1
**Prompt:**
> it works, here's my Vercel URL: https://building-your-wealth.vercel.app/ let's move onto phase 1 etc.

(Follow-up answer: approved adding @vitest/coverage-v8 to measure the ≥ 90% engine coverage criterion.)
**What the AI did:** Checked the live URL and added it to the README. Built src/engine per section 5 (pure, typed, JSDoc formulas) with test fixtures from section 6, and wrote 82 Vitest tests covering every section 9 value, the gate tests, the glide path and the explanation templates.
**Files changed:** README.md, package.json, vite.config.ts, src/engine/{assumptions,types,riskBand,humanCapital,target,glidePath,allocation,risk,portfolio,explain,index}.ts, src/engine/*.test.ts, src/engine/test/fixtures.ts, docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ (82/82, engine coverage 100% lines / 99.2% branches) · lint ✔ · build ✔
**Human check:** Approved moving on to Phase 1 and asked for Phase 1 to be committed and pushed (PROMPT_LOG_AUTO 13:50:30 and 14:04:27). No changes requested.
**Lesson:** The first test run caught a floating-point boundary bug in riskFit (0.85 − 1.00 ≠ −0.15 exactly) and showed that `toFixed` rounds 14.35 down. Exact expected values in the spec pay off.

### C-003 · 2026-11-26 · Joachim · Claude Code · Setup (prompt logging)
**Prompt:** see PROMPT_LOG_AUTO.md, entry 2026-11-26 14:04:27 +02:00 (backfilled)
**What the AI did:** Added a project-scoped UserPromptSubmit hook (.claude/hooks/log-prompt.mjs, registered in .claude/settings.json) that appends every prompt verbatim to prompts/PROMPT_LOG_AUTO.md, skips "nolog:" prompts, never prints to stdout and always exits 0 (errors go to .claude/hooks/log-prompt.err). Backfilled the 5 earlier prompts from this project's transcript (read only). Updated CLAUDE.md.
**Files changed:** .claude/settings.json, .claude/hooks/log-prompt.mjs, .gitignore, CLAUDE.md, prompts/PROMPT_LOG_AUTO.md, prompts/PROMPT_LOG.md, docs/CHANGELOG.md
**Result:** tests ✔ · lint ✔ · build ✔ · hook tested by hand (normal, nolog, missing field, invalid JSON, unwritable folder: stdout empty, exit 0) and live (entry 2026-11-26 14:09:22 +02:00 logged without a restart)
**Human check:** Accepted without further changes (moved on to Phase 2, 14:09:22).
**Lesson:** Hook stdout is added to the model's context on exit 0, so a logging hook must stay silent and must never exit 2 (that blocks the prompt).

### C-004 · 2026-11-26 · Joachim · Claude Code · Phase 2
**Prompt:** see PROMPT_LOG_AUTO.md, entry 2026-11-26 14:09:22 +02:00
**What the AI did:** First finished the logging task (C-003 commit, pushed both commits). Then built src/data per section 6 plus a quick-entry mapping, the two persisted Zustand stores, and resolveProfile (onboarding defaults) in the engine. Switched the engine test fixtures to the real data. Added data checks (totals = F, splits sum to 100, product references) and store tests (persona switching, persistence/rehydration).
**Files changed:** src/data/{personas,products,lookthrough,demoPortfolios,quickEntry}.ts, src/data/data.test.ts, src/store/{profileStore,portfolioStore}.ts, src/store/stores.test.ts, src/engine/{defaults,defaults.test,assumptions,types,index}.ts, src/engine/test/fixtures.ts, src/test/setup.ts, vite.config.ts, docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ (110/110, engine coverage 100% lines / 99.2% branches) · lint ✔ · build ✔
**Human check:** Accepted without further changes.
**Lesson:** Zustand's persist saves on every setState, so a "page reload" test has to restore the saved storage copy before rehydrating; otherwise it only tests itself.

### C-005 · 2026-11-26 · Joachim · Claude Code · Phase 3
**Prompt:** see PROMPT_LOG_AUTO.md, entry 2026-11-26 14:20:02 +02:00 (plus the choice "Commit+push 2, start 3" in a question dialog)
**What the AI did:** Committed and pushed Phase 2, then built Landing, Onboarding (16 questions, live needle, knowledge check, review) and Results (hero, drivers, balance sheet, glide path, what-if, empty state) per sections 7.1–7.3, with all numbers from src/engine. Added server-render page tests and lazy-loaded pages to split the bundle.
**Files changed:** src/pages/{Landing,Onboarding,Results}.tsx, src/pages/pages.test.tsx, src/components/{Card,Badge,StatTile,Explain,NeedleBar,PersonaCards,PersonaSwitcher,GlideChart,fields}.tsx, src/store/hooks.ts, src/store/profileStore.ts (action renamed showMyAnswers), src/engine/explain.ts (+tests), src/App.tsx, src/index.css, vite.config.ts, docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ (122/122) · lint ✔ · build ✔
**Human check:** Accepted without further changes.
**Lesson:** zustand persist deliberately serves the default state when rendering on the server, so the first page tests showed the empty state for every persona. A test-only useSyncExternalStore stub fixed the tests without changing app code.

### C-006 · 2026-11-26 · Joachim · Claude Code · Phase 4
**Prompt:** none in PROMPT_LOG_AUTO.md. Joachim asked whether to debug now or later and asked for that question not to be logged; he then chose "Push 3, start 4" in a question dialog.
**What the AI did:** Committed and pushed Phase 3 so it can be reviewed on a phone at the live URL. Built the Portfolio page per sections 5.4 and 7.4 with new engine helpers and caption templates. Page tests check the section 9 portfolio numbers.
**Files changed:** src/pages/Portfolio.tsx, src/pages/pages.test.tsx, src/components/{Tabs,RiskFitGauge,SplitBars,AssetDonut}.tsx, src/engine/{portfolio,explain,types,assumptions,index}.ts, src/engine/portfolioPage.test.ts, docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ (144/144) · lint ✔ · build ✔
**Human check:** Accepted without further changes.
**Lesson:** A component defined inside another component is a new component on every render, so its state (the open tab) resets while typing. Self-review caught it before it shipped.

### C-007 · 2026-11-26 · Joachim · Claude Code · Phase 5
**Prompt:** "Push 4, start 5" chosen in a question dialog (no typed prompt).
**What the AI did:** Committed and pushed Phase 4, then built the Plan page per section 7.5 (gates, satellites, target vs current, example products, crash test, leverage panel, how to get there, Assumptions dialog) with a new engine module plan.ts. Page tests check the section 9 allocations and crash numbers.
**Files changed:** src/pages/Plan.tsx, src/pages/pages.test.tsx, src/components/{ProductCard,SleeveChart,AssumptionsDialog}.tsx, src/data/examples.ts, src/engine/{plan,plan.test,explain,assumptions,index}.ts, docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ (163/163) · lint ✔ · build ✔
**Human check:** Accepted without further changes.
**Lesson:** Reading the full rendered page text in a failing test exposed two wording bugs that unit tests missed ("risks below" pointing to a panel above; "bitcoin" lowercased).

### C-008 · 2026-11-26 · Joachim · Claude Code · Phase 6
**Prompt:** "Push 5, start 6" chosen in a question dialog (no typed prompt).
**What the AI did:** Committed and pushed Phase 5. Wrote a headless-Chrome check (scratchpad, not committed) that loads 16 page states at phone and desktop width, records console errors and elements wider than the screen, and saves screenshots; reviewed the screenshots and fixed what they showed. Rewrote the README and drafted docs/Application-Description.md.
**Files changed:** src/pages/{Plan,Results}.tsx, src/components/{Tabs,AssetDonut}.tsx, src/engine/explain.ts (+tests), src/pages/pages.test.tsx, src/engine/portfolioPage.test.ts, README.md, docs/Application-Description.md, docs/screenshots/*.png, docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ (163/163) · lint ✔ · build ✔ · browser check ✔ (32/32 page states clean)
**Human check:** Accepted without further changes.
**Lesson:** Looking at real screenshots found layout problems no unit test could (a table hiding its most important column off-screen on phones). The automated overflow check had first been told to ignore tables and tabs, so it reported "clean" too early; it was tightened before trusting it.

### C-009 · 2026-11-26 · Joachim · Claude Code · Phase 3b
**Prompt:** see prompts/PROMPT_LOG_AUTO.md, entry 2026-11-26 15:37:57 +02:00 (Phase 3b prompt from BUILD_SPEC section 12).
**What the AI did:** Planned, then restyled the global layout to the section 15 tokens (self-hosted Inter, 64px header with underline nav, 1120px width, 12px cards, type scale, 40px buttons, segmented persona switcher) and rebuilt Onboarding: step header with 4-segment progress, question blocks with dividers, 44px inputs with live thousands separators, sliders with the value pill above the thumb, radio cards, "I'm not sure" for Q6/Q8/Q14, sticky summary panel with a semicircle gauge, Preliminary chip and "What drives this", 56px mobile bar. Every "Why we ask" is now the 4-part panel with the section 16 text and a live effect line from a new engine helper (answerEffect: re-runs targetEEE one step away; says which limit holds the target when it does not move). Added the Method page (Sofie worked example computed by the engine, assumptions with justifications, gates, limitations, references), linked from the footer and every panel. Engine maths unchanged.
**Files changed:** src/index.css, src/App.tsx, src/routes.ts (+test), src/components/{Nav,Footer,Card,Badge,PersonaSwitcher,StatTile,Explain,PersonaCards,Placeholder,AssumptionsDialog,fields,WhyWeAsk,RiskGauge}.tsx, src/pages/{Onboarding,Method,Results,Portfolio,Plan,Landing}.tsx, src/pages/pages.test.tsx, src/engine/{effects,effects.test,defaults,explain,index}.ts, src/store/profileStore.ts, src/content/{whyWeAsk,assumptionNotes,references,content.test}.ts, package.json (lucide-react, @fontsource-variable/inter), docs/screenshots/*, docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ (181/181) · lint ✔ · build ✔ · browser check ✔ (20 page states at 375/1280 px: no overflow, no console errors, nothing above 28px except hero numbers)
**Human check:** Reported a bug in the onboarding panel: limits were applied from default answers before step 4 (16:22:31). Fixed in C-011.
**Lesson:** The first screenshot run showed the onboarding ignoring seeded answers. The cause was the QA script, not the app: a hash-only navigation kept the old in-memory store, which then overwrote localStorage. Forcing a full page load fixed it, so checking odd test results before "fixing" the app saved a wrong change.

### C-010 · 2026-11-26 · Joachim · Claude Code · Phase 3b follow-up
**Prompt:** typed with the "nolog:" prefix, so not in PROMPT_LOG_AUTO.md. Content: push Phase 3b to main and continue finishing the work.
**What the AI did:** Committed and pushed Phase 3b. Fixed the remaining section 15 gaps: one-row 64px header on phones (short wordmark), semicircle gauge on the Results hero instead of the old needle bar (unused NeedleBar removed), gauge end labels moved clear of the needle. Updated docs/Application-Description.md (live effect lines, Method page, design system, 181 tests, AI-use notes) and refreshed all its screenshots. Added `npm run zip` for the submission archive.
**Files changed:** src/components/{Nav,RiskGauge}.tsx, src/components/NeedleBar.tsx (deleted), src/pages/Results.tsx, docs/Application-Description.md, docs/screenshots/*, README.md, package.json, .gitignore, docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ (181/181) · lint ✔ · build ✔ · browser check ✔ (26 page states at 375/1280 px clean)
**Human check:** Accepted without further changes.
**Lesson:** Screenshot review caught the gauge label hidden under the needle at exactly 1.50×, the most common demo value; it would not have shown at the default 0.60×.

### C-011 · 2026-11-26 · Joachim · Claude Code · Bug fix (onboarding panel)
**Prompt:** see prompts/PROMPT_LOG_AUTO.md, entries 2026-11-26 16:22:31 +02:00 (bug report) and 16:43:44 +02:00 ("go on").
**What the AI did:** Added `pending` to targetEEE: listed caps (G3_leverage, G4_loss) are skipped instead of applied from defaults; without it results are identical, so section 9 is unchanged. New `pendingCaps(answers)` marks G4 pending until Q14 and G3 until Q16. The onboarding panel and every "Why we ask" effect line use it. Q14 and Q16 still show their own limit in their own panel. While anything is pending the panel says "Estimate" with the exact note from the bug report; afterwards "Preliminary" while other defaults remain. With no answers the panel now shows 1.50× (safety cap) instead of 0.60× from a default loss limit.
**Files changed:** src/engine/{target,defaults,effects,explain,index}.ts, src/engine/{target,effects}.test.ts, src/store/hooks.ts, src/pages/Onboarding.tsx, src/pages/pages.test.tsx, docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ (191/191, section 9 unchanged) · lint ✔ · build ✔ · browser check ✔ (26 page states)
**Human check:** Reported the bug with the expected behaviour and wording (16:22:31), then approved committing the fix (16:50:13).
**Lesson:** Root cause: a default answer was treated as a real one inside the engine. Hiding the wording (the earlier "starting loss limit" text) did not fix the number; making "not answered yet" a real input to the engine did.

### C-012 · 2026-11-26 · Joachim · Claude Code · Spec v1.3 import
**Prompt:** see prompts/PROMPT_LOG_AUTO.md, entries 2026-11-26 16:47:46 (cd), 16:47:58 (unzip hcc-design-update.zip) and 16:50:13 +02:00 (commit the fix, then prepare); plus two answers in a question dialog (prep for Phase 3c; self-host Space Grotesk).
**What the AI did:** Listed and unpacked the ZIP in a scratch folder before touching the project. It replaces BUILD_SPEC.md with v1.3 (dark redesign, one question per screen, Phase 3c prompt) and adds three reference mockups in docs/design/. The mockups only load a local support.js (not included) and Google Fonts; they are reference only and never served by the app. Then unzipped into the project, committed the bug fix separately, and installed @fontsource-variable/space-grotesk (approved), so the new heading font is bundled instead of loaded from Google. Not imported yet: Phase 3c will use it.
**Files changed:** BUILD_SPEC.md, docs/design/*, package.json, package-lock.json, docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ · lint ✔ · build ✔ (see below)
**Human check:** Unzipped the design update into the project himself (16:47:58) and asked for the bug fix to be committed before the redesign (16:50:13).
**Lesson:** Inspect a downloaded archive before running "unzip -o" on a project: this one silently replaced the source-of-truth spec, which is fine here but should be a conscious, separate commit.

### C-013 · 2026-11-26 · Joachim · Claude Code · Phase 3c
**Prompt:** see prompts/PROMPT_LOG_AUTO.md, entry 2026-11-26 17:00:37 +02:00 (Phase 3c prompt from BUILD_SPEC section 12).
**What the AI did:** Planned (approved), then restyled the whole app to the v1.3 mockups: tokens, fonts and header first, then Landing, Onboarding (rebuilt as one question per screen, with the question number in the URL, a review screen with edit links, Enter to continue and a mobile sheet), Results, Portfolio, Plan and Method. Kept the §7.1 copy that the tests pin down and used the mockups' layout. Engine and data untouched. Reran the headless-Chrome check (43 states at 375/1280 px), compared screenshots with the mockups and fixed what didn't match (wrapping CTAs, a two-row phone header). Ran Lighthouse accessibility via npx (not a project dependency): 100 on four pages, after fixing one label/name mismatch. Refreshed the screenshots and the design text in docs/Application-Description.md.
**Files changed:** src/index.css, src/App.tsx, src/routes.ts (+test), src/components/{ui.ts,Logo,Nav,Footer,Card,Badge,StatTile,Explain,PersonaSwitcher,PersonaCards,RiskGauge,RiskFitGauge,GlideChart,AssetDonut,SleeveChart,SplitBars,Tabs,ProductCard,AssumptionsDialog,WhyWeAsk,fields}.tsx, src/components/Placeholder.tsx (deleted, unused), src/store/hooks.ts, src/pages/*.tsx, src/pages/pages.test.tsx, docs/Application-Description.md, docs/screenshots/*, docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ (193/193) · lint ✔ · build ✔ · browser check ✔ (43 states) · Lighthouse a11y 100
**Human check:** Accepted without further changes.
**Lesson:** The mockups' copy and the spec's copy disagreed (landing headline, CTA labels). Keeping the spec text that tests already check, and taking only layout and tone from the mockups, avoided a silent change to the source of truth.

### C-014 · 2026-11-26 · Joachim · Claude Code · Phase 3c follow-up
**Prompt:** see prompts/PROMPT_LOG_AUTO.md, entries 2026-11-26 19:39:22 (are we missing anything?) and 19:42:30 +02:00 (go ahead).
**What the AI did:** Audited the build against spec sections 14–15 and listed the gaps. Then (1) the onboarding "What drives this" panel now says "not answered yet" for risk attitude until Q12–13 are answered, and has a Limits row that says "not answered yet" while Q14/Q16 are pending, otherwise it names the limit that applies (display only, engine unchanged); (2) ran Lighthouse accessibility on Results, Portfolio and Plan with a demo person loaded (localStorage seeded over CDP, storage reset off). Portfolio and Plan scored 96–97 because Recharts 3 makes chart SVGs focusable inside aria-hidden wrappers; turned that off (accessibilityLayer={false}, Pie rootTabIndex={-1}). Now 100 on every page.
**Files changed:** src/pages/Onboarding.tsx, src/pages/pages.test.tsx, src/components/{AssetDonut,SleeveChart}.tsx, docs/Application-Description.md, docs/screenshots/{desktop-onboarding-7,mobile-onboarding-2}.png, docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ (195/195) · lint ✔ · build ✔ · browser check ✔ (43 states) · Lighthouse a11y 100 on all pages (phone + desktop)
**Human check:** Asked what was still missing (19:39:22) and approved the proposed follow-ups (19:42:30).
**Lesson:** Lighthouse runs from a clean profile, so pages that need saved state were never really audited until storage was seeded first; the empty states had hidden the chart issue.

### C-015 · 2026-11-26 · Joachim · Claude Code · Phase 3d
**Prompt:** see prompts/PROMPT_LOG_AUTO.md, entry 2026-11-26 20:18:05 +02:00 (Phase 3d prompt from BUILD_SPEC section 12).
**What the AI did:** Planned, then built spec v1.4: currency question (Q0) with fixed ECB rates; the engine stays currency-free apart from an optional `fx` on the profile that converts the €5,000 borrowing minimum; personas, demo portfolios and defaults converted in the stores; every amount formatted with Intl in the chosen currency. Q3/Q5/Q6/Q14 became typed field + log slider; growthCap 0.12 with the over-12% notice; side-panel explanation rules and "≈ 100%" fix as engine helpers. Method page got the FX table and growth-cap note. Checked onboarding, Results and Method at 375px and 1280px in headless Chrome (no horizontal overflow).
**Files changed:** src/engine/{types,assumptions,target,humanCapital,explain,defaults,effects,index}.ts, src/engine/{currency,currencyText}.test.ts, src/engine/{target,plan}.test.ts, src/data/fx.ts (+test), src/store/{profileStore,portfolioStore,hooks}.ts, src/store/stores.test.ts, src/components/{fields,WhyWeAsk,GlideChart,SplitBars,AssetDonut}.tsx, src/components/logScale.ts (+test), src/content/{whyWeAsk,assumptionNotes}.ts, src/pages/{Onboarding,Results,Portfolio,Plan,Landing,Method}.tsx, src/pages/pages.test.tsx, src/test/setup.ts, BUILD_SPEC.md (v1.4), docs/Application-Description.md, docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ (282/282, all section 9 values unchanged) · lint ✔ · build ✔ · browser check ✔ (375/1280, no overflow)
**Human check:** Accepted without further changes.
**Lesson:** Keeping the engine free of currency names (one `fx` factor on the profile) made invariance easy to prove: the only EUR number in the maths is the borrowing minimum, so one test over 4 personas × 7 currencies covers it. Tests pin the locale to en-IE, because Node reports en-US and would otherwise silently switch every test to dollars.

### C-016 · 2026-11-26 · Joachim · Claude Code · Team delivery audit
**Prompt:** see prompts/PROMPT_LOG_AUTO.md, entry 2026-11-26 21:36:36 +02:00 (audit Damien's package, prompts summary, housekeeping).
**What the AI did:** Found Damien's package already in the repo (`team/damien/Headroom_package/`, nothing moved). Read the .docx files with textutil and the PDFs with macOS PDFKit (page images where splits are charts). Checked every ETF's ISIN, TER, ticker, holdings count and date, plus top holdings, regions and sectors against the 10 factsheets (no errors). Checked accounts/holdings consistency, compared with our personas, checked the description's citations against BUILD_SPEC 17, and listed conflicts in the notes. Wrote docs/audit-damien.md, created prompts/team/damien.md with the "not verbatim" caveat, and git-ignored the factsheet PDFs. No change to src/.
**Files changed:** docs/audit-damien.md (new), prompts/team/damien.md (new), team/damien/** (added, factsheet PDFs ignored), .gitignore, docs/Application-Description.md, docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ (282/282, src unchanged) · lint ✔ · build ✔
**Human check:** Reviewed the audit and decided how to use Damien's data, which section 9 values may change and how to treat the description (21:55:25).
**Lesson:** Two factsheets keep their numbers only in charts or in a jumbled text layer, so a text-only check reported them as "missing". Rendering those pages and reading them showed the data was right; trusting the first automated pass would have wrongly flagged good work.

### C-017 · 2026-11-26 · Joachim · Claude Code · Verified ETF data (spec v1.5)
**Prompt:** see prompts/PROMPT_LOG_AUTO.md, entry 2026-11-26 21:55:25 +02:00 (decisions on Damien's audit).
**What the AI did:** Wrote scripts/import-etf-data.mjs (`npm run data:etf`), which generates src/data/verifiedEtfs.ts from Damien's CSVs for the five shared products, matched on ISIN, with one id per company (Alphabet A + C merged), countries mapped to regions (MSCI classification) and VWCE's unlisted 11.3% as "Other countries" with a footnote. Products show the factsheet ticker, ISIN, TER (2 decimals) and source; they lose the "Illustrative data" badge, everything else keeps it. Method page lists sources and dates. A drift test checks the generated file against the CSVs. Before/after dump of every page per persona confirmed Results and Landing are unchanged; only look-through numbers moved. BUILD_SPEC v1.5: section 9 Apple €1,437 and overlap 20.5%, D-16 and new 6.5. Description: Damien's evidence, research that disagrees, tagline, "Headroom" line, Team contributions; 3 extra citations verified by web search (Lai & Chow 2023, D'Acunto et al. 2019, Avellaneda & Zhang 2010), 4 left out (CFA digest 2017, Bakshi et al. 2026, Lo & Ross 2024 wording, SEC 13F). Retook 10 screenshots.
**Files changed:** scripts/import-etf-data.mjs (new), src/data/{verifiedEtfs,verifiedTypes,verifiedEtfs.test}.ts (new), src/data/{products,lookthrough,data.test}.ts, src/engine/{types,explain}.ts, src/engine/{portfolio,portfolioPage,currencyText}.test.ts, src/pages/{Portfolio,Plan,Method}.tsx, src/pages/pages.test.tsx, src/components/{ProductCard,Footer}.tsx, package.json, BUILD_SPEC.md, docs/Application-Description.md, docs/audit-damien.md, docs/screenshots/*, docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ (296/296) · lint ✔ · build ✔ · browser check ✔ (no overflow at 375/1280)
**Human check:** Accepted without further changes.
**Lesson:** Dumping every page's text before and after the data swap turned "did any section 9 value change?" from a judgement into a diff: Results and Landing were byte-identical, so only look-through numbers moved.

### C-018 · 2026-11-26 · Joachim · Claude Code · Design-phase log added
**Prompt:** see prompts/PROMPT_LOG_AUTO.md, entries 2026-11-26 22:24:58 (move the file), 22:28:55 (how to handle it) and 22:30:51 +02:00 (OK to commit).
**What the AI did:** Moved the exported design-phase log into prompts/design-phase-log.md and read it before publishing. Shortened three remarks about teammates' workload with a visible [shortened: …] marker, removed D-005 and D-007 (personal account configuration) with a note under the title, fixed the pointer to the old staged prompt plan and added a pointer from the empty build-phase section to PROMPT_LOG.md and PROMPT_LOG_AUTO.md. Searched prompts/, docs/, README and BUILD_SPEC.md for account-related terms and reported the hits without changing them. Removed the "not in the repo yet" remark from the description's draft box.
**Files changed:** prompts/design-phase-log.md (new), docs/Application-Description.md, docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ (296/296, no code changed) · lint ✔ · build ✔
**Human check:** Decided how the design-phase log is edited before publishing (22:28:55) and approved the commit (22:30:51).
**Lesson:** A verbatim log written for one audience (the team) can contain remarks that shouldn't go to another (the public repo and the examiner); read it before publishing and mark every edit so it stays honest.

### C-019 · 2026-11-26 · Joachim · Claude Code · Auto log shortened
**Prompt:** see prompts/PROMPT_LOG_AUTO.md, entry 2026-11-26 22:31:51 +02:00 (option 2).
**What the AI did:** Shortened the two auto-log lines that listed account-related terms with a visible [shortened: …] marker, added a note to the auto log's header, rechecked prompts/, docs/, README and BUILD_SPEC.md (no hits), and committed the auto log.
**Files changed:** prompts/PROMPT_LOG_AUTO.md, prompts/PROMPT_LOG.md, docs/CHANGELOG.md
**Result:** tests ✔ · lint ✔ · build ✔ (no code changed)
**Human check:** Chose to shorten the two auto-log lines rather than commit them unchanged (22:31:51).
**Lesson:** A verbatim auto log also captures the instructions about what to hide, so it needs the same check as any other file before it is published.

### C-020 · 2026-11-28 · Joachim · Claude Code · Hand-in readiness check
**Prompt:** asked with the "nolog:" prefix, so it is not in PROMPT_LOG_AUTO.md: whether anything was missing before hand-in, then "go ahead with the ones you can do".
**What the AI did:** Checked the build against the submission checklist (BUILD_SPEC 14): live site serves the current build; listed open items (README, D-009 reference, empty human checks, Jens's contribution, Damien's original prompts, PDF export, phone walkthrough, final commit and ZIP). Updated the README (currency, verified product data, data:etf, prompt files, Damien's folder and audit, disclaimer) and marked D-007 as omitted in D-009's lesson.
**Files changed:** README.md, prompts/design-phase-log.md, prompts/PROMPT_LOG.md, docs/CHANGELOG.md
**Result:** tests ✔ · lint ✔ · build ✔ (no code changed)
**Human check:** Accepted without further changes.
**Lesson:** A README written at Phase 6 goes stale quietly; check it against what changed since, not just the checklist.

### C-021 · 2026-11-28 · Joachim · Claude Code · Submission documents (team, prompts, PDF, Lighthouse)
**Prompt:** typed with the "nolog:" prefix, so not in PROMPT_LOG_AUTO.md: do points 1–7 of the readiness list (README, D-009, team contributions, human checks, Damien's original prompts, PDF export, Lighthouse) without committing; the exact team-contributions text was given in a question dialog.
**What the AI did:** Added the Team contributions section (exact text) and its README summary; filled the human checks C-002 to C-019 from PROMPT_LOG_AUTO.md only; rewrote prompts/team/damien.md with his 35 original prompts verbatim (checked by program against the .docx) plus his English summary, and updated the caveats; removed the draft box and the word "Draft"; added a Screenshots subsection; exported docs/Application-Description.pdf (A4, 12 pages, page numbers) with a scratchpad converter after npx was blocked; ran Lighthouse 12.6.1 on all six live pages, phone and desktop (all 100), re-running Results, Portfolio and Plan with the demo person seeded before each audit.
**Files changed:** README.md, docs/Application-Description.md, docs/Application-Description.pdf (new), prompts/PROMPT_LOG.md, prompts/team/damien.md
**Result:** tests ✔ (296/296) · lint ✔ · build ✔ · Lighthouse accessibility 100 (12/12)
**Human check:** Accepted without further changes.
**Lesson:** The first Lighthouse run "passed" on empty pages, because visiting Onboarding switches the app back to "My answers"; checking the stored state after each audit showed it.

### C-022 · 2026-11-28 · Joachim · Claude Code · Final submission
**Prompt:** see prompts/PROMPT_LOG_AUTO.md, entry 2026-11-28 16:54:20 +02:00 (final submission pass, submission date 14 Dec 2026).
**What the AI did:** Renamed Team/Damien to team/damien with git mv (via temporary names) and updated every path (README, docs, prompts, BUILD_SPEC, .gitignore, import script, drift test, generated file); added Original_prompts_DV.docx; checked every Markdown link, image and backticked path in README, docs/ and prompts/ case-exactly; filled the remaining human checks; set the description date to 14 Dec 2026 and regenerated the PDF (no screen had changed, so no screenshots retaken); committed, pushed, waited for the Vercel deploy and built the ZIP, then checked the ZIP's links and contents.
**Files changed:** team/damien/** (renamed from Team/Damien/**, plus Original_prompts_DV.docx), .gitignore, README.md, BUILD_SPEC.md, docs/{Application-Description.md,Application-Description.pdf,audit-damien.md,CHANGELOG.md}, prompts/{PROMPT_LOG.md,PROMPT_LOG_AUTO.md,team/damien.md}, scripts/import-etf-data.mjs, src/data/{verifiedEtfs.ts,verifiedEtfs.test.ts}
**Result:** tests ✔ · lint ✔ · build ✔
**Human check:** Specified the final submission steps and corrected the submission date to 14 Dec 2026 (16:54:20).
**Lesson:** On a case-insensitive Mac a capital-letter rename needs two git mv steps, and paths in tests and scripts must follow, or the build passes locally but breaks on a case-sensitive server.

### C-023 · 2026-11-28 · Joachim · Claude Code · Results wording fixes
**Prompt:** see prompts/PROMPT_LOG_AUTO.md, entry 2026-11-28 17:30:04 +02:00 (Results page fixes from a screenshot: €7 invested, max loss €6,500 showed "1857.14×").
**What the AI did:** Added engine helpers and used them on Results: `limitRows` (safety cap as a multiple; loss limit as money unless it binds; buffer, debt and borrowing rules "ok" / "applies" / "not limiting"), `rawEEELabel` and `modelBeforeLimitsSentence` (above 10× the model value reads "far above the 1.5× cap"), `maxLossRange` (what-if slider 0 to 0.75 × invested, at least 500) and `crashCost` with its sentence, and "about the same risk" at exactly 1.00×. Onboarding Q3 asks "Did you mean …?" for amounts above 0 and below 100. Retook the two Results screenshots and regenerated the description PDF.
**Files changed:** src/engine/{explain,risk,index}.ts, src/engine/resultsDisplay.test.ts (new), src/pages/{Results,Onboarding}.tsx, src/pages/pages.test.tsx, docs/screenshots/{desktop,mobile}-results-sofie.png, docs/Application-Description.pdf, docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ (309/309) · lint ✔ · build ✔
**Human check:** Reported the problem with a screenshot and specified the fixes (2026-11-28 17:30:04 +02:00).
**Lesson:** A formula that is fine for realistic inputs (raw = … / F) explodes for tiny ones; display rules need limits as well as the maths.

### C-024 · 2026-11-28 · Joachim · Claude Code · Q16 rework (spec v1.6)
**Prompt:** see prompts/PROMPT_LOG_AUTO.md, entry 2026-11-28 17:47:11 +02:00 (rework Q16, fix the "passed" bug, update BUILD_SPEC 7.2 and 16).
**What the AI did:** Fixed the bug: the three knowledge-check answers are now saved in the profile store (shown again in the radios) and "Knowledge check passed" is derived from them, so it shows only when all three are answered and right; a v2 saved state with "passed" but no answers is migrated to "ask again". Added the skip rule (target with the borrowing rule G3 left pending ≤ 1.0× → Q16 skipped, counter "of 15", Q15 leads to the review) using the existing targetEEE option, and the gating question Yes / No / Not sure with its three paths; "No" explains "Capped at 1.0× because you chose not to borrow." Added the ESMA sentence to the Why-we-ask text. No engine maths changed (only explanation wording); section 9 tests unchanged. No existing screenshot shows Q16, so none retaken; checked the new screen at 375 and 1280 px.
**Files changed:** src/store/{profileStore,hooks}.ts, src/pages/{Onboarding,Results}.tsx, src/engine/explain.ts, src/content/whyWeAsk.ts, src/pages/pages.test.tsx, src/store/stores.test.ts, BUILD_SPEC.md (v1.6: 7.2, 16), docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ (318/318) · lint ✔ · build ✔
**Human check:** Reported the "passed" bug and specified the new Q16 flow (2026-11-28 17:47:11 +02:00).
**Lesson:** A status derived from stored answers can't drift from what the user sees; a separately stored "passed" flag did.

### C-025 · 2026-11-28 · Joachim · Claude Code · Sticky header
**Prompt:** see prompts/PROMPT_LOG_AUTO.md, entry 2026-11-28 17:53:42 +02:00 ("make header sticky for scrolls").
**What the AI did:** Made the main header and the onboarding top bar sticky (top 0, translucent background with blur, above page content). Moved the onboarding side panel's sticky offset below the header and added a global scroll-padding so anchor jumps (Landing "Try a demo person", Method section links) land below it. Checked in headless Chrome at 375 and 1280 px: the header stays at the top after scrolling on Landing, Results, Method and Onboarding, and nothing scrolls sideways.
**Files changed:** src/components/Nav.tsx, src/pages/{Onboarding,Landing,Method}.tsx, src/index.css, docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ (318/318) · lint ✔ · build ✔
**Human check:** Asked for the sticky header (2026-11-28 17:53:42 +02:00).
**Lesson:** A sticky header changes every anchor and sticky panel below it; measure the header in the browser instead of guessing the offsets.

### C-026 · 2026-11-28 · Joachim · Claude Code · Plan page redesign (spec v1.7)
**Prompt:** see prompts/PROMPT_LOG_AUTO.md, entry 2026-11-28 18:03:21 +02:00 (implement docs/plan-page-redesign.md: engine, Plan page, Method section, description paragraph, BUILD_SPEC section 19, screenshots, commit and push, report Mads's and Jonas's 10-year numbers).
**What the AI did:** Planned (approved; the user chose one combined commit with the uncommitted C-023–C-025 work and the label v1.7, because v1.5 was already taken). Wrote tests first, then `src/engine/projection.ts` (portfolioParams, seeded mulberry32 + Box–Muller log-normal paths, p10/p50/p90, odds, oneYearRange using the existing stressLoss) and `src/engine/planView.ts` (texts and bar segments). Rebuilt the Plan page in the section 19 order with a Recharts fan chart and hatched "borrowed" bars; added the Method "Projections" section and new assumption notes. Headless-Chrome check at 375/1280 px for all personas and the gate state found sideways scroll at 375 px from the hidden radio inputs in the horizon chips (fixed with `relative`); Lighthouse 12.8.2 on Plan flagged an aria-label that didn't match the visible text (removed; 100 with no failing audits). Retook the Plan and Method screenshots and regenerated the description PDF with a scratchpad converter.
**Files changed:** src/engine/{assumptions,projection (new),planView (new),explain,index}.ts, src/engine/{projection,planView}.test.ts (new), src/components/{FanChart,OwnBars}.tsx (new), src/pages/{Plan,Method}.tsx, src/pages/pages.test.tsx, src/content/assumptionNotes.ts, src/index.css, BUILD_SPEC.md (v1.7, section 19), docs/plan-page-redesign.md, docs/Application-Description.{md,pdf}, docs/screenshots/{desktop-plan-sofie,mobile-plan-gates,desktop-method}.png, README.md, docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ (342/342) · lint ✔ · build ✔
**Human check:** Wrote the redesign spec and chose the combined commit and the v1.7 label (2026-11-28 18:03:21).
**Lesson:** A simulated projection needs a fixed seed to be testable and honest: the same numbers on every visit, and tests can pin the median against the analytic formula.

### C-027 · 2026-12-08 · Joachim · Claude Code · Final polish (spec 19.6)
**Prompt:** see prompts/PROMPT_LOG_AUTO.md, entry 2026-12-08 10:30:42 +02:00 (six fixes from a live-site review: ticker placeholder, what-if slider range, landing tiles, onboarding panel before Q3–Q5, 1-in-10 bad year and rare-crash row, chart bands and scale).
**What the AI did:** Engine first, with tests: `maxLossRange(F, current)` includes the stored value; `estimateReady` (Q3–Q5); `oneYearRange` gets the one-year p10 (`bad`) and keeps the stress test as `crash`; projections add p25/p75; `chartScale` (y-axis to 1.08 × the plan's p75, comparison likely value and paid-in, with the clipped p90) and `niceTicks`. UI: product cards and holdings without the ticker placeholder; landing tiles wrap and scale with container units; onboarding panel and phone bar show "—" until Q3–Q5; good/bad-year tab with the new tile and crash row; two-band fan chart with a "↑" note. Updated the Method text, description, README and BUILD_SPEC 19.6. Measured the landing tiles in three currencies at seven widths (overflow at 375 and 1024–1280 px before, none after) and checked 12 page states at 375, 800 and 1280 px (no sideways scroll, no console errors). One page test had to change: Jonas's current 1-in-10 bad year (−€5,569) is above his €5,000 limit, so it is correctly red too. Retook all 11 screenshots (the old onboarding ones showed a default-based 1.50×), regenerated the PDF and re-ran Lighthouse (100 on five pages, phone and desktop). The scratchpad had been cleared, so the browser and PDF scripts were rewritten.
**Files changed:** src/engine/{risk,defaults,projection,planView,index}.ts, src/engine/{projection,planView,defaults,resultsDisplay}.test.ts, src/components/{ProductCard,FanChart}.tsx, src/pages/{Landing,Onboarding,Results,Portfolio,Plan,Method}.tsx, src/pages/pages.test.tsx, BUILD_SPEC.md (19.6), README.md, docs/Application-Description.{md,pdf}, docs/screenshots/*.png (11), docs/CHANGELOG.md, prompts/PROMPT_LOG.md
**Result:** tests ✔ (353/353) · lint ✔ · build ✔
**Human check:** Reviewed the live site and listed the six fixes (2026-12-08 10:30:42).
**Lesson:** A hand-computed expected value can be wrong too: when a test disagrees with the engine, recompute both sides before changing either (the one-year p10 is −14.0%, not −13.6%).

### C-028 · 2026-12-08 · Joachim · Claude Code · Final submission
**Prompt:** see prompts/PROMPT_LOG_AUTO.md, entries 2026-12-08 10:55:59 and 10:56:42 +02:00 (move design-phase-log-additions.md into prompts/; the first try found no file in Downloads) and 10:58:00 +02:00 (final submission steps 1–6).
**What the AI did:** Moved the additions file in, then merged D-024 to D-027 into prompts/design-phase-log.md before "Build phase (Claude Code)" and removed the additions file. Verified lowercase team/damien (Original_prompts_DV.docx tracked, 10 factsheet PDFs ignored) and checked 95 links, images and backticked paths in README, docs/ and prompts/ case-exactly (all real links resolve; short names resolve in the folder their sentence names). All 27 human-check lines were already filled. Set the description date to 8 Dec 2026 and regenerated the PDF. Committed, pushed, waited for the Vercel deploy, built the ZIP and checked its links and contents.
**Files changed:** prompts/design-phase-log.md, prompts/design-phase-log-additions.md (removed), prompts/PROMPT_LOG.md, prompts/PROMPT_LOG_AUTO.md, docs/Application-Description.{md,pdf}, docs/CHANGELOG.md
**Result:** tests ✔ (353/353) · lint ✔ · build ✔
**Human check:** Downloaded the design-phase additions and specified the final submission steps (2026-12-08 10:58:00).
**Lesson:** A command that refers to a file still downloading fails silently from the user's side; check the source exists before moving and say what was found.
