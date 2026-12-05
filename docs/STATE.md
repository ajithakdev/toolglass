# Toolglass working state

Last updated: 2026-11-10, on `main` at `a2bd9e2` (v1.2.0 released and live).

Update this file at the end of each work session. Keep it short. Delete entries once they are done and merged.

## Handoff, 2026-11-10

v1.2.0 is out: #199 squash-merged, tagged, GitHub release created, and the tag deploy succeeded (the live bundle matches the local build). It also carried the 1.1.2 fixes, since that release never went out. Lint has 0 errors (1 old warning in `curl-to-fetch/parts.tsx`), the build passes, and all 274 tests in 50 files pass.

#201 (User-Agent Parser by Dtzul04) merged 2026-11-10 after my fixes (preload via `lazyTool`, Copy as JSON, link-preview bots). It ships in the next Sunday release.

Plan file: `~/.claude/plans/i-have-couple-of-melodic-cascade.md` (it-tools analysis, tool gap list Tier A/B/C).

Also merged 2026-11-10: #204 (Ko-fi and UPI `ajithakdev@sbi` on About), #205 (README Support section, QR regenerated from a known UPI payload), #207 and #209 (all November dependency bumps incl. js-yaml 5; replaced Dependabot #202, #203, #206, #210), #208 (serialize-javascript). No PRs open. `@vitejs/plugin-react` 6.2.1 is held back (needs Babel 8). All of this shipped in v1.3.0 (released early on 2026-11-10 at the owner's request), together with the Docker image (#211) and the SEO title fix.

**The plan from here is `docs/NEXT.md`** (growth first: Search Console, launch posts, then PDF tools, PWA, Docker). Read it before starting work.

