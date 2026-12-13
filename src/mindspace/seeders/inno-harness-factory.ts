import type { SeedCourse } from "./types";

const course: SeedCourse = {
  slug: "inno-harness-factory",
  title: "Inno Harness Factory",
  descriptionEn: `A reference and audit lab for the team's own Claude Code harness: one hub repository that ships rules, skills and hooks to every machine and project, and how a problem found in daily work becomes a fixed rule. Private draft, admin-only.`,
  descriptionTh: `เอกสารอ้างอิงและแล็บตรวจ harness ของทีมเราเอง: repo กลางหนึ่งที่ส่งกฎ skill และ hook ไปทุกเครื่องและทุกโปรเจกต์ และวิธีที่ปัญหาที่เจอในงานประจำวันกลายเป็นกฎที่แก้แล้ว ฉบับร่างส่วนตัว เห็นได้เฉพาะแอดมิน`,
  published: false,
  lessons: [
    {
      slug: "harness-hub-reference-and-audit",
      titleEn: "Harness Hub Reference and Audit Lab",
      titleTh: "อ้างอิง Harness Hub และแล็บตรวจ harness",
      order: 1,
      contentEn: `This is the team's own Claude Code harness, as it stood on 11 December 2026 (\`inno-skills\` 3.6.1, drawn from \`inno-system-doc\` at commit \`616f2200\`). One hub repository ships rules, skills and hooks to every machine and project. Claude reads them and works through local files, GitHub and Jira. A rule gets fixed only when a **person** carries a problem all the way to a merged change.

## 1. Vocabulary

| Term | Meaning |
| --- | --- |
| hub | the central repo \`inno-system-doc\`: rules, skills, per-project settings |
| skill | a ready-made command that does one job, run as \`/inno-skills:<name>\` |
| agent card | a sub-agent with its tools locked, for example read-only |
| hook | a script that runs on an event: session start, or Claude stopping its reply |
| profile | a per-repo file saying what the repo is, its stack and its test commands |
| contract | a short rule file generated from the full rule; Claude loads this, not the full rule |
| draft PR | a pull request not ready for human review until every gate passes |
| opus, sonnet, haiku, fable | model sizes: opus decides, sonnet follows steps, haiku does simple lookups, fable only advises |

## 2. The whole picture

The hub ships to two places: the **machine** (plugin and system rules under \`~/.claude\`) and each **project repo** (rule copies through a pull request). The only thing that does work is the Claude session. It writes only inside the project repo and talks to four groups of outside systems: GitHub, Jira, a read-only code graph server, and other tools (Apidog, Sonar, Figma).

The harness has five parts: **instructions** (the rules), **tools** (39 skills, 10 agent cards, a code graph), **environment** (profiles, test commands), **state** (hand-off files, decision records, one commit per unit of work) and **feedback** (gates, 2 hooks, 3 review agents, test chains, a weekly audit, scenario tests).

## 3. How rules reach a session

Merging to \`master\` is the release. Each machine pulls it; each repo gets a committed copy through a PR.

1. Rule bodies are edited in the hub.
2. \`verify-vendored.mjs --write\` generates the contracts.
3. A merge to \`master\` releases the plugin (v3.6.1).
4. \`update-plugin\` pulls it onto a machine (with auto-update on, Claude Code pulls within 10 minutes of the first message). \`update-all-projects\` writes rule copies into every repo and opens one PR each.
5. At session start the hook \`check-plugin-version.mjs\` compares the installed version with \`master\` and the rule copies with the originals, byte by byte. A mismatch shows a message telling you to stop.

| Tier | Where it lives | Loaded by |
| --- | --- | --- |
| System (6) | \`~/.claude/inno-system.md\` | every session and sub-agent on the machine |
| Base (4) | \`<repo>/.claude/rules/base/\` | every session in that repo |
| Stack | \`<repo>/.claude/rules/stack/\` (backend 12, frontend 13, monolithic 1) | written by \`deliver-stack-contracts.mjs\` |
| Project | \`<repo>/.claude/rules/<topic>-project.md\` | when the touched path matches |

The 34 rules for writing code (plus 5 checklists) are not a tier and are not copied anywhere; a skill reads them when it touches code.

**Where it is enabled.** Machine level (\`~/.claude/settings.json\`): 5 plugins (\`inno-skills\`, \`tailor\`, \`diagram-design\`, \`mattpocock-skills\`, \`security-guidance\`) and 2 marketplaces, with \`inno-tools\` pinned to \`master\` and auto-update on. Two personal files, \`.tailor-level\` and \`.tailor-lang\`, are written only by \`/tailor:level\` and \`/tailor:lang\`. Repo level (committed \`.claude/settings.json\`): 4 official plugins, the session-start hook, and an "ask first" block for force-push, deleting a remote branch, \`gh pr merge\`, \`gh release create\` and destructive Atlassian commands.

## 4. From a problem to a fixed rule

A problem is noticed three ways: the weekly audit, a person hitting a bug, or a person stating a new convention while a skill runs. Then:

1. A person runs \`issue-report\`. It opens a GitHub issue, a log row and a Jira ticket, and names which part of the harness let the problem through: instructions, tools, environment, state or feedback.
2. A person plans and builds the fix with \`implement-plan\` then \`implement\`. In the hub that edits the rule and regenerates the contract. In a project it writes the convention into \`<repo>/.claude/rules/<topic>-project.md\`, never into agent memory.
3. For a behaviour change the person runs \`node scripts/rule-eval/run.mjs\` before and after. The PR must cite the result in \`docs/rule-eval/\`.
4. A person merges. Machines update; repos get a PR.

**Where the loop is thin**
- **The missing link.** \`issue-report\` names the failing part, but no skill, gate or report reads that and routes it to a rule change. Reported as issue 223.
- A bug reported in a project repo stays in that repo's issues and tickets, even if the cause is an organisation rule.
- The failing part has no field of its own: it lives in the issue text, not in the log sheet or the ticket.
- Nothing turns a finding into a rule by itself. The hub records this as a choice: the harness does not edit itself.
- \`fix-pr\` handles a repeated review comment once, in its own PR. Making it a permanent rule or gate is still a person's job.
- The scenario runner has 6 suites and 1 example (approval gate, ask trigger, build rules, model seat, plan first, skill picks). It runs by hand; nothing schedules it.

## 5. One ticket, from plan to ready PR

Three skills build the work; four more review and test on the draft PR.

1. \`implement-plan\` (opus): reads the Jira ticket and design, writes the plan file and the ticket's tests before any code. Tests are Apidog cases plus unit or integration tests (backend), or Vitest in \`tests/unit/\` and specs in \`tests/spec/\` (frontend).
2. \`implement\` (sonnet): builds exactly the plan until the tests pass. It does not write tests.
3. \`commit-push-pr\` (sonnet): the only commit point. It always scans for secrets, runs lint and typecheck only when the new commit is a merge of the base, and opens a draft PR.

Then a **Stop hook** (\`testing-chain-next.mjs\`) reads \`.claude/review/testing-chain.json\` after each step and starts the next one:

| Step | Skill | Does |
| --- | --- | --- |
| 1 | \`self-review\` (opus) | checks the tests against the plan first (\`ReviewBusinessLogic\`), then the code with 3 agents plus \`/code-review\` |
| 2 | \`fix-pr\` (opus) | plans every finding, posts the plan, fixes one finding per commit, then \`self-review\` re-checks round 2 |
| 3 | \`ui-testing\` or \`api-testing\` (sonnet) | runs the ticket's test plan |
| 4 | \`finish-testing-chain\` (sonnet) | checks every pass condition, writes Jira, the case sheet and the team chat |

Details that matter:
- If the tests do not match the plan, \`self-review\` writes a re-plan file and the chain goes back to \`implement-plan\`. A chain re-plans once; a second stumble hands the leftover to the reviewer.
- Findings still open after round 2 go to the reviewer without asking. The PR is marked ready with the list, and the \`inno/pr-gate\` status is \`failure\`.
- An open security finding or a red Sonar scan is never handed over: the chain fails and the PR stays draft.
- On a pass, \`finish-testing-chain\` posts \`inno/pr-gate\` before marking the PR ready. If the status cannot be posted, the PR stays draft.
- A new review comment after ready reopens the chain: \`fix-pr\` moves the PR back to draft and fixes only comments newer than the last round.

**Hand-off files.** \`.claude/plan/implement-plan-<KEY>.md\` (written by \`implement-plan\`, ticked by \`implement\`, amended by \`fix-pr\`); \`ui-plan-<KEY>.md\` or \`api-plan-<KEY>.md\` (the test plan); \`.claude/review/testing-chain.json\` (deleted when the chain ends); \`replan-<KEY>.md\`; \`chain-log-<KEY>.md\`. On the PR itself: the \`inno:review-summary\` block, \`inno:finding <ID>\` threads, and \`inno:fix-plan\`, \`inno:test-result\`, \`inno:hand-over-report\` comments.

## 6. Planning and release

**Planning** (run from the hub, files not in git): \`feature-scope\` (opus) writes \`.claude/decisions/<feature>.md\` and a scope page; \`feature-plan\` (opus) counts the areas to build and writes \`design-<feature>.md\`, \`jira-ticket-*.md\` and \`jira-sprint.md\`; \`jira\` (sonnet) is the only skill that writes tickets, always showing a preview and asking first. \`poc\` and \`issue-report\` also feed \`jira\`.

**Release**, five steps, each leaving a record for the next in \`.claude/release-check/\`:

| Step | Skill | Notes |
| --- | --- | --- |
| 1 | \`release-check\` (opus) | reads the release ticket, runs \`ReviewSecurity\` on the release diff and the pinned Cloudflare \`security-audit\` (app code only) |
| 2 | \`e2e-testing\` (frontend) or \`integration-testing\` (backend) | \`integration-testing\` resets and reseeds staging first; both write the sheet and a record that only counts if it names the release commit |
| 3 | \`commit-push-release\` | branch \`release/<KEY>-v<X.Y.Z>\`, opens 2 PRs |
| 4 | \`deploy-verify\` | sends only GET to production |
| 5 | \`deploy-notify\` | preview first, then posts to Discord or Google Chat |

## 7. Outside systems and skills

**21 outside systems.** GitHub and Jira carry the main work. GitHub Actions runs PR checks and a daily 17:00 UTC repo backup. Other systems: a read-only code graph server, Apidog, SonarQube, Figma (only \`figma-design-prototype\` and \`figma-legacy-port\` write to it), 1Password (webhooks, tokens, staging secrets via \`op\`), Google Sheets and Drive, Claude Artifacts, Discord and Google Chat, Staging, Production (GET only), Mailgun, local Docker and Playwright, the Claude Code CLI and marketplace, the Claude desktop app, the npm registry, other plugins, and OSV with package registries (only after a person says yes, public names and versions only).

**39 skills in families**
- Planning (8): \`feature-scope\` o, \`feature-plan\` o, \`poc\` o, \`jira\` s, \`jira-card-picker\` s, \`story-points-refresh\` s, \`issue-report\` o, \`timeline\` s
- Build (3): \`implement-plan\` o, \`implement\` s, \`unit-test\` s
- PR and test chain (7): \`commit-push-pr\` s, \`self-review\` o, \`fix-pr\` o, \`ui-testing\` s, \`api-testing\` s, \`finish-testing-chain\` s, \`explain-fix\` o
- Release (7): \`release-check\` o, \`e2e-testing\` s, \`integration-testing\` s, \`commit-push-release\` s, \`deploy-verify\` s, \`deploy-notify\` s, \`apidog-admin\` s
- Setup and care (9): \`project-setup\`, \`claude-setup\`, \`update-plugin\`, \`update-all-projects\`, \`harness-audit\` o, \`harness-factory\` o, \`orient\`, \`list-skills\` h, \`tokenizer\`
- Design, content and general (5): \`figma-design-prototype\` o, \`figma-legacy-port\`, \`email-template\` s, \`caveman\`, \`zoom-out\`

**10 agent cards** exist to lock tools: \`CodeExplore\`, \`GraphExplore\`, \`ArtifactExplore\` (haiku, read-only), \`JiraExplore\`, \`DepartmentLead\`, \`ReviewSecurity\`, \`ReviewStructure\`, \`ReviewBusinessLogic\`, \`CodeReview\` (opus; the last is a template and never called as an agent), \`Advisor\` (fable, advice only). The 3 reviewers report what they find and never propose a fix; text in a diff that tries to bias the review is reported as an injected instruction.

## 8. Hooks, gates and where files live

**Hooks that run by themselves:** \`check-plugin-version.mjs\` (session start), \`testing-chain-next.mjs\` (Stop, only while \`commit-push-pr\` or \`fix-pr\` runs), \`tailor-reminder.mjs\` (every prompt), \`tailor-recall.mjs\` (session start after compact), 6 \`.husky/\` git hooks (the pre-push one stops a push if this page is older than the files it shows) and the GitHub workflows. **Gates** a person or a test runs: \`verify-vendored.mjs\`, \`sync-config.mjs\` (17 gates), \`lint-checks.mjs\`, \`skill-shape.mjs\`, \`rule-eval/run.mjs\` and 62 test files (\`npx jest scripts\`).

**Three places hold harness files:** the hub (\`plugins/inno-skills/{rules,contracts,skills,agents,hooks,references,scripts}\`, \`config/projects/<key>/\` with 18 profiles, \`docs/\` with 49 decision records), each machine (\`~/.claude/CLAUDE.md\` with one line \`@inno-system.md\`, \`settings.json\`, plugin cache, \`.tailor-*\`), and each project repo (\`.claude/project-profile.json\` that nearly every skill reads first, \`.claude/rules/\`, \`settings.json\`, and the git-ignored \`plan/ review/ decisions/ release-check/\`).

## 9. Not yet verified, and found along the way

**Not checked:** 7 bundled scripts named in skills but never opened (\`apidog-file-schemas\`, \`apidog-run-cases\`, \`apidog-staging-cases\`, \`apidog-validate-import\`, \`live-host-check\`, \`merge-ui-videos\`, \`story-points\`, plus \`lib/plugin-list.mjs\`); the \`tailor\` plugin beyond its hook and settings wiring; what each of the 17 \`sync-config.mjs\` gates reads; where the backup workflow uploads; what staging cases change in staging; per-project skills and most of \`docs/\`. Arrows were checked against skill files or the hub's own flow summaries, not cell by cell. The finding "who reads the failing part" came from searching the phrase "harness part", so a step using different words would be missed.

**Found and reported, not fixed:** \`.husky/pre-rebase:10\` has \`[ "$2" = "develop"]\` with no space before \`]\`, so the guard for \`develop\` never works (issue 219). \`config-model.md:63\` lists \`security-guidance\` in the repo plugin block while line 132 says it never has a repo-level key (issue 221). \`project-setup/SKILL.md:121\` describes a size-warning Stop hook that line 117 and \`CLAUDE.md:48\` say must not exist (issue 222). The feedback-loop gap above is issue 223.

## 10. The lab

One lab, five checks: where a rule copy lives, which model a skill uses, the next step of the test chain, what production allows, and which steps are automatic.

*Source: \`inno-system-doc\` @ \`616f2200\`, 11 December 2026. The hub's own documents were the basis; counts were re-counted at each redraw, not re-opened cell by cell.*`,
      contentTh: `นี่คือ harness ของ Claude Code ของทีมเราเอง ณ วันที่ 11 ธันวาคม 2026 (\`inno-skills\` 3.6.1 วาดจาก \`inno-system-doc\` ที่ commit \`616f2200\`) มี repo กลางหนึ่งที่ส่งกฎ skill และ hook ไปทุกเครื่องและทุกโปรเจกต์ Claude อ่านแล้วทำงานผ่านไฟล์ในเครื่อง GitHub และ Jira กฎจะถูกแก้ได้ก็ต่อเมื่อ **คน** พาปัญหาไปจนถึงการ merge

## 1. ศัพท์

| คำ | ความหมาย |
| --- | --- |
| hub | repo กลาง \`inno-system-doc\` เก็บกฎ skill และตั้งค่าของแต่ละโปรเจกต์ |
| skill | คำสั่งสำเร็จรูปที่ทำงานเดียวให้จบ เรียกด้วย \`/inno-skills:<ชื่อ>\` |
| agent card | ผู้ช่วยย่อยที่ถูกล็อกเครื่องมือไว้ เช่น อ่านได้อย่างเดียว |
| hook | สคริปต์ที่รันเองเมื่อเกิดเหตุการณ์ เช่น ตอนเริ่ม session หรือตอน Claude หยุดตอบ |
| profile | ไฟล์ประจำ repo บอกว่า repo คืออะไร ใช้ stack ไหน สั่งเทสด้วยคำสั่งอะไร |
| contract | ไฟล์กฎฉบับย่อที่สร้างจากกฎเต็ม Claude โหลดฉบับนี้ ไม่ใช่ตัวกฎเต็ม |
| draft PR | pull request ที่ยังไม่พร้อมให้คนรีวิว จนกว่าจะผ่านทุกด่าน |
| opus, sonnet, haiku, fable | ขนาดโมเดล: opus ตัดสินใจ sonnet ทำตามขั้นตอน haiku ค้นง่าย ๆ fable ให้คำแนะนำอย่างเดียว |

## 2. ภาพรวม

hub ส่งของ 2 ที่: **เครื่อง** (plugin และกฎระดับระบบใต้ \`~/.claude\`) และ **repo ของแต่ละโปรเจกต์** (สำเนากฎผ่าน pull request) ส่วนที่ลงมือทำมีอย่างเดียวคือ Claude session เขียนได้เฉพาะใน repo ของโปรเจกต์ และคุยกับระบบภายนอก 4 กลุ่ม: GitHub, Jira, code graph server ที่อ่านอย่างเดียว และเครื่องมืออื่น (Apidog, Sonar, Figma)

harness มี 5 ส่วน: **คำสั่งสอน** (กฎ) **เครื่องมือ** (39 skill, agent card 10 ใบ, code graph) **สภาพแวดล้อม** (profile, คำสั่งเทส) **สถานะ** (ไฟล์ส่งต่องาน, บันทึกการตัดสินใจ, 1 commit ต่อ 1 หน่วยงาน) และ **ผลย้อนกลับ** (gate, hook 2 ตัว, review agent 3 ตัว, สายทดสอบ, audit รายสัปดาห์, ชุดสถานการณ์ทดสอบ)

## 3. กฎไปถึง session ได้ยังไง

การ merge เข้า \`master\` คือการปล่อยของ แต่ละเครื่องดึงลงมาเอง ส่วนแต่ละ repo ได้สำเนาที่ commit ไว้แล้วผ่าน PR

1. แก้ตัวกฎใน hub
2. \`verify-vendored.mjs --write\` สร้าง contract
3. merge เข้า \`master\` คือปล่อย plugin (v3.6.1)
4. \`update-plugin\` ดึงลงเครื่อง (ถ้าเปิด auto-update Claude Code ดึงให้ภายใน 10 นาทีหลังข้อความแรก) ส่วน \`update-all-projects\` เขียนสำเนากฎลงทุก repo แล้วเปิด PR ให้ทีละ repo
5. ตอนเริ่ม session hook \`check-plugin-version.mjs\` เทียบเวอร์ชันที่ติดตั้งกับ \`master\` และเทียบสำเนากฎกับต้นฉบับทีละ byte ถ้าไม่ตรงจะขึ้นข้อความให้หยุด

| ชั้น | อยู่ที่ไหน | ใครโหลด |
| --- | --- | --- |
| ระบบ (6) | \`~/.claude/inno-system.md\` | ทุก session และทุกผู้ช่วยย่อยในเครื่อง |
| base (4) | \`<repo>/.claude/rules/base/\` | ทุก session ใน repo นั้น |
| stack | \`<repo>/.claude/rules/stack/\` (backend 12, frontend 13, monolithic 1) | เขียนโดย \`deliver-stack-contracts.mjs\` |
| โปรเจกต์ | \`<repo>/.claude/rules/<topic>-project.md\` | เมื่อ path ที่แตะตรงกัน |

กฎตอนเขียน code 34 ข้อ (บวก check list 5 ชุด) ไม่ใช่ชั้นและไม่ถูกคัดลอกไปไหน skill อ่านเมื่อแตะ code

**เปิดไว้ที่ไหน** ระดับเครื่อง (\`~/.claude/settings.json\`): plugin 5 ตัว (\`inno-skills\`, \`tailor\`, \`diagram-design\`, \`mattpocock-skills\`, \`security-guidance\`) และ marketplace 2 ที่ โดย \`inno-tools\` ปักไว้ที่ \`master\` และเปิด auto-update ไฟล์ส่วนตัว 2 ไฟล์ \`.tailor-level\` กับ \`.tailor-lang\` เขียนโดย \`/tailor:level\` และ \`/tailor:lang\` เท่านั้น ระดับ repo (\`.claude/settings.json\` ที่ commit ไว้): plugin ทางการ 4 ตัว hook ตอนเริ่ม session และบล็อก "ถามก่อน" สำหรับ force-push ลบ remote branch \`gh pr merge\` \`gh release create\` และคำสั่งทำลายข้อมูลของ Atlassian

## 4. จากปัญหาไปเป็นกฎที่แก้แล้ว

รู้ว่ามีปัญหาได้ 3 ทาง: audit รายสัปดาห์ คนเจอบั๊ก หรือคนบอกกติกาใหม่ระหว่างที่ skill ทำงาน จากนั้น:

1. คนรัน \`issue-report\` ได้ GitHub issue 1 อัน แถวใน log 1 แถว และ Jira ticket 1 อัน พร้อมระบุว่าส่วนไหนของ harness ปล่อยปัญหาหลุด: คำสั่งสอน เครื่องมือ สภาพแวดล้อม สถานะ หรือผลย้อนกลับ
2. คนวางแผนและสร้างการแก้ด้วย \`implement-plan\` แล้ว \`implement\` ถ้าอยู่ใน hub ก็แก้ตัวกฎและสร้าง contract ใหม่ ถ้าอยู่ในโปรเจกต์ก็เขียนกติกาลง \`<repo>/.claude/rules/<topic>-project.md\` ไม่เขียนลงความจำของ agent
3. ถ้าเปลี่ยนพฤติกรรม คนรัน \`node scripts/rule-eval/run.mjs\` ก่อนและหลัง PR ต้องอ้างผลใน \`docs/rule-eval/\`
4. คน merge เครื่องอัปเดต repo ได้ PR

**จุดที่วงจรยังบาง**
- **ข้อต่อที่หาย** \`issue-report\` ระบุว่าส่วนไหนพลาด แต่ไม่มี skill, gate หรือรายงานใดอ่านค่านั้นแล้วพาไปแก้กฎ รายงานไว้แล้วเป็น issue 223
- บั๊กที่รายงานใน repo ของโปรเจกต์ค้างอยู่ใน issue และ ticket ของ repo นั้น แม้ต้นเหตุคือกฎขององค์กร
- ส่วนที่พลาดไม่มีช่องของตัวเอง อยู่ในข้อความ issue ไม่ใช่ในชีต log หรือ ticket
- ไม่มีอะไรเปลี่ยนข้อที่เจอให้เป็นกฎเอง hub บันทึกว่าเป็นการเลือก: harness ไม่แก้ตัวเอง
- \`fix-pr\` จัดการคอมเมนต์รีวิวที่เจอซ้ำครั้งเดียวใน PR ของมัน การทำให้เป็นกฎหรือ gate ถาวรยังเป็นงานของคน
- ตัวรันสถานการณ์ทดสอบมี 6 ชุดกับ 1 ตัวอย่าง (approval gate, ask trigger, build rules, model seat, plan first, skill picks) รันด้วยมือ ไม่มีอะไรตั้งเวลารัน

## 5. 1 ticket จากแผนจนพร้อมรีวิว

skill 3 ตัวสร้างงาน อีก 4 ตัวรีวิวและทดสอบบน draft PR

1. \`implement-plan\` (opus): อ่าน Jira ticket และดีไซน์ เขียนไฟล์แผนและเทสของ ticket ก่อนมี code เทสคือเคส Apidog กับ unit/integration (backend) หรือ Vitest ใน \`tests/unit/\` กับ spec ใน \`tests/spec/\` (frontend)
2. \`implement\` (sonnet): สร้างตามแผนเท่านั้นจนเทสผ่าน ไม่เขียนเทสเอง
3. \`commit-push-pr\` (sonnet): จุด commit เพียงจุดเดียว สแกนรหัสลับเสมอ รัน lint และ typecheck เฉพาะเมื่อ commit ใหม่เป็นการ merge base และเปิด draft PR

จากนั้น **Stop hook** (\`testing-chain-next.mjs\`) อ่าน \`.claude/review/testing-chain.json\` หลังแต่ละขั้นแล้วสั่งขั้นต่อไป:

| ขั้น | skill | ทำอะไร |
| --- | --- | --- |
| 1 | \`self-review\` (opus) | เช็กเทสเทียบแผนก่อน (\`ReviewBusinessLogic\`) แล้วเช็ก code ด้วย agent 3 ตัวกับ \`/code-review\` |
| 2 | \`fix-pr\` (opus) | วางแผนทุกข้อที่เจอ โพสต์แผน แก้ 1 ข้อ 1 commit แล้ว \`self-review\` ตรวจรอบ 2 |
| 3 | \`ui-testing\` หรือ \`api-testing\` (sonnet) | รันแผนเทสของ ticket |
| 4 | \`finish-testing-chain\` (sonnet) | เช็กเงื่อนไขผ่านทุกข้อ เขียน Jira ชีตเคส และแจ้งแชตทีม |

รายละเอียดที่สำคัญ:
- ถ้าเทสไม่ตรงแผน \`self-review\` เขียนไฟล์ re-plan และสายกลับไป \`implement-plan\` สายวางแผนใหม่ได้ครั้งเดียว ถ้าสะดุดอีกจะส่งข้อที่ค้างให้ผู้รีวิว
- ข้อที่ยังค้างหลังรอบ 2 ส่งให้ผู้รีวิวโดยไม่ถาม PR เป็น "พร้อม" พร้อมรายการ และสถานะ \`inno/pr-gate\` เป็น \`failure\`
- ข้อ security ที่ยังเปิดหรือ Sonar แดงไม่เคยถูกส่งต่อ สายล้มและ PR ค้างเป็น draft
- ถ้าผ่าน \`finish-testing-chain\` โพสต์ \`inno/pr-gate\` ก่อนเปลี่ยน PR เป็น "พร้อม" ถ้าโพสต์ status ไม่ได้ PR ค้างเป็น draft
- คอมเมนต์รีวิวใหม่หลังพร้อมแล้วเปิดสายใหม่: \`fix-pr\` ย้าย PR กลับเป็น draft และแก้เฉพาะคอมเมนต์ที่ใหม่กว่ารอบก่อน

**ไฟล์ส่งต่องาน** \`.claude/plan/implement-plan-<KEY>.md\` (เขียนโดย \`implement-plan\` ติ๊กโดย \`implement\` เติมบรรทัดโดย \`fix-pr\`) · \`ui-plan-<KEY>.md\` หรือ \`api-plan-<KEY>.md\` (แผนเทส) · \`.claude/review/testing-chain.json\` (ลบเมื่อสายจบ) · \`replan-<KEY>.md\` · \`chain-log-<KEY>.md\` บน PR เอง: บล็อก \`inno:review-summary\` thread \`inno:finding <ID>\` และคอมเมนต์ \`inno:fix-plan\` \`inno:test-result\` \`inno:hand-over-report\`

## 6. วางแผนและปล่อยของ

**วางแผน** (รันจาก hub ไฟล์ไม่ขึ้น git): \`feature-scope\` (opus) เขียน \`.claude/decisions/<feature>.md\` และหน้า scope · \`feature-plan\` (opus) นับพื้นที่ที่ต้องทำและเขียน \`design-<feature>.md\` \`jira-ticket-*.md\` \`jira-sprint.md\` · \`jira\` (sonnet) เป็น skill เดียวที่เขียน ticket แสดง preview และถามก่อนเสมอ \`poc\` และ \`issue-report\` ก็ป้อนให้ \`jira\`

**ปล่อยของ** 5 ขั้น แต่ละขั้นทิ้งบันทึกใน \`.claude/release-check/\` ให้ขั้นต่อไป:

| ขั้น | skill | หมายเหตุ |
| --- | --- | --- |
| 1 | \`release-check\` (opus) | อ่าน release ticket รัน \`ReviewSecurity\` บน diff ของ release และ \`security-audit\` ของ Cloudflare ที่ปักเวอร์ชันไว้ (ดูเฉพาะ code แอป) |
| 2 | \`e2e-testing\` (frontend) หรือ \`integration-testing\` (backend) | \`integration-testing\` รีเซ็ตและใส่ข้อมูล staging ใหม่ก่อน ทั้งคู่เขียนชีตและบันทึกที่นับก็ต่อเมื่อระบุ commit ของ release |
| 3 | \`commit-push-release\` | branch \`release/<KEY>-v<X.Y.Z>\` เปิด PR 2 อัน |
| 4 | \`deploy-verify\` | ส่งแต่ GET ไปที่ production |
| 5 | \`deploy-notify\` | ดู preview ก่อน แล้วโพสต์ลง Discord หรือ Google Chat |

## 7. ระบบภายนอกและ skill

**ระบบภายนอก 21 ตัว** GitHub กับ Jira แบกงานหลัก GitHub Actions รันตัวเช็ก PR และสำรอง repo ทุกวัน 17:00 UTC ที่เหลือ: code graph server (อ่านอย่างเดียว) Apidog SonarQube Figma (เฉพาะ \`figma-design-prototype\` และ \`figma-legacy-port\` ที่เขียน) 1Password (webhook, token, secret ของ staging ผ่าน \`op\`) Google Sheets และ Drive Claude Artifacts Discord และ Google Chat Staging Production (GET เท่านั้น) Mailgun Docker และ Playwright ในเครื่อง Claude Code CLI และ marketplace Claude desktop app npm registry plugin อื่น และ OSV กับ registry ของ package (ใช้หลังคนตอบ "ใช่" เท่านั้น ส่งแค่ชื่อและเวอร์ชันสาธารณะ)

**skill 39 ตัวแบ่งเป็นตระกูล**
- วางแผน (8): \`feature-scope\` o, \`feature-plan\` o, \`poc\` o, \`jira\` s, \`jira-card-picker\` s, \`story-points-refresh\` s, \`issue-report\` o, \`timeline\` s
- สร้างงาน (3): \`implement-plan\` o, \`implement\` s, \`unit-test\` s
- PR และสายทดสอบ (7): \`commit-push-pr\` s, \`self-review\` o, \`fix-pr\` o, \`ui-testing\` s, \`api-testing\` s, \`finish-testing-chain\` s, \`explain-fix\` o
- ปล่อยของ (7): \`release-check\` o, \`e2e-testing\` s, \`integration-testing\` s, \`commit-push-release\` s, \`deploy-verify\` s, \`deploy-notify\` s, \`apidog-admin\` s
- ตั้งค่าและดูแล (9): \`project-setup\`, \`claude-setup\`, \`update-plugin\`, \`update-all-projects\`, \`harness-audit\` o, \`harness-factory\` o, \`orient\`, \`list-skills\` h, \`tokenizer\`
- ดีไซน์ เนื้อหา และทั่วไป (5): \`figma-design-prototype\` o, \`figma-legacy-port\`, \`email-template\` s, \`caveman\`, \`zoom-out\`

**agent card 10 ใบ** มีไว้ล็อกเครื่องมือ: \`CodeExplore\`, \`GraphExplore\`, \`ArtifactExplore\` (haiku อ่านอย่างเดียว) \`JiraExplore\`, \`DepartmentLead\`, \`ReviewSecurity\`, \`ReviewStructure\`, \`ReviewBusinessLogic\`, \`CodeReview\` (opus ตัวสุดท้ายเป็นแม่แบบ ไม่เคยถูกเรียกเป็น agent) \`Advisor\` (fable ให้คำแนะนำอย่างเดียว) ผู้รีวิว 3 ตัวรายงานสิ่งที่เจอ ไม่เสนอวิธีแก้ และข้อความใน diff ที่พยายามบังคับให้รีวิวเอนเอียงจะถูกรายงานว่าเป็นคำสั่งที่ถูกแอบใส่

## 8. hook, gate และที่อยู่ของไฟล์

**hook ที่รันเอง:** \`check-plugin-version.mjs\` (ตอนเริ่ม session) \`testing-chain-next.mjs\` (Stop เฉพาะตอน \`commit-push-pr\` หรือ \`fix-pr\` ทำงาน) \`tailor-reminder.mjs\` (ทุก prompt) \`tailor-recall.mjs\` (ตอนเริ่ม session หลัง compact) git hook 6 ตัวใน \`.husky/\` (ตัว pre-push หยุดการ push ถ้าหน้านี้เก่ากว่าไฟล์ที่แสดง) และ GitHub workflows **gate** ที่คนหรือเทสรัน: \`verify-vendored.mjs\`, \`sync-config.mjs\` (17 gate), \`lint-checks.mjs\`, \`skill-shape.mjs\`, \`rule-eval/run.mjs\` และไฟล์เทส 62 ไฟล์ (\`npx jest scripts\`)

**ไฟล์ของ harness อยู่ 3 ที่:** hub (\`plugins/inno-skills/{rules,contracts,skills,agents,hooks,references,scripts}\`, \`config/projects/<key>/\` ที่มี profile 18 โปรเจกต์, \`docs/\` ที่มีบันทึกการตัดสินใจ 49 ฉบับ) แต่ละเครื่อง (\`~/.claude/CLAUDE.md\` ที่มีบรรทัดเดียว \`@inno-system.md\`, \`settings.json\`, plugin cache, \`.tailor-*\`) และ repo ของแต่ละโปรเจกต์ (\`.claude/project-profile.json\` ที่เกือบทุก skill อ่านเป็นอย่างแรก, \`.claude/rules/\`, \`settings.json\` และโฟลเดอร์ \`plan/ review/ decisions/ release-check/\` ที่ไม่ขึ้น git)

## 9. ยังไม่ได้ตรวจ และเรื่องที่เจอระหว่างทาง

**ยังไม่ได้ตรวจ:** script ใน bundle ที่ skill เอ่ยถึงแต่ยังไม่ได้เปิดดู (\`apidog-file-schemas\`, \`apidog-run-cases\`, \`apidog-staging-cases\`, \`apidog-validate-import\`, \`live-host-check\`, \`merge-ui-videos\`, \`story-points\` และ \`lib/plugin-list.mjs\`) plugin \`tailor\` นอกจากการต่อ hook และไฟล์ตั้งค่า สิ่งที่แต่ละ gate ทั้ง 17 ของ \`sync-config.mjs\` อ่าน ปลายทางอัปโหลดของ workflow สำรองข้อมูล สิ่งที่เคส staging เปลี่ยนใน staging และ skill ของแต่ละโปรเจกต์กับเนื้อหาส่วนใหญ่ของ \`docs/\` ลูกศรเทียบกับไฟล์ skill หรือสรุปสายงานของ hub ไม่ได้ตรวจทีละเซลล์ ส่วนข้อสรุป "ใครอ่านส่วนที่พลาด" มาจากการค้นคำว่า "harness part" ขั้นที่ใช้คำอื่นจะหลุด

**เจอและรายงานแล้ว ยังไม่ได้แก้:** \`.husky/pre-rebase:10\` เขียน \`[ "$2" = "develop"]\` ไม่มีช่องว่างก่อน \`]\` ตัวกันของ \`develop\` เลยไม่เคยทำงาน (issue 219) \`config-model.md:63\` ใส่ \`security-guidance\` ในบล็อก plugin ระดับ repo แต่บรรทัด 132 บอกว่าไม่เคยมี key ระดับ repo (issue 221) \`project-setup/SKILL.md:121\` อธิบาย hook เตือนขนาดตอน Stop ที่บรรทัด 117 และ \`CLAUDE.md:48\` บอกว่าห้ามมี (issue 222) ส่วนข้อต่อที่หายของวงจรผลย้อนกลับด้านบนคือ issue 223

## 10. แล็บ

แล็บเดียว ห้าข้อ: ที่อยู่ของสำเนากฎ โมเดลของ skill ขั้นถัดไปของสายทดสอบ สิ่งที่ production อนุญาต และขั้นไหนอัตโนมัติ

*ที่มา: \`inno-system-doc\` @ \`616f2200\` วันที่ 11 ธันวาคม 2026 อิงเอกสารของ hub เอง จำนวนนับใหม่ทุกครั้งที่วาดใหม่ ไม่ได้เปิดซ้ำทีละเซลล์*`,
      labs: [
        {
          id: "harness-audit",
          title: "Harness Audit",
          instructions: "Complete the five functions so they follow the harness described in this lesson. `ruleCopyPath(tier)`: where the copy for `system`, `base`, `stack` and `project` lives (`~/.claude/inno-system.md`, `.claude/rules/base/`, `.claude/rules/stack/`, `.claude/rules/<topic>-project.md`). `modelFor(skill)`: `opus` for `implement-plan`, `self-review`, `fix-pr`, `feature-scope`, `release-check`; `haiku` for `list-skills`; `sonnet` for every other skill. `nextStep(step, hasFindings, stack, round)`: the testing chain. After `commit-push-pr` comes `self-review`. A `self-review` in round 1 with findings goes to `fix-pr`; with none, or in round 2, it goes to `ui-testing` (frontend) or `api-testing` (backend). `fix-pr` goes back to `self-review`. Either test step goes to `finish-testing-chain`, which ends in `ready`. `productionAllows(method)`: production accepts only `GET`. `isAutomatic(step)`: `true` for `session-start version check`, `stop hook starts next skill` and `weekly audit`; `false` for anything else, such as `turn a finding into a rule`.",
          starterCode: `function ruleCopyPath(tier: string): string {
  return "";
}

function modelFor(skill: string): string {
  return "";
}

function nextStep(step: string, hasFindings: boolean, stack: "frontend" | "backend", round: number): string {
  return "";
}

function productionAllows(method: string): boolean {
  return false;
}

function isAutomatic(step: string): boolean {
  return false;
}`,
          testCode: `check(ruleCopyPath("system"), "~/.claude/inno-system.md", "system tier");
check(ruleCopyPath("base"), ".claude/rules/base/", "base tier");
check(ruleCopyPath("stack"), ".claude/rules/stack/", "stack tier");
check(ruleCopyPath("project"), ".claude/rules/<topic>-project.md", "project tier");

check(modelFor("implement-plan"), "opus", "the plan is decided by opus");
check(modelFor("implement"), "sonnet", "building follows the plan");
check(modelFor("self-review"), "opus", "review is opus");
check(modelFor("fix-pr"), "opus", "fixing is planned by opus");
check(modelFor("commit-push-pr"), "sonnet", "committing is sonnet");
check(modelFor("jira"), "sonnet", "jira is sonnet");
check(modelFor("list-skills"), "haiku", "listing is haiku");

check(nextStep("commit-push-pr", false, "backend", 1), "self-review", "commit starts the chain");
check(nextStep("self-review", true, "backend", 1), "fix-pr", "round 1 findings go to fix-pr");
check(nextStep("self-review", false, "frontend", 1), "ui-testing", "clean frontend goes to ui-testing");
check(nextStep("self-review", false, "backend", 1), "api-testing", "clean backend goes to api-testing");
check(nextStep("fix-pr", false, "backend", 1), "self-review", "fix-pr is re-checked");
check(nextStep("self-review", true, "frontend", 2), "ui-testing", "round 2 never loops back");
check(nextStep("ui-testing", false, "frontend", 2), "finish-testing-chain", "tests end at the finish step");
check(nextStep("api-testing", false, "backend", 2), "finish-testing-chain", "tests end at the finish step");
check(nextStep("finish-testing-chain", false, "backend", 2), "ready", "the chain ends ready");

check(productionAllows("GET"), true, "GET is allowed");
check(productionAllows("POST"), false, "POST is not");
check(productionAllows("DELETE"), false, "DELETE is not");

check(isAutomatic("session-start version check"), true, "a hook runs it");
check(isAutomatic("stop hook starts next skill"), true, "a hook runs it");
check(isAutomatic("weekly audit"), true, "a scheduled job runs it");
check(isAutomatic("turn a finding into a rule"), false, "a person carries it");
check(isAutomatic("open a ticket from an audit"), false, "a person carries it");
check(isAutomatic("merge to master"), false, "a person does it");`,
          hint: "Use a lookup object for `ruleCopyPath`. For `modelFor`, list the opus skills and the one haiku skill and default to sonnet. In `nextStep`, only a round-1 `self-review` with findings goes to `fix-pr`; everything else leaves for the test step. `isAutomatic` is a short allow-list.",
          solution: `function ruleCopyPath(tier: string): string {
  const map: Record<string, string> = {
    system: "~/.claude/inno-system.md",
    base: ".claude/rules/base/",
    stack: ".claude/rules/stack/",
    project: ".claude/rules/<topic>-project.md",
  };
  return map[tier] ?? "";
}

function modelFor(skill: string): string {
  if (["implement-plan", "self-review", "fix-pr", "feature-scope", "release-check"].includes(skill)) return "opus";
  if (skill === "list-skills") return "haiku";
  return "sonnet";
}

function nextStep(step: string, hasFindings: boolean, stack: "frontend" | "backend", round: number): string {
  const test = stack === "frontend" ? "ui-testing" : "api-testing";
  if (step === "commit-push-pr") return "self-review";
  if (step === "self-review") return hasFindings && round === 1 ? "fix-pr" : test;
  if (step === "fix-pr") return "self-review";
  if (step === "ui-testing" || step === "api-testing") return "finish-testing-chain";
  if (step === "finish-testing-chain") return "ready";
  return "";
}

function productionAllows(method: string): boolean {
  return method === "GET";
}

function isAutomatic(step: string): boolean {
  return ["session-start version check", "stop hook starts next skill", "weekly audit"].includes(step);
}`,
        },
      ],
    },
  ],
};

export default course;
