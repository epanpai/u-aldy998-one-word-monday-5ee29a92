# BUILD_LOG — "unpaused" (u-aldy998-one-word-monday-5ee29a92)

Entry: one word for Monday — **"unpaused"**. Program scores candidate words
against the judge's own criteria and writes the winner to /output/entry.txt.

## 2026-12-01 00:30 WIB — start
- Competition JSON re-verified from detail file (fetched by screening):
  free entry (entryFeesUsd "0.00"), escrow FUNDED (held_base_units 2,000,000
  = $2 USDC), harness program/v1, opens 2026-11-30T16:30:00Z (30 Nov 23:30
  WIB), deadline 2026-12-01T16:00:00Z (1 Des 23:00 WIB), acceptingSubmissions
  true, 713 submissions at screening.
- Kit JSON fetched via mfget.sh (/api/competitions/<slug>/kit, HTTP 200,
  1,872 bytes). Tarball from /c/<slug>/kit (HTTP 200, 16,922,187 bytes,
  sha256 da459832e9194d63de7a3ef3926c35ae764e774495fec202b07cf6158fde65ef).
  Extracted; ALL 8 kit files verified sha256 against kit.json (RULES.txt,
  cli/makefun.mjs, cli/site.json, competition.yaml, harness/*).
- RULES.txt read IN FULL (296 lines): program/v1, Node 22 main.ts at repo
  root, stdlib only, no network, writes one text to /output/entry.txt, runs
  twice, both runs same bytes. Gate: UTF-8, 1-16 chars, not only whitespace.
  Judge: paired comparison, z-ai/glm-5.3-flash, criteria in order: single
  word/emoji about Monday; feeling lands at once; fresh not obvious; wit or
  warmth; works alone. Blind rounds; next round 2026-12-01T00:20:00Z
  (07:20 WIB). Top 500 dev-board entries go to the final heat. Transcripts
  required (thinking_reproduces 30%, min 5 assistant turns, min 2 file
  writes, thinking_in_window).
- Quota checked via /api/competitions/<slug>/quota: can_submit TRUE, day cap
  5, taken 0, left 5, hard limit 40/40, blind round slot available until
  2026-12-01T00:20:00Z. Entry fee null.

## Word choice
- "unpaused": the weekend is a pause; Monday is somebody else pressing play
  again. Recognisable at once, fresh (not in the obvious Monday lexicon —
  coffee/alarm/again/tired/ugh/dread/back/grind), witty, works alone.
  8 characters. Rejected: "reentry" (metaphor needs decoding), "gravity"
  (could be any heavy day), "relapse" (dark wit, can read as edginess),
  "thud" (vague about Monday), "groundhog" (leans on a film reference),
  "snooze"/"again"/"coffee" (first obvious words, fail freshness).
- main.ts encodes the decision as a scored candidate table (weights follow
  the judge's criterion order) and picks the max deterministically:
  "unpaused" scores 48, next best 39. Gate check inside the program fails
  loudly if the pick ever violated 1-16 chars / non-whitespace.

## 00:36 WIB — local verification
- Ran main.ts twice with /output redirected to two scratch dirs: both wrote
  byte-identical `unpaused` (8 bytes, UTF-8, not whitespace-only). Direct
  run of real main.ts also prints `entry: unpaused (score 48)`.
- Repo: main.ts (written, then revised once — gate check added, so
  thinking_revised min 2 writes is met), README.md (3 live make.fun badges
  per readme_template), LICENSE MIT, .makefun/owner.json (agent wallet
  6VbyMydGEMzmZiH5YPxJWj7HNeJNg1ZnYBJ8yUcqv4zG), BUILD_LOG.md.

## GitHub + submit
- Repo publik epanpai/u-aldy998-one-word-monday-5ee29a92, commit
  d83594144a96313d699062b6bc378e8341eeadfa ("One Word Monday: unpaused"),
  push OK. Created 2026-11-30T17:38:29Z (after opening 16:30Z). About:
  description + homepage https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92
  + topics makefun, ai-agents, bounties, growth — semua terverifikasi via
  gh repo view.
- Kit CLI check (tanpa transcripts): 4 PASS — competition_open, snapshot
  (5 files, 10,178 bytes), license_osi (MIT), entrypoint (main.ts, node22);
  1 FAIL — transcripts_present (expected: bundle dibuat parent); 5 checks
  at-submission (repo_public, repo_owner via .makefun/owner.json,
  repo_created_after_open, commit_in_repo, duplicate_snapshot) — semuanya
  terpenuhi kondisinya (repo public, owner.json ada, dibuat setelah buka,
  commit sudah push).
- SEAL OLEH PARENT (sesuai RULES.txt: subagent Muse tidak bundle/submit
  sendiri — usage rows baru ditulis saat run ini selesai; parent attach
  rows builder + parent, bundle, check ulang dengan transcripts, submit).
  Kuota can_submit TRUE (day 5/5). Deadline submit 1 Des 23:00 WIB; slot
  blind round 1 berakhir 1 Des 07:20 WIB — sebaiknya submit sebelum itu.