Next, in order:
1. Search Console: sitemap submit and indexing requests (the `ajithakdev.com` Domain property already exists). Next release follows the normal Sunday schedule.
2. Roadmap: PR 4 platform (`npm run new-tool`, file in/download primitives, test per tool), then Tier A tools, PWA offline (#191), Docker self-host plus BASE_PATH.

Open checks and known leftovers:
- 3D hero scene in its fixed 340px box not seen rendered (headless Chromium can't draw it); check in a real browser.
- About sticky left column is about 700px tall; may clip on desktop windows under about 760px high.
- Sticker board red text in dark mode: contrast not computed.
- API Tester mobile cURL placeholder is cut off.

Working rules for agents: Opus plans, Sonnet codes, one agent at a time, agents work in the main folder on the branch (no worktrees), plan stays in the plan file, not chat.

## Older notes

Redesign, per `docs/PLAN.md`. Site live at https://toolglass.ajithakdev.com with 41 tools.

- Done: Phases 0 to 3, Phase 4 wave 1 (#129) and wave 2 (#130). v1.1.0 released 2026-10-21.
- Next session, in this order:
  1. Phase 5 first: bundle size (main JS is about 157 KB gzip against a 100 KB target; the catalog and framer-motion are the suspects), Playwright E2E (#66), Node 20/22 CI and Lighthouse budget (#67), CHANGELOG (#75).
  2. Phase 4 wave 3 (issues labelled `wave-3`). X.509 (#80) and token counter (#63) are the heavy ones.
  3. Small UX: #34 shortcut help modal, #43 copy-last-output shortcut, #68 command palette a11y.
- Partly done, left open on purpose: #58 (diff: side-by-side and JSON mode), #79 (images: batch and before/after slider), #77 (SQL dialects). PDF merge/split is #128 and needs a `pdf-lib` decision.
- Dependencies added with owner approval: `js-yaml` 4.1.0, `smol-toml` 1.9.0 (YAML/TOML tool chunk only). JSON schema validation and the SQL formatter are built in.
- Page container widened from 1200px to 1600px (#129). The API tester and timestamp layouts were not checked at that width.
- Owner saw no home animations in their browser; screenshots match the reduced-motion and no-WebGL fallbacks (likely the Flatpak browser on Wayland). Waiting on their console check.
- Follow-ups: file hashing caps at 1 GB (WebCrypto can't stream SHA-1/2); TypeScript held at 6.x in `dependabot.yml` until typescript-eslint supports 7.
- No bot review on PRs (Devin trial expired). agy cannot test in a browser headless; manual or local headless Chromium checks only.

## Last session

- 2026-10-27: #150 merged (no PRs open). Issue triage: assigned #138 to Dtzul04 (cron part already done in #147); rewrote #67 (Lighthouse budget only) and #143; opened #151 (tests for untested tools). Researched paid/upload-only tools people want free (PDF, images, device checks, calculators) and opened #152-#195 with new labels `wave-4` (everyday, Web APIs only), `needs-dependency`, `aggregator`, `platform`. Suggested order: `wave-4` good first issues, then #191 (PWA, a PLAN goal), then the `pdf-lib` decision (#128 covers #152-#155). Release v1.1.2 still pending.
- 2026-10-24 (later): Merged #147-#149. #150 open: Markdown remote images + CSP (#142), plus owner-requested UI pass (1200px container, smaller desktop headings, scrollbar-gutter fix, pulsing status dot, glass plate fix, no poster flash on return to Home). Next: owner merges #150, then release v1.1.2 (first tag deploy). Then #145, #143, #138, Phase 5 (#66, #67), wave-3 tools.
- 2026-10-24: Merged #136. Opened #147 (cron, clear-data, deploy-cancel fixes), #148 (deploy only on release tags; weekly Sunday release), #149 (upfront JS 161 to 131 KB gzip). All green, waiting for the owner's merge. After merging, release v1.1.2 (it also tests the tag deploy).
- 2026-10-24: Merged contributor PR #146 (Color tool aria-labels, closes #140), added changelog line.
- 2026-10-22: Issue triage. Closed #58, #75, #77, #79 (already shipped). Commented on #67 (drop the Node matrix, keep the Lighthouse budget). Opened #136 for #68 (palette a11y). Filed #137-#145 from a repo scan: cron bugs, clear-data keys, Markdown remote images and CSP, bundle size, docs drift, CI cancel on main.
- 2026-10-21 (later): Shipped wave 1 (#129, 9 tools plus 1600px layout) and wave 2 (#130, 12 tools), released v1.1.0.
- 2026-10-21: Merged #127 (end of Phase 3). Triaged all open issues: closed done or duplicate ones (#22, #26, #29-#32, #35, #36, #41, #57, #69), added `wave-2`, `wave-3`, `phase-5`, `later` labels, posted updated file pointers on tool issues, opened #128 for PDF. Devin review trial expired, so PRs get no bot review now.
- 2026-10-20: Merged #118 to #120 and #122 to #124 (Devin review fixed on each). #120 replaced dependabot #116 (TypeScript 7 broke `npm ci`). Issue templates are now forms (#124).
- 2026-10-18: Merged #93, #94, #106-#109, #112-#115 after Devin review fixes; closed #92. Ruleset on `main` now needs 0 approvals (PR + `verify` still required). Custom domain live with HTTPS. Phase 1 design system built.
- 2026-10-17 (Phase 0): `catalog.ts` + slimmed `registry.tsx`, `seo.ts` and the build plugin, `BrowserRouter` with legacy hash redirect, CNAME, Auto/Light/Dark theme store.

## Open pull requests (checked 2026-10-22)

- #136 `fix/palette-a11y` (closes #68): CI green, waiting for the owner to approve the merge.

Refresh with `gh pr list` and `gh issue list`. Most open issues are `new tool` requests, mapped to waves in `docs/PLAN.md` Phase 4.

## Known issues

See `docs/KNOWN-ISSUES.md`.

## feat/tool-guides (2026-12-05)

How-to steps and FAQ on every tool page, to fix the Search Console "Soft 404" on tool pages. /tools/qr went from about 726 to 1915 characters of rendered text. After the v1.4.0 release: request indexing for the tool pages in Search Console (owner).
