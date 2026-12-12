import type { SeedCourse } from "./types";

const course: SeedCourse = {
  slug: "inno-harness-factory",
  title: "Inno Harness Factory",
  descriptionEn: `A short case study of the team's own Claude Code harness: one hub repository that ships rules, skills and hooks to every machine and project, and how a problem found in daily work becomes a fixed rule. Private draft, admin-only.`,
  descriptionTh: `กรณีศึกษาสั้น ๆ ของ harness ของทีมเราเอง: repo กลางหนึ่งที่ส่งกฎ skill และ hook ไปทุกเครื่องและทุกโปรเจกต์ และวิธีที่ปัญหาที่เจอในงานประจำวันกลายเป็นกฎที่แก้แล้ว ฉบับร่างส่วนตัว เห็นได้เฉพาะแอดมิน`,
  published: false,
  lessons: [
    {
      slug: "the-hub-and-the-loop",
      titleEn: "The Hub and the Problem-to-Rule Loop",
      titleTh: "Hub กลางและวงจรจากปัญหาสู่กฎ",
      order: 1,
      contentEn: `## What this lesson covers

The team keeps its Claude Code rules, skills and hooks in **one hub repository** and ships them to every machine and every project. This lesson is the short version: what the hub holds, how its content reaches a session, how one ticket moves through the skills, and where the feedback loop still needs a person.

## Vocabulary

- **Hub**: the central repo. It holds the rules, the skills and the per-project settings.
- **Skill**: a ready-made command that does one job, called with \`/inno-skills:<name>\`.
- **Agent card**: a sub-agent with its tools locked down, for example read-only.
- **Hook**: a script that runs on an event, such as session start or Claude stopping its reply.
- **Profile**: a per-repo file that says what the repo is, which stack it uses and how to run its tests.
- **Contract**: a short rule file generated from the full rule. Claude loads the contract, not the full rule.
- **Draft PR**: a pull request that is not ready for human review yet. It becomes ready only after every gate passes.

## How rules reach a session

The hub ships content two ways:

1. **To the machine**: the plugin and the system-level rules install under \`~/.claude\`. Every session on that machine loads them, in any repo.
2. **To each repo**: a copy of the base and stack rules is committed into \`<repo>/.claude/rules/\` through a pull request.

Rules come in four tiers: system, base, stack and project. A rule edited in the hub is rebuilt into a contract, merged to \`master\`, and pulled by each machine. A start-of-session hook compares the installed version and the committed rule copies against the hub and stops the session with a message if they differ.

## One ticket, start to draft PR

Three skills build the work. Four more review and test it on the draft PR.

1. \`implement-plan\` (strongest model): reads the ticket, writes the plan and the tests before any code exists.
2. \`implement\` (cheaper model): builds exactly what the plan says, until the tests pass.
3. \`commit-push-pr\`: the only step that commits. It scans for secrets and opens a draft PR.
4. A **Stop hook** reads a small state file and starts the next skill in the chain: self-review, then fix-pr, then UI or API testing, then a finishing step that checks every gate.

The model split is deliberate: the expensive model decides, the cheaper one follows the plan.

## From a problem to a fixed rule

A problem can be noticed in three ways: a weekly audit report, a person hitting a bug, or a person stating a new convention while a skill is running. Then:

1. A person runs \`issue-report\`, which opens an issue and a ticket and names which part of the harness let the problem through.
2. A person plans and builds the fix. Inside the hub that edits the rule itself. Inside a project it writes the convention into that repo's own rules file.
3. For a rule change, a person runs the scenario runner before and after, and the PR cites the result.
4. A person merges. Machines pick it up on update, and repos get it through a PR.

## The gap

Nothing reads the "which part of the harness failed" field and turns it into a rule change. Every step needs a person to carry the problem forward. That is a recorded design choice: the harness does not edit itself.

## Exercise

Pick one mistake your own Claude setup made twice. Decide which tier its fix belongs in (system, base, stack or project) and who would have to carry it from report to merged rule.`,
      contentTh: `## บทเรียนนี้ครอบคลุมอะไร

ทีมเก็บกฎ skill และ hook ของ Claude Code ไว้ใน **repo กลางหนึ่งที่ (hub)** แล้วส่งไปทุกเครื่องและทุกโปรเจกต์ บทนี้เป็นฉบับย่อ: hub เก็บอะไร เนื้อหาไปถึง session ได้ยังไง ticket หนึ่งใบเดินผ่าน skill ยังไง และวงจรผลย้อนกลับยังต้องใช้คนตรงไหน

## ศัพท์

- **hub**: repo กลาง เก็บกฎ skill และตั้งค่าของแต่ละโปรเจกต์
- **skill**: คำสั่งสำเร็จรูปที่ทำงานเดียวให้จบ เรียกด้วย \`/inno-skills:<ชื่อ>\`
- **agent card**: ผู้ช่วยย่อยที่ถูกล็อกเครื่องมือไว้ เช่น อ่านได้อย่างเดียว
- **hook**: สคริปต์ที่รันเองเมื่อเกิดเหตุการณ์ เช่น ตอนเริ่ม session หรือตอน Claude หยุดตอบ
- **profile**: ไฟล์ประจำ repo บอกว่า repo นี้คืออะไร ใช้ stack ไหน และสั่งเทสด้วยคำสั่งอะไร
- **contract**: ไฟล์กฎฉบับย่อที่สร้างจากกฎเต็ม Claude โหลด contract ไม่ใช่กฎเต็ม
- **draft PR**: pull request ที่ยังไม่พร้อมให้คนรีวิว จะเปลี่ยนเป็นพร้อมก็ต่อเมื่อผ่านทุกด่าน

## กฎไปถึง session ได้ยังไง

hub ส่งของ 2 ทาง:

1. **ไปที่เครื่อง**: plugin กับกฎระดับระบบติดตั้งใต้ \`~/.claude\` ทุก session บนเครื่องนั้นโหลด ไม่ว่าอยู่ repo ไหน
2. **ไปที่แต่ละ repo**: สำเนากฎ base และ stack ถูก commit เข้า \`<repo>/.claude/rules/\` ผ่าน pull request

กฎมี 4 ชั้น: ระบบ base stack และโปรเจกต์ เมื่อแก้กฎใน hub ระบบจะสร้าง contract ใหม่ merge เข้า \`master\` แล้วแต่ละเครื่องดึงลงมา hook ตอนเริ่ม session เทียบเวอร์ชันที่ติดตั้งและสำเนากฎใน repo กับ hub ถ้าไม่ตรงจะหยุดและขึ้นข้อความ

## 1 ticket จนถึง draft PR

skill 3 ตัวสร้างงาน อีก 4 ตัวรีวิวและทดสอบบน draft PR

1. \`implement-plan\` (โมเดลแรงสุด): อ่าน ticket เขียนแผนและเทสก่อนมี code
2. \`implement\` (โมเดลที่ถูกกว่า): สร้างตามแผนเท่านั้น จนเทสผ่าน
3. \`commit-push-pr\`: จุดเดียวที่ commit สแกนรหัสลับและเปิด draft PR
4. **Stop hook** อ่านไฟล์สถานะเล็ก ๆ แล้วสั่ง skill ถัดไปในสาย: self-review → fix-pr → ทดสอบ UI หรือ API → ขั้นปิดที่เช็กทุกด่าน

การแบ่งโมเดลตั้งใจไว้แบบนี้: โมเดลแพงตัดสินใจ โมเดลถูกทำตามแผน

## จากปัญหาไปเป็นกฎที่แก้แล้ว

รู้ว่ามีปัญหาได้ 3 ทาง: รายงาน audit รายสัปดาห์ คนเจอบั๊ก หรือคนบอกกติกาใหม่ระหว่างที่ skill ทำงานอยู่ จากนั้น:

1. คนรัน \`issue-report\` ได้ issue กับ ticket และระบุว่าส่วนไหนของ harness ปล่อยปัญหาหลุด
2. คนวางแผนและสร้างการแก้ ถ้าอยู่ใน hub ก็แก้ตัวกฎ ถ้าอยู่ในโปรเจกต์ก็เขียนกติกาลงไฟล์กฎของ repo นั้น
3. ถ้าเปลี่ยนกฎ คนรันตัวรันสถานการณ์ทดสอบก่อนและหลัง แล้ว PR อ้างผลนั้น
4. คน merge เครื่องดึงของใหม่ตอนอัปเดต และ repo ได้ผ่าน PR

## ช่องโหว่

ไม่มีอะไรอ่านช่อง "ส่วนไหนของ harness พลาด" แล้วเปลี่ยนเป็นการแก้กฎ ทุกขั้นต้องมีคนพาปัญหาไปต่อ นี่เป็นการเลือกออกแบบที่บันทึกไว้: harness ไม่แก้ตัวเอง

## แบบฝึกหัด

เลือกข้อผิดพลาด 1 อย่างที่ Claude ในการตั้งค่าของคุณทำซ้ำสองครั้ง ตัดสินใจว่าการแก้ควรอยู่ชั้นไหน (ระบบ base stack หรือโปรเจกต์) และใครต้องพาเรื่องนั้นจากรายงานไปเป็นกฎที่ merge แล้ว`,
    },
  ],
};

export default course;
