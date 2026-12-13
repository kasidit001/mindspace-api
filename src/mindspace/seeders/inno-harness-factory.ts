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
      contentEn: `# Harness Agent Factory สรุปแบบเข้าใจง่าย

*✿ Inno harness · แผนที่อ้างอิง ✿*

มี repo กลาง 1 ที่ (เรียกว่า **hub**) เก็บกฎกับ skill ทั้งหมดไว้ แล้วส่งไปให้ทุกเครื่องและทุก repo ของโปรเจกต์ Claude อ่านกฎพวกนั้นแล้วทำงานผ่านไฟล์ในเครื่อง GitHub และ Jira ถ้าเจอจุดพลาดจากการทำงาน กฎจะถูกแก้ได้ก็ต่อเมื่อ **คน** เป็นคนพาเรื่องนั้นไปแก้เอง

ข้อมูล ณ 11 ธ.ค. 2026 · inno-skills 3.6.1 · tailor 0.4.0 · 39 skill · 10 agent card · 2 hook (+2 ใน tailor) · 18 project profile

## 0. ศัพท์ที่ต้องรู้ก่อนอ่านภาพ

- **hub** — repo กลางของทีม ชื่อ \`inno-system-doc\` เก็บกฎ skill และตั้งค่าของทุกโปรเจกต์
- **skill** — คำสั่งสำเร็จรูปที่ทำงานเดียวให้จบ เรียกด้วย \`/inno-skills:ชื่อ\`
- **agent card** — ผู้ช่วยย่อยที่ถูกล็อกเครื่องมือไว้ เช่น อ่านได้อย่างเดียว เขียนไม่ได้
- **hook** — สคริปต์ที่รันเองเมื่อเกิดเหตุการณ์ เช่น ตอนเริ่ม session หรือตอน Claude หยุดตอบ
- **profile** — ไฟล์ประจำ repo บอกว่า repo นี้คืออะไร ใช้ stack ไหน สั่งเทสด้วยคำสั่งอะไร
- **contract** — กฎฉบับย่อที่ระบบสร้างให้อัตโนมัติจากตัวกฎ Claude โหลดฉบับนี้ ไม่ใช่ตัวกฎเต็ม
- **draft PR** — pull request ที่ยังไม่พร้อมให้คนรีวิว จะเปลี่ยนเป็น "พร้อม" ก็ต่อเมื่อผ่านทุกด่าน
- **opus · sonnet · haiku · fable** — รุ่นของโมเดล: opus คิดและตัดสินใจ · sonnet ทำตามขั้นตอน · haiku ค้นหาง่าย ๆ · fable ให้คำแนะนำเท่านั้น

- Claude session
- skill
- ไฟล์
- ระบบภายนอก
- คน
- hook
- เขียนหรือแก้สิ่งที่ลูกศรชี้
- อ่านอย่างเดียว
- ออกไปคุยกับระบบภายนอก
- ขั้นถัดไป

## 1. ภาพรวมทั้งหมด

*ตามเอกสารของ hub*

hub 1 ที่ส่งของให้ทุกเครื่องและทุก repo ส่วนที่ "ลงมือทำ" มีอย่างเดียวคือ Claude session

แผนภาพ: ภาพรวม: hub ส่ง plugin และกฎให้เครื่องและ repo, session อ่านแล้วทำงานกับ GitHub Jira code graph และเครื่องมืออื่น
โซน: เครื่องของนักพัฒนา 1 คน · ระบบภายนอก
กล่องในภาพ:
- [ไฟล์ · repo] **Hub repo (ศูนย์กลาง)** — inno-system-doc · develop → master
- [ไฟล์ · ในเครื่อง] **ของที่ติดตั้งในเครื่อง** — ~/.claude · plugin + กฎระดับระบบ
- [ไฟล์ · repo] **โฟลเดอร์โปรเจกต์** — .claude/ · กฎ · profile · แผนงาน
- [AGENT] **Claude Code session** — 39 skill · 10 agent card · 2 hook
- [คน] **นักพัฒนา** — สั่งด้วย /inno-skills:\\*
- [ภายนอก] **GitHub** — gh · PR · Actions · release
- [ภายนอก] **Jira** — อ่าน/เขียน ticket
- [ภายนอก] **Code graph server** — อ่านอย่างเดียว
- [ภายนอก] **เครื่องมืออื่น ๆ** — Apidog · Sonar · Figma …
ป้ายบนลูกศร: ส่ง plugin + กฎระดับระบบ · ส่งสำเนากฎผ่าน PR · อ่าน skill + กฎระดับระบบ · อ่านกฎ เขียน code · สั่ง / อนุมัติ · PR · รีวิว · เช็ก · release · เทส · สแกน · ดีไซน์ · โพสต์

hub ส่งของ 2 ทาง: plugin กับกฎระดับระบบไปที่ "เครื่อง" ส่วนสำเนากฎไปที่ "repo ของโปรเจกต์" ผ่าน pull request Claude session อ่านทั้งสองที่ เขียนได้เฉพาะใน repo ของโปรเจกต์ และออกไปคุยกับระบบภายนอก 4 กลุ่ม

- **คำสั่งสอน (Instructions)** — กฎที่ Claude โหลดมาอ่าน แบ่ง 4 ชั้น: ระบบ · base · stack · โปรเจกต์ — \`plugins/inno-skills/rules/\`
- **เครื่องมือ (Tools)** — 39 skill ที่ทำทีละงาน · agent card 10 ใบที่ล็อกเครื่องมือ · code graph · plugin นอก 2 ตัว — \`skills/ · agents/\`
- **สภาพแวดล้อม (Environment)** — profile ของแต่ละ repo กับคำสั่งทดสอบ · plugin ปรับสไตล์คำตอบ · โปรไฟล์สีของ diagram — \`config/projects/<key>/\`
- **สถานะ (State)** — ไฟล์ส่งต่องานระหว่าง skill · บันทึกการตัดสินใจ · 1 commit ต่อ 1 หน่วยงาน · Jira เก็บความคืบหน้า — \`.claude/{plan,review,decisions}/\`
- **ผลย้อนกลับ (Feedback)** — gate · hook 2 ตัว · review agent 3 ตัว · สายทดสอบ · audit รายสัปดาห์ · ชุดสถานการณ์ทดสอบ สิ่งที่เจอจะกลายเป็นกฎใหม่ได้เมื่อมีคนพาไปแก้ (ดูหัวข้อ 3) — \`scripts/ · config/*-baseline.json\`

## 2. กฎกับ skill ไปถึง session ได้ยังไง

*ตามเอกสารของ hub*

การ merge เข้า \`master\` คือการปล่อยของ แต่ละเครื่องดึงลงมาเอง ส่วนแต่ละ repo ได้สำเนาที่ commit ไว้แล้วผ่าน pull request

แผนภาพ: ตัวกฎถูกสร้างเป็น contract แล้ว merge เข้า master เครื่องดึงลงมาติดตั้ง และสำเนากฎถูกส่งเข้า repo ด้วย PR ตัวเช็กตอนเริ่ม session ตรวจก่อนโหลด
โซน: ฝั่ง hub · branch develop · เครื่องของนักพัฒนา 1 คน
กล่องในภาพ:
- [แก้ที่นี่] **ตัวกฎ (rule bodies)** — rules/\\{system,base,stack,build\\}
- [ห่อของ] **ชุด plugin** — contract · skill · agent · hook
- [GitHub] **branch master** — merge แล้ว = ปล่อยแล้ว · v3.6.1
- [ในเครื่อง] **ติดตั้งระดับผู้ใช้** — plugin cache · ลิงก์ inno-system
- [ในเครื่อง] **สำเนา hub ในเครื่อง** — ~/.claude/plugins/marketplaces
- [HOOK] **ตัวเช็กตอนเริ่ม** — check-plugin-version.mjs
- [AGENT] **Session + ตัวช่วย** — โหลดทุกอย่างตอนเริ่ม
- [ใน repo] **สำเนากฎ + profile** — .claude/rules/\\{base,stack\\}
ป้ายบนลูกศร: สร้าง contract · merge = ปล่อย · update-plugin ดึงลงมา · ติดตั้ง + ลิงก์ · update-all-projects เปิด PR · skill + กฎระดับระบบ · กฎ base + stack · ผ่าน / หยุด

ตัวกฎถูกแก้ใน hub แล้วคำสั่ง \`verify-vendored.mjs --write\` สร้างเป็น contract \`update-plugin\` ดึงของใหม่ลงเครื่องเอง (ถ้าเปิด auto-update ไว้ Claude Code ดึงให้เองภายใน 10 นาทีหลังข้อความแรกของ session) ส่วน \`update-all-projects\` เขียนสำเนากฎลงทุก repo แล้วเปิด PR ให้ทีละ repo ตอนเริ่ม session ตัว hook จะเทียบเวอร์ชันที่ติดตั้งกับ \`master\` และเทียบสำเนากฎกับต้นฉบับทีละ byte ถ้าไม่ตรงจะขึ้นข้อความให้หยุด

### กฎ 4 ชั้น + กฎสำหรับตอนเขียน code

- **ระบบ (6 ข้อ)** ลิงก์ \`~/.claude/inno-system.md\` ทุก session และทุกผู้ช่วยย่อยในเครื่องโหลด ไม่ว่าอยู่ repo ไหน
- **base (4 ข้อ)** สำเนาใน \`<repo>/.claude/rules/base/\` ทุก session ใน repo นั้นโหลด
- **stack** (backend 12 · frontend 13 · monolithic 1) สำเนาใน \`.claude/rules/stack/\` เขียนโดย \`deliver-stack-contracts.mjs\`
- **โปรเจกต์** กฎเฉพาะของ repo เขียนใน repo เอง ในPR ที่แก้ code \`<topic>-project.md\` โหลดเมื่อ path ตรงกัน
- **กฎตอนเขียน code (ไม่นับเป็นชั้น)** 34 ข้อ + check list 5 ชุด ไม่ถูกคัดลอกไปไหน skill หรือการแก้ code ในแชตธรรมดาอ่านเมื่อแตะ code

### เปิดไว้ที่ไหนบ้าง

- **ระดับเครื่อง** (\`~/.claude/settings.json\`) plugin 5 ตัว: \`inno-skills\` \`tailor\` \`diagram-design\` \`mattpocock-skills\` \`security-guidance\` และ marketplace 2 ที่ โดย \`inno-tools\` ปักไว้ที่ \`master\` และเปิด auto-update
- **ระดับเครื่อง** ไฟล์ตั้งค่าส่วนตัว 2 ไฟล์ \`.tailor-level\` กับ \`.tailor-lang\` เขียนโดย \`/tailor:level\` และ \`/tailor:lang\` เท่านั้น
- **ระดับ repo** (\`<repo>/.claude/settings.json\` ที่ commit ไว้) plugin ทางการ 4 ตัว · hook ตัวเช็กตอนเริ่ม · บล็อก "ถามก่อน" ที่ให้ Claude Code ถามคนก่อน force-push, ลบ remote branch, \`gh pr merge\`, \`gh release create\` หรือคำสั่งทำลายข้อมูลของ Atlassian

## 3. จากเจอปัญหา ไปเป็นกฎที่แก้แล้วได้ยังไง

*มีจุดขาด 1 จุด*

ไม่มีขั้นไหนทำให้เอง และมีข้อต่อหายไป 1 ข้อ ทุกก้าวมี **คน** เป็นคนพา: รายงานปัญหา → วางแผนแก้ → แก้กฎ → ปล่อย ยังไม่มีอะไรใน hub ที่อ่านว่า "ส่วนไหนของ harness ที่พลาด" ซึ่ง report ระบุไว้

แผนภาพ: วงจรจากปัญหาสู่กฎ: audit หรือคนเจอปัญหา รัน issue-report เปิด issue แล้ววางแผนและสร้าง แก้กฎใน hub หรือ repo รันชุดทดสอบเทียบ แล้ว session รอบหน้าโหลดกฎใหม่
กล่องในภาพ:
- [งานรายสัปดาห์] **audit ประจำสัปดาห์** — harness-audit → .claude/audit/
- [คน] **นักพัฒนา** — เจอบั๊ก · ตั้งกติกาใหม่
- [คนสั่งรัน] **issue-report** — ตรวจ แล้วชี้ว่าส่วนไหนพลาด
- [รันด้วยมือ] **รันชุดสถานการณ์ทดสอบ** — rule-eval/run.mjs → docs/rule-eval/
- [คนสั่งรัน] **วางแผน แล้วสร้าง** — implement-plan → implement
- [ภายนอก] **issue · log · ticket** — GitHub · Google Sheet · Jira
- [ไฟล์] **กฎขององค์กร (ใน hub)** — rules/&lt;tier&gt;/ → contracts/
- [AGENT] **session รอบถัดไป** — โหลดกฎ แล้วเขียน code
- [ไฟล์] **กฎของ repo เอง** — .claude/rules/&lt;topic&gt;-project.md
ป้ายบนลูกศร: อ่านผลที่เจอ · รายงานบั๊ก · เปิด issue · log · ticket · อนุมัติแผน · บอก convention · รับ ticket · รันด้วยมือ · ticket ใน hub: แก้ตัวกฎ · ticket ใน repo: เขียน convention · ก่อน + หลัง · โหลดเมื่อปล่อย · โหลดเมื่อ commit · audit รอบหน้าอ่าน code ที่ merge เข้ามา

รู้ว่ามีช่องโหว่ได้ 3 ทาง: audit รายสัปดาห์เขียนไฟล์ผลตรวจ · คนเจอบั๊กเอง · คนบอกกติกาใหม่ระหว่างที่ skill วางแผนหรือสร้างงานอยู่ จากนั้น \`issue-report\` ตรวจคำกล่าวอ้างแล้วเปิดเรื่อง คนสั่งวางแผนและสร้าง ถ้าอยู่ใน hub ก็แก้ตัวกฎ ถ้าอยู่ใน repo ก็เขียนกติกาลงไฟล์กฎของ repo นั้น ถ้าเป็นการเปลี่ยนกฎ คนต้องรันชุดสถานการณ์ทดสอบ "ก่อนและหลัง" ด้วย

1. ****รู้ว่ามีปัญหา: audit รายสัปดาห์**** งาน Claude Desktop 1 งาน (หรือคนสั่ง) รันจาก hub เขียนผลลง \`.claude/audit/<วันที่>.md\` (ไม่ขึ้น git) มันไม่เปิด ticket ให้ ข้อที่เจอจะขยับต่อได้ก็เมื่อคนรัน \`issue-report\` กับมัน
2. ****รู้ว่ามีปัญหา: บั๊กหรือข้อสังเกต**** คนรัน \`issue-report\` ใน repo ที่เจอ ได้ 1 GitHub issue + 1 แถวใน log + 1 Jira ticket ถ้าเป็นบั๊กจริง issue จะระบุว่า "ส่วนไหนของ harness ปล่อยให้บั๊กหลุด": คำสั่งสอน · เครื่องมือ · สภาพแวดล้อม · สถานะ · ผลย้อนกลับ หรือไม่เกี่ยวเลย
3. ****รู้ว่ามีปัญหา: กติกาใหม่**** คนพูดระหว่างที่ \`feature-scope\` \`feature-plan\` \`implement-plan\` หรือ \`implement\` ทำงานอยู่ (หรือตอบ "แก้กฎ" ในช่วง grilling) ถ้อยคำจะถูกยืนยันด้วยคำถาม ใน \`implement-plan\` มันกลายเป็น checkbox ในแผนเพราะ skill นี้ไม่เขียนไฟล์ตอนวางแผน
4. ****แก้: กฎขององค์กร**** คนรัน \`implement-plan <key>\` ใน hub อนุมัติแผน แล้วรัน \`implement\` ผลคือแก้ตัวกฎใต้ \`plugins/inno-skills/rules/<tier>/\` แล้ว \`verify-vendored.mjs --write\` สร้าง contract ใหม่ให้
5. ****แก้: กฎของ repo เอง**** skill ที่ได้ยินกติกานั้นเขียนลง \`<repo>/.claude/rules/<topic>-project.md\` (เพิ่มแถวใน \`INDEX.md\` ถ้าไฟล์ใหม่) ไม่เขียนลงความจำของ agent
6. ****เช็กว่าแก้แล้วไม่พัง**** คนรัน \`node scripts/rule-eval/run.mjs\` เองสำหรับทุก PR ที่เปลี่ยนพฤติกรรม ได้ไฟล์บันทึกใน \`docs/rule-eval/\` ที่เทียบกฎก่อนกับหลัง PR ต้องอ้างถึงมัน
7. ****ปล่อย**** คน merge เข้า \`master\` เครื่องที่เปิด auto-update ดึงเองภายใน 10 นาที เครื่องอื่นรัน \`update-plugin\` ส่วน repo ต่าง ๆ คนรัน \`update-all-projects\`

### จุดที่วงจรนี้ยังบาง

- **ข้อต่อที่หาย:** \`issue-report\` ระบุว่าส่วนไหนพลาด แต่ไม่มี skill, gate หรือรายงานใดอ่านค่านั้นแล้วพาไปแก้กฎ ค้นใน hub แล้วเจอแค่ขั้นที่ตั้งชื่อ แบบฟอร์ม issue และตารางชื่อส่วน เรื่องนี้รายงานไว้แล้ว: [issue 223](https://github.com/secplayground/inno-system-doc/issues/223) · log \`IP-18\` · [IT-2613](https://secplayground-team.atlassian.net/browse/IT-2613) วิธีแก้ที่ขอไว้คือใส่บรรทัดส่งต่อท้ายรายงาน ซึ่งก็ยังต้องให้คนพาไปอยู่ดี
- **รายงานค้างอยู่ใน repo ตัวเอง:** บั๊กที่รายงานใน repo ของโปรเจกต์ได้ issue และ ticket ของ repo นั้น ไม่มีขั้นไหนเปิด ticket ใน hub แม้ต้นเหตุคือกฎขององค์กร
- **ส่วนที่พลาดไม่มีช่องของตัวเอง:** มันไปอยู่ในคำวินิจฉัยของ GitHub issue ไม่มี field ในชีต log หรือใน ticket
- **ไม่มีอะไรเปลี่ยนข้อที่เจอให้เป็นกฎเอง:** hub บันทึกไว้ว่าเป็นการเลือก "ไม่ให้ harness แก้ตัวเอง" (\`references/hub/harness-engineering.md\`)
- **คอมเมนต์รีวิวที่เจอซ้ำ ๆ:** \`fix-pr\` แก้หรือตอบทีละอันใน PR ของมัน การเปลี่ยนมันเป็นกฎหรือ gate ถาวรยังเป็นงานของคน (hub ระบุว่า "ทำไปบางส่วน")
- **ตัวรันสถานการณ์ทดสอบเล็กและรันด้วยมือ:** มี 6 ชุดกับ 1 ตัวอย่าง (approval gate, ask trigger, build rules, model seat, plan first, skill picks) ไม่มีงานอัตโนมัติรันมัน
- **กฎเป็น 1 ใน 5 ที่ที่การแก้ไปลงได้:** skill, profile, ไฟล์ส่งต่องาน หรือ gate ก็ไปทางเดียวกัน
- **ตอนนี้มี 4 เรื่องค้างที่ขั้นแรก:** รายงานแล้วแต่ยังไม่แก้ ดูหัวข้อสุดท้าย

## 4. 1 ticket ตั้งแต่วางแผนจนพร้อมรีวิว

*ตามเอกสารของ hub*

skill 3 ตัวสร้างงาน แล้ว skill อีก 4 ตัวรีวิวและทดสอบบน draft PR โดยมี hook ปล่อยให้ทำต่อกันทีละตัว

\`\`\`diagram
harness-ticket-to-pr
\`\`\`

แผนภาพ: implement-plan อ่าน Jira และดีไซน์ เขียนแผน implement สร้างตามแผน commit-push-pr commit push เปิด draft PR และเขียนไฟล์สถานะที่เริ่มสายทดสอบ
กล่องในภาพ:
- [ภายนอก] **Jira ticket** — เงื่อนไขรับงาน · flow
- [ภายนอก] **Figma · code graph** — โหนดดีไซน์ · ใครเรียกใคร
- [ขั้น 1 · opus] **implement-plan** — วางแผนก่อน แล้วเขียนเทส
- [ขั้น 2 · sonnet] **implement** — สร้างตามแผนเท่านั้น
- [ขั้น 3 · sonnet] **commit-push-pr** — จุดเดียวที่ commit ในสายนี้
- [ไฟล์] **ไฟล์แผน** — .claude/plan/\\*-&lt;KEY&gt;.md
- [ไฟล์] **code ในเครื่อง** — src/ · tests/
- [ภายนอก] **Draft pull request** — GitHub · gh pr create --draft
- [ไฟล์] **ไฟล์สถานะของสาย** — .claude/review/testing-chain.json
ป้ายบนลูกศร: อ่าน + เริ่มงาน · อ่านดีไซน์ + แผนที่ code · เขียนแผน · อ่านแผน ติ๊กทีละข้อ · เขียน code · commit + push · เขียนสถานะ: self-review · เลือก Build now · คุณสั่งรันเอง

\`implement-plan\` ตัดสินใจทุกอย่างและเขียนลงไฟล์แผน พร้อมกฎที่ code ต้องทำตาม และผล lint กับ typecheck ณ ตอนอนุมัติ \`implement\` อ่านแค่ไฟล์พวกนั้นกับกฎตอนเขียน code \`commit-push-pr\` เป็นจังหวะ commit เพียงจุดเดียว รันสแกนรหัสลับเสมอ รัน lint+typecheck เฉพาะเมื่อ commit ใหม่เป็นการ merge base เท่านั้น เทสของ ticket เขียนโดย \`implement-plan\` หลังอนุมัติ ก่อนมี code จริง (backend: เคส Apidog + unit/integration · frontend: Vitest ใน \`tests/unit/\` และ spec ใน \`tests/spec/\`) ส่วน \`implement\` สร้างจนเทสผ่าน และไม่เขียนเทสเอง

\`\`\`diagram
harness-testing-chain
\`\`\`

แผนภาพ: สายทดสอบบน draft PR: Stop hook อ่านไฟล์สถานะแล้วเริ่ม self-review, fix-pr, ui/api-testing และ finish-testing-chain ทีละขั้น แต่ละขั้นโพสต์ผลลง PR และขั้นสุดท้ายเขียน Jira ชีต และแจ้งแชตทีม
กล่องในภาพ:
- [HOOK] **Stop hook + ไฟล์สถานะ** — testing-chain-next.mjs · อ่านและอัปเดต · .claude/review/ · testing-chain.json
- [ขั้น 1 · opus] **self-review** — เช็กเทสก่อน แล้วค่อยเช็ก code
- [ขั้น 2 · opus] **fix-pr → ตรวจรอบ 2** — วางแผน แก้ แล้วตรวจทุกข้อ
- [ขั้น 3 · sonnet] **ui-testing · api-testing** — รันแผนเทสของ ticket
- [ขั้น 4 · sonnet] **finish-testing-chain** — เช็กเงื่อนไขผ่านครบทุกข้อ
- [ภายนอก] **Draft pull request** — GitHub · สรุปอยู่ในเนื้อ PR · 1 thread ต่อ 1 ข้อที่เจอ · คอมเมนต์ผลเทส · สถานะ inno/pr-gate
- [ภายนอก] **Jira · ชีต · แชตทีม** — Jira · Google Sheets · webhook
ป้ายบนลูกศร: สั่งเริ่ม · เขียนผล · เขียนผล · ลบ state · โพสต์สิ่งที่เจอ + สรุป · โพสต์แผนแก้ + push · โพสต์ผลเทส · gate status + พร้อมรีวิว · ถ้ายังมีอะไรค้าง · แก้ครบ ตรวจซ้ำแล้ว · โพสต์ผลเทสแล้ว · แต้ม · checklist · แถวเคส · แจ้งทีม

แต่ละขั้นเขียนผลลงไฟล์สถานะแล้วหยุด จากนั้น Stop hook เปิดไฟล์ดูแล้วสั่งขั้นต่อไปตามที่ไฟล์บอก

### เกิดอะไรขึ้นในสายทดสอบ

- **เช็กเทสก่อน:** \`ReviewBusinessLogic\` ตัวเดียวเทียบเทสของ ticket กับแผน ถ้าสะดุดจะเขียนไฟล์ re-plan แล้ว hook ส่งไป \`implement-plan\` คนวางแผนและสร้างใหม่ จากนั้น \`commit-push-pr\` พาสายกลับมาที่ \`self-review\` สายหนึ่งวางแผนใหม่ได้ครั้งเดียว ถ้าสะดุดอีก ข้อที่ค้างจะส่งให้ผู้รีวิวและเดินต่อไปเช็ก code
- **เช็ก code:** agent 3 ตัวกับ \`/code-review\` PR ถูกแบ่งเป็นส่วนตามชนิด (code แอป · เทส · เอกสารกับ config) \`ReviewStructure\` ตรวจทุกส่วน \`ReviewSecurity\` ตรวจส่วน code แอปกับเอกสาร+config ส่วน \`ReviewBusinessLogic\` กับ \`/code-review\` อ่าน diff ทั้งก้อนครั้งเดียว
- **ไม่มีอะไรค้าง** → ไปเทสเลย **ถ้ามีค้าง** → \`fix-pr\` วางแผนทุกข้อก่อน โพสต์แผนบน PR แก้ทีละข้อ (1 ข้อ 1 commit) แล้วกลับให้ \`self-review\` ตรวจรอบ 2 ซึ่งตรวจแค่ว่าแก้จริงไหม \`fix-pr\` รันครั้งเดียวหลังรอบแรก ไม่วางแผนใหม่ หลังรอบ 2 รันอีกครั้งเฉพาะกรณี merge conflict หรือ check พัง
- **Tier 1–2:** สแกน Sonar เต็มชุดตอนจบรอบ code ที่ไม่มีอะไรค้าง และทุกครั้งที่รอบ 2

### ตอนจบ

- **ข้อที่ยังค้างหลังรอบ 2:** ส่งให้ผู้รีวิวโดยไม่ถาม \`self-review\` โพสต์รายงานส่งต่อ PR เป็น "พร้อม" พร้อมรายการที่ค้าง และสถานะ \`inno/pr-gate\` เป็น \`failure\`
- **ไม่เคยส่งต่อ:** ข้อ security ที่ยังเปิด หรือ Sonar แดง สายจะล้มเหลวและ PR ค้างเป็น draft
- **ถ้าผ่าน:** \`finish-testing-chain\` เขียน ticket ชีตเคส vault และ release ticket พร้อมกัน แล้วเขียนเนื้อ PR แล้วโพสต์ \`inno/pr-gate\` จึงค่อยเปลี่ยนเป็น "พร้อม" แล้วแจ้งแชตทีม ถ้าโพสต์ status ไม่ได้ PR จะค้างเป็น draft และสายล้ม
- **มีคอมเมนต์รีวิวใหม่หลังพร้อมแล้ว:** เปิดสายใหม่ \`fix-pr\` ย้าย PR กลับเป็น draft แก้เฉพาะคอมเมนต์ที่ใหม่กว่ารอบก่อน รันเทสอีกรอบ \`finish-testing-chain\` เขียนเฉพาะของใหม่แล้วเปลี่ยนเป็น "พร้อม" อีกครั้ง ไม่มีรอบรีวิว

### ไฟล์ส่งต่องาน: ใครเขียน ใครอ่าน

- \`.claude/plan/implement-plan-<KEY>.md\` เขียนโดย \`implement-plan\` (\`implement\` ติ๊ก checklist · \`fix-pr\` เติมบรรทัด \`Amended\`) อ่านโดย \`implement\` \`fix-pr\` \`ReviewBusinessLogic\` \`commit-push-pr\` \`finish-testing-chain\` ไม่มี skill ไหนลบ
- \`ui-plan-<KEY>.md\` (frontend) · \`api-plan-<KEY>.md\` (backend) แผนเทส เป็นอินพุตเดียวของ \`ui-testing\` / \`api-testing\`
- \`.claude/review/testing-chain.json\` ไฟล์สถานะของสาย หลาย skill และ hook เขียน \`finish-testing-chain\` ลบทิ้งเมื่อจบ ทั้งตอนผ่านและตอนล้ม
- \`.claude/review/replan-<KEY>.md\` เขียนโดย \`self-review\` ทุกครั้งที่เทสสะดุด · \`chain-log-<KEY>.md\` บันทึกทีละข้อต่อรอบ ลบตอนจบแบบผ่าน เก็บไว้ถ้าสายล้ม
- เนื้อ PR ช่วงระหว่างเครื่องหมาย \`inno:review-summary\` · thread ที่บรรทัดแรกขึ้นต้น \`inno:finding <ID>\` · คอมเมนต์ \`inno:fix-plan\` \`inno:test-result\` \`inno:hand-over-report\` ทั้งหมดอยู่บน PR ไม่มี skill ลบ
- ที่เหลือที่อยู่ใน hub: \`.claude/decisions/<feature>.md\` · \`.claude/plan/jira-ticket-*.md\` · \`jira-sprint.md\` · \`.claude/release-check/*\` · \`.claude/audit/<วันที่>.md\`

## 5. วางแผน: จากไอเดียเป็น ticket

*ตามเอกสารของ hub*

skill วางแผน 2 ตัวรันจาก hub แล้วทิ้งไฟล์ไว้ ส่วนคนเดียวที่เขียน ticket คือ skill \`jira\`

\`\`\`diagram
harness-plan-to-ticket
\`\`\`

แผนภาพ: feature-scope ค้นข้อมูล code แล้วเผยแพร่หน้า scope, feature-plan เผยแพร่แผนและเขียน spec กับคิว, jira อ่าน spec แล้วเขียน ticket และลบคิว
กล่องในภาพ:
- [ภายนอก] **Code graph · GitHub** — ข้อเท็จจริงใน code · glossary · ADR
- [ภายนอก] **Claude Artifacts** — หน้า scope · plan · tracker
- [ภายนอก] **Jira** — epic · ticket · ลิงก์ blocks
- [ขั้น 1 · opus] **feature-scope** — ภาพรวมทั้งหมด + ถามให้ครบ
- [ขั้น 2 · opus] **feature-plan** — นับพื้นที่ที่ต้องทำ · ตัดเป็น ticket
- [ขั้น 3 · sonnet] **jira** — ดู preview · ยืนยัน · แล้วเขียน
- [ไฟล์ · ใน hub ไม่ขึ้น git] **ไฟล์ส่งต่อใน hub** — .claude/decisions/&lt;feature&gt;.md · .claude/plan/design-&lt;feature&gt;.md · .claude/plan/jira-ticket-\\*.md · .claude/plan/jira-sprint.md
ป้ายบนลูกศร: ค้นข้อมูล code · เผยแพร่หน้า scope · เผยแพร่แผน · สร้าง/แก้ ticket · เขียนบันทึก · เขียน spec + คิว · อ่านแล้วลบ · ตอบคำถามครบแล้ว · คุณสั่งรันบน spec

\`feature-scope\` บันทึกลิงก์หน้าของตัวเองลงรายการ Artifact ของทีมใน 1Password และสร้าง epic ผ่าน \`jira\` ได้ ส่วน \`feature-plan\` ใช้การค้นหา code แบบเดียวกัน ยังมี skill อีก 2 ตัวที่ป้อนทางนี้และส่ง spec ให้ \`jira\`: \`poc\` ลองไอเดียใน worktree ชั่วคราว และ \`issue-report\` เปิด GitHub issue พร้อมเพิ่มแถวในชีต issue log

## 6. ปล่อยของ: จาก ticket ที่เทสแล้วจนถึงแจ้งทีม

*ตามเอกสารของ hub*

แต่ละขั้นทิ้งไฟล์บันทึกไว้ให้ขั้นถัดไปอ่าน

\`\`\`diagram
harness-release
\`\`\`

แผนภาพ: release-check ตรวจก่อนปล่อยและรันเทส staging, commit-push-release เปิด PR 2 อัน, deploy-verify เช็ก production ด้วย GET, deploy-notify โพสต์แจ้งแชตทีม แต่ละขั้นทิ้งบันทึกให้ขั้นถัดไป
กล่องในภาพ:
- [ขั้น 1 · opus] **release-check** — ตรวจ ticket · security · env
- [ขั้น 2 · sonnet] **e2e-testing** — backend ใช้ integration-testing
- [ขั้น 3 · sonnet] **commit-push-release** — release commit + PR 2 อัน
- [ขั้น 4 · sonnet] **deploy-verify** — ของใหม่ขึ้นจริงหรือยัง?
- [ขั้น 5 · sonnet] **deploy-notify** — ดู preview ก่อน แล้วค่อยโพสต์
- [ภายนอก] **Staging + ชีตเคสเทส** — Staging UI+API · Google Sheets
- [ภายนอก] **GitHub** — PR เข้า base + PR เข้า master
- [ภายนอก] **Production** — API + 1 หน้า · GET เท่านั้น
- [ภายนอก] **Discord · Google Chat** — webhook จาก 1Password
- [ไฟล์] **บันทึกการปล่อยของ** — .claude/release-check/ · &lt;version&gt;.md · รายงาน audit · e2e-&lt;version&gt;-&lt;epic&gt;.md · integration-&lt;version&gt;-&lt;epic&gt;.md · ทั้ง 2 stack เก็บรายงาน audit · รวมทุกข้อที่เจอด้าน security · deploy-&lt;tag&gt;.md
ป้ายบนลูกศร: รายงาน audit · เขียนผลเทส · อ่านผลเทส · เขียนผล deploy · อ่านผล · รันเคส · กรอกชีต · เปิด PR 2 อัน · GET เท่านั้น · โพสต์ทีละช่องทาง · รันที่ขั้น 2.5 · audit ผ่านแล้ว คุณสั่งรัน · หลัง deploy · บันทึกผลไว้แล้ว

branch ของ release ตั้งชื่อ \`release/<KEY>-v<X.Y.Z>\` \`release-check\` อ่าน release ticket ก่อนและแสดงรายการสิ่งที่ผู้รับผิดชอบ release ต้องทำ (ไม่บล็อกงาน) จากนั้นรันเทส staging เอง \`integration-testing\` รีเซ็ตและใส่ข้อมูลฐานข้อมูล staging ใหม่ก่อนรัน ส่วน \`e2e-testing\` เปิดเบราว์เซอร์กับ Staging UI ที่ deploy แล้ว (ถ้า profile ตั้ง \`e2e.stagingUrl\`) หรือกับ build ในเครื่อง (ถ้าไม่ตั้ง) ทั้งคู่อ่านชีตเคสของ epic เขียนชีตผล และเขียนบันทึกที่นับก็ต่อเมื่อระบุ commit ของ release ขั้น 3 ของ \`release-check\` ยังเพิ่ม \`ReviewSecurity\` บน diff ของ release และ \`security-audit\` ของ Cloudflare ที่ปักเวอร์ชันไว้ ทั้งคู่ดูเฉพาะ code แอป \`deploy-verify\` ส่งแต่ GET ไปที่ production

## 7. ระบบภายนอกทั้ง 21 ตัว

GitHub กับ Jira แบกงานหลัก ที่เหลือใช้เฉพาะ 1–2 ขั้น

- **GitHub** — เก็บ code, PR, รีวิว, release ทุก skill ในสาย PR อ่านสถานะจากที่นี่ และ \`commit-push-pr\` \`self-review\` \`fix-pr\` \`finish-testing-chain\` เขียนกลับ เช่น push, draft PR, คอมเมนต์, สถานะ \`inno/pr-gate\`
- **GitHub Actions** — ตัวเช็กอัตโนมัติบน PR (lint workflow, ชื่อ PR) และสำรอง repo ทุกวัน 17:00 UTC \`fix-pr\` กับ \`finish-testing-chain\` อ่านผล
- **Jira** — เก็บ ticket เฉพาะ skill \`jira\` ที่สร้าง แก้ ผูกลิงก์ \`implement-plan\` ใส่ชื่อคนรับงานและย้าย To Do → In Progress \`finish-testing-chain\` เขียนคอมเมนต์ แต้ม และ checklist
- **Code graph server** — แผนที่ code ว่าใครเรียกใคร \`inno-code-graph\` อ่านอย่างเดียว \`harness-audit\` ระบุชัดว่าห้ามใช้เครื่องมือเขียนของมัน
- **Apidog** — เก็บเคสทดสอบ API \`implement-plan\` นำเข้า contract และสร้างเคส \`api-testing\` กับ \`integration-testing\` รัน \`apidog-admin\` จัดการโปรเจกต์
- **SonarQube** — สแกนคุณภาพ/ความปลอดภัย Tier 1–2 รันตอนจบรอบ code ทุก skill ที่โพสต์ออกข้างนอกสแกนรหัสลับก่อนเสมอ
- **Figma** — ดีไซน์ สอง skill ออกแบบ (\`figma-design-prototype\` \`figma-legacy-port\`) เขียนลง Figma ที่เหลืออ่านอย่างเดียว
- **1Password** — เก็บ webhook, token, secret ของ staging อ่านผ่าน \`op\` CLI \`finish-testing-chain\` เพิ่มตัวแปร environment ใหม่ทีละตัวโดยขออนุญาตทุกครั้ง
- **Google Sheets และ Drive** — ชีตเคสเทส ชีตผลเทส และชีต issue log
- **Claude Artifacts** — หน้าเว็บที่เผยแพร่ เช่น หน้า scope, plan, tracker และหน้านี้ อ่านผ่านตัวอ่านของ Artifact ไม่ใช้ \`WebFetch\`
- **Discord และ Google Chat** — แจ้งทีมผ่าน webhook: "PR พร้อมรีวิว", "เทสล้ม", ประกาศ release
- **Staging** — ระบบทดลองก่อนขึ้นจริง \`integration-testing\` รีเซ็ตและใส่ข้อมูลใหม่ก่อนรัน \`e2e-testing\` เปิดเบราว์เซอร์กับ Staging UI สิ่งที่ spec เปลี่ยนใน staging ยังไม่ได้ตาม
- **Production** — ระบบจริง \`deploy-verify\` ยิงแค่ GET ไม่ล็อกอิน ไม่มีอะไรเขียนได้
- **Mailgun** — \`email-template\` สร้าง template หรือ version ใหม่
- **Docker (ในเครื่อง)** — \`api-testing\` เปิดและปิด stack ทดสอบในเครื่อง
- **Playwright (ในเครื่อง)** — \`ui-testing\` รันโดย mock API · \`e2e-testing\` รันกับ staging
- **Claude Code CLI และ marketplace** — \`update-plugin\` \`update-all-projects\` \`project-setup\` ใช้ติดตั้งหรืออัปเดต plugin
- **Claude desktop app** — \`finish-testing-chain\` เปิด/ปิด Watch · 17 skill ตอนจบเสนอให้ล้าง session
- **npm registry** — ใช้ติดตั้งอย่างเดียว (Apidog CLI เมื่อคนตอบรับ)
- **plugin อื่นที่ skill เรียกใช้** — \`mattpocock-skills\` (grilling, domain-modeling, diagnosing-bugs) · \`/code-review\` · \`figma:*\` · \`diagram-design\` · \`security-guidance\` · \`security-audit\` ของ Cloudflare ที่ปักเวอร์ชันไว้
- **OSV และ registry ของ package** — ใช้ตอน \`release-check\` ขั้น 3 หลังคนตอบ "ใช่" เท่านั้น ส่งแค่ชื่อและเวอร์ชันของ package สาธารณะ package ส่วนตัวไม่ถูกส่งเลย

## 8. skill ทั้ง 39 ตัว ใน 7 ตระกูล

ตัวอักษรหลังชื่อ: o = opus (คิดและตัดสินใจ) · s = sonnet (ทำตามขั้นตอน) · h = haiku (ค้นง่าย ๆ) · ไม่ระบุ = ไฟล์ skill ไม่ได้กำหนดรุ่น

### วางแผน · 8

- \`feature-scope\` o · ตีกรอบภาพรวมฟีเจอร์ ถามให้ครบก่อน
- \`feature-plan\` o · นับ endpoint/หน้าที่ต้องทำ แล้วตัดเป็น ticket
- \`poc\` o · ลองไอเดียที่ยังไม่มี ticket ใน worktree ชั่วคราว
- \`jira\` s · สร้าง/แก้ ticket ดู preview และยืนยันก่อนเขียนเสมอ
- \`jira-card-picker\` s · บอกว่า ticket ไหนเริ่มได้เลย
- \`story-points-refresh\` s · ปรับตารางแต้มประเมินงาน
- \`issue-report\` o · ตรวจปัญหาที่เจอ แล้วเปิด issue + log + ticket
- \`timeline\` s · ทำหน้า timeline

### สร้างงาน · 3

- \`implement-plan\` o · วางแผน ticket เดียวก่อนมี code แล้วเขียนเทส
- \`implement\` s · สร้างตามแผนที่อนุมัติ ไม่เขียนเทส
- \`unit-test\` s · เขียน unit test ไฟล์เดียว

### PR และสายทดสอบ · 7

- \`commit-push-pr\` s · commit ทีละหน่วย push เปิด draft PR
- \`self-review\` o · ตรวจเทสก่อน แล้วตรวจ code ด้วย agent 3 ตัว
- \`fix-pr\` o · วางแผนและแก้ทุกข้อที่รีวิวหรือ check เจอ
- \`ui-testing\` s · รัน Playwright กับ API ที่ mock
- \`api-testing\` s · รันเคส API ในเครื่อง
- \`finish-testing-chain\` s · ปิดสาย เช็กเงื่อนไขผ่าน
- \`explain-fix\` o · อธิบายสิ่งที่แก้

### ปล่อยของ · 7

- \`release-check\` o · ตรวจทั้ง codebase ก่อนปล่อย
- \`e2e-testing\` s · รัน Playwright กับ API จริงบน staging (frontend)
- \`integration-testing\` s · รันเคส API บน staging (backend)
- \`commit-push-release\` s · เปิด PR ของ release 2 อัน
- \`deploy-verify\` s · เช็ก production ด้วย GET
- \`deploy-notify\` s · โพสต์แจ้ง release ลงแชตทีม
- \`apidog-admin\` s · จัดการโปรเจกต์/โมดูล/เคสของ Apidog

### ตั้งค่าและดูแล · 9

- \`project-setup\` s · ต่อ repo เข้า hub ครั้งแรก
- \`claude-setup\` s · ตรวจและซ่อมเครื่องให้ได้มาตรฐาน
- \`update-plugin\` s · อัปเดตของทั้งหมดในเครื่อง
- \`update-all-projects\` s · ส่งของใหม่ไปทุก repo ด้วย PR
- \`harness-audit\` o · audit ทุก repo หา tech debt และบั๊ก
- \`harness-factory\` o · วาดหน้าแผนที่นี้ใหม่
- \`orient\` s · พิมพ์ภาพรวมของ repo
- \`list-skills\` h · แสดงรายการ skill
- \`tokenizer\` s · บีบไฟล์ของ agent ให้สั้น

### ดีไซน์และเนื้อหา · 3 และ ทั่วไป · 2

- \`figma-design-prototype\` o · สร้างต้นแบบใน Figma จาก code จริง
- \`figma-legacy-port\` · ย้ายหน้าเก่าเข้า Figma
- \`email-template\` s · ทำ template อีเมลใน Mailgun
- \`caveman\` · ทั่วไป (ไฟล์ไม่ระบุว่าอ่านหรือเขียนอะไร)
- \`zoom-out\` · ทั่วไป (อ่าน glossary ของโปรเจกต์)

## 9. agent card 10 ใบ

card มีไว้ "ล็อกเครื่องมือ" เพื่อให้ผู้ช่วยที่อ่านเนื้อหาจากข้างนอกเขียนอะไรไม่ได้ ผู้รีวิว 3 ตัวรายงานสิ่งที่เจอ ไม่เสนอวิธีแก้ (วิธีแก้เป็นแผนของ \`fix-pr\`) และข้อความใน diff ที่พยายามบังคับให้รีวิวเอนเอียงจะถูกรายงานว่าเป็นคำสั่งที่ถูกแอบใส่

- **CodeExplore** — haiku · อ่านและค้นไฟล์ คืนข้อเท็จจริงจาก path ที่ผู้เรียกบอก
- **GraphExplore** — haiku · เดินใน code graph จากจุดเริ่มที่กำหนด
- **ArtifactExplore** — haiku · ดึงหน้าเว็บและอ่าน Artifact ที่เผยแพร่แล้ว ไม่เผยแพร่เอง
- **JiraExplore** — opus · รันการค้นหาที่กำหนด ไม่เขียน ticket
- **DepartmentLead** — opus · คุมแผนก 1 แผนก เขียนได้แค่ไฟล์ของตัวเอง 2 ไฟล์
- **Advisor** — fable · ให้คำแนะนำเรื่องแผนหรือโจทย์ยาก ไม่ตัดสินใจเอง
- **ReviewSecurity** — opus · เช็กความปลอดภัย รันเดี่ยว ๆ ได้ใน \`release-check\` ขั้น 3
- **ReviewStructure** — opus · สถาปัตยกรรม กฎ เทส คุณภาพ ประสิทธิภาพ ฐานข้อมูล
- **ReviewBusinessLogic** — opus · ทำงานก่อนเสมอ เทียบเทสกับแผน แล้วเทียบ diff ทั้งก้อนกับแผน
- **CodeReview** — opus · เก็บแม่แบบรีวิว ไม่เคยถูกเรียกเป็น agent

## 10. hook, gate และ script

hook รันเอง gate คนหรือเทสเป็นคนรัน (มี 1 ตัวคือตัวเช็กบันทึกของหน้านี้ ที่รันจาก pre-push hook ด้วย) ส่วน script ใน bundle เป็นของที่ skill เรียกใช้

### ที่รันเอง

- \`check-plugin-version.mjs\` ตอนเริ่ม session · เทียบเวอร์ชัน plugin กับ \`master\` และสำเนากฎกับต้นฉบับ แล้วขึ้นข้อความ ผ่าน / ล้างแคช / หยุด และพิมพ์บรรทัดเตือนให้อ่านกฎก่อนแก้ code
- \`testing-chain-next.mjs\` ตอน Claude หยุดตอบ (เฉพาะที่ header ของ \`commit-push-pr\` กับ \`fix-pr\`) · อ่านไฟล์สถานะแล้วสั่งขั้นต่อไป
- \`tailor-reminder.mjs\` ทุก prompt · เติมข้อความเตือนสั้น ๆ เรื่องระดับและภาษา
- \`tailor-recall.mjs\` ตอนเริ่ม session หลัง compact · เติมสไตล์คำตอบกลับเข้ามา
- \`.husky/\` 6 git hook · ตัว pre-push จะหยุดการ push ถ้าหน้านี้เก่ากว่าไฟล์ที่มันแสดง
- GitHub workflows: เช็กทุก PR และสำรองข้อมูลวันละครั้ง

### gate ใน hub

- \`verify-vendored.mjs\` ตรวจ หรือ \`--write\` สร้าง contract จากตัวกฎ
- \`sync-config.mjs\` 17 gate · หรือซิงก์ 1 โปรเจกต์
- \`codegraph-tools.mjs\` · \`lint-checks.mjs\` · \`lint-dry-run.mjs\` (อ่านไฟล์ของ repo ผ่าน git เท่านั้น ไม่แตะ repo)
- \`skill-shape.mjs\` · \`skill-guidance.mjs\` · \`harness-page.mjs\`
- \`rule-eval/run.mjs\` รันด้วยมือสำหรับทุกการเปลี่ยนพฤติกรรม เริ่ม session ที่เสียเงินก็ต่อเมื่อใส่ \`--yes\`
- ไฟล์เทส 62 ไฟล์ รันด้วย \`npx jest scripts\`

- **script ของ Apidog · 8** — \`apidog-cli\` \`apidog-contract-check\` \`apidog-create-cases\` \`apidog-file-schemas\` \`apidog-role-tokens\` \`apidog-run-cases\` \`apidog-staging-cases\` \`apidog-validate-import\`
- **ส่งของเข้า repo · 4** — \`deliver-stack-contracts\` เขียนกฎ stack · \`deliver-settings-ask\` แก้ settings · \`deliver-e2e-runner\` · \`deliver-integration-stack\`
- **รีวิวและสาย · 8** — \`adr-index\` \`base-merge-only\` \`changed-lines\` \`check-review-coverage\` \`review-lane\` \`testing-chain-wait\` \`sonar-review\` \`merge-ui-videos\`
- **ตรวจและบันทึก · 6** — \`check-project-rules\` \`print-stack-rules\` \`test-folder-lint-probe\` \`live-host-check\` \`deploy-verify\` \`story-points\`

## 11. ไฟล์ของ harness อยู่ที่ไหน

มี 3 ที่: repo ของ hub · โฟลเดอร์ home ของแต่ละเครื่อง · repo ของแต่ละโปรเจกต์

### Hub repository

- \`plugins/inno-skills/rules/\` ตัวกฎ: ระบบ 6 · base 4 · stack 26 · build 34 (คนแก้ผ่าน PR)
- \`plugins/inno-skills/contracts/\` contract ที่สร้างให้ 1 ต่อ 1 กฎ + check list 5 ชุด
- \`plugins/inno-skills/skills/\` 39 skill · \`agents/\` 10 card · \`hooks/\` 2 ตัว
- \`plugins/inno-skills/references/\` เอกสารอ้างอิงที่ใช้ร่วม 32 ไฟล์ + สรุปของ hub 8 ไฟล์
- \`plugins/inno-skills/scripts/\` script 26 ตัว · \`lint/\` check 5 ชุด
- \`plugins/tailor/\` plugin ปรับสไตล์คำตอบ
- \`config/projects/<key>/\` profile 18 โปรเจกต์ + \`profile.schema.json\`
- \`scripts/\` gate ของ hub, lint dry run, ไฟล์เทส 62 ไฟล์, ตัวรันสถานการณ์ \`rule-eval/\`
- \`docs/\` บันทึกการตัดสินใจ (ADR) 49 ฉบับ · บันทึกการรันสถานการณ์ 26 ฉบับ · \`harness-agent-factory/\` ที่มาของหน้านี้ (agent ไม่เคยโหลด \`docs/adr/\`)
- \`.claude/\` สำเนากฎ base ของ hub เอง · ธีม Artifact · ไฟล์ \`plan/ review/ decisions/ audit/\` ที่ไม่ขึ้น git
- \`CLAUDE.md\` · \`GLOSSARY.md\` · \`.husky/\` (6 git hook) · \`.github/workflows/\` (3 workflow)

### แต่ละเครื่อง (home folder)

- \`~/.claude/CLAUDE.md\` มีบรรทัดเดียว \`@inno-system.md\`
- \`~/.claude/inno-system.md\` ลิงก์ไปที่ \`rules/system/index.md\` ในสำเนา hub
- \`~/.claude/settings.json\` plugin 5 ตัว marketplace 2 ที่ \`inno-tools\` เปิด \`autoUpdate\`
- \`~/.claude/plugins/marketplaces/inno-tools/\` สำเนา hub ที่ \`master\`
- \`~/.claude/plugins/cache/\` เวอร์ชัน plugin ที่ติดตั้ง
- \`~/.claude/.cache/\` แคชอายุ 1 วัน 4 ไฟล์ของ hook ตอนเริ่ม (\`update-plugin\` ลบทิ้งได้)
- \`~/.claude/.tailor-level\` · \`.tailor-lang\` ระดับและภาษาของคำตอบ
- \`~/.diagram-design/profiles/secinsight.md\` โปรไฟล์ของ diagram
- \`~/.cache/inno-code-graph/mirrors/\` สำเนา git ของ repo ที่ audit

### repo ของแต่ละโปรเจกต์

- \`.claude/project-profile.json\` ตัวตน stack tier และคำสั่ง · เกือบทุก skill อ่านเป็นอย่างแรก
- \`.claude/rules/base/\` · \`stack/\` สำเนากฎที่ commit ไว้
- \`.claude/rules/<topic>-project.md\` กฎเฉพาะของ repo เอง
- \`.claude/settings.json\` plugin, hook ตัวเช็กตอนเริ่ม, บล็อก "ถามก่อน"
- \`.claude/plan/ review/ decisions/ release-check/\` ไฟล์ส่งต่องาน ไม่ขึ้น git
- \`CLAUDE.md\` ตัวตนของ repo · \`.diagram-design\` ตัวระบุโปรไฟล์ diagram
- \`src/\` · \`tests/\` code และเทส (\`implement\` เขียน source · \`implement-plan\` เขียน unit test กับ spec · \`fix-pr\` และ \`unit-test\` ก็แก้ได้)

## ยังไม่ได้ตรวจ และเรื่องที่ค้าง

### ยังไม่ได้ตรวจ

- script ใน bundle 7 ตัวถูกเอ่ยถึงใน skill แต่ยังไม่ได้เปิดดู: \`apidog-file-schemas\` \`apidog-run-cases\` \`apidog-staging-cases\` \`apidog-validate-import\` \`live-host-check\` \`merge-ui-videos\` \`story-points\` และ \`lib/plugin-list.mjs\`
- ใน \`tailor\` ตามรอยแค่การต่อ hook และไฟล์ตั้งค่า สคริปต์ Python 2 ตัวและ skill เล็ก 6 ตัวยังไม่ได้ดู
- รายชื่อ gate 17 ตัวของ \`sync-config.mjs\` ครบ แต่ยังไม่ได้ตรวจว่าแต่ละตัวอ่านอะไร
- workflow สำรองข้อมูลส่งต่อไป workflow ใน repo อื่น ปลายทางการอัปโหลดยังไม่ได้ตาม
- สิ่งที่เคสบนเบราว์เซอร์และเคส Apidog เปลี่ยนใน staging
- skill ของแต่ละโปรเจกต์ใต้ \`config/projects/<key>/skills/\` และเนื้อหาของ \`docs/agents/\` \`docs/team/\` \`docs/handoff/\` \`docs/business/\`

### ตรวจมาไกลแค่ไหน

- ลูกศรทุกเส้นในภาพเทียบกับไฟล์ skill หรือสรุปสายงานของ hub เอง
- เซลล์ในตารางมาจากการให้ผู้ช่วยอ่านทีละโฟลเดอร์ skill แบบอ่านอย่างเดียว บวกการนับคำสำคัญทั่ว 40 skill ของร่างแรก ไม่ได้เปิดซ้ำทีละเซลล์
- ภาพทั้ง 7 ผ่านการตรวจโครงสร้างและตำแหน่งของเครื่องมือวาด และถูกเรนเดอร์แล้วดู 1 ครั้ง ภาพ 2 รูปแก้ทีหลังและผ่านแค่การตรวจอัตโนมัติ
- ภาพวงจรปัญหาสู่กฎวาดจากไฟล์ skill และ reference ยังไม่ได้ตามการเปลี่ยนกฎจริงในอดีตตั้งแต่ issue จนถึง release
- การหาว่า "ใครอ่านส่วนที่พลาด" ค้นด้วยคำ "harness part" ทั่ว hub ขั้นที่ใช้คำอื่นจะหลุด
- ภาพที่เกินคำแนะนำของเครื่องมือวาด (9 กล่อง 12 ลูกศร) มี 1 ภาพ คือสายปล่อยของ (10 กล่อง 13 ลูกศร)
- วาดจาก \`6b668d98\` เมื่อ 4 ธ.ค. 2026 แล้วตรวจซ้ำเทียบไฟล์ที่เปลี่ยนหลายรอบจนถึง \`616f2200\` (branch \`chore/inno-skills-update\`) เมื่อ 11 ธ.ค. 2026 ทุกครั้งนับจำนวนใหม่ทั้งหมด

### เจอระหว่างทาง: รายงานแล้ว ยังไม่ได้แก้

- **ตัวกันการ rebase:** \`.husky/pre-rebase:10\` เขียน \`[ "$2" = "develop"]\` ไม่มีช่องว่างก่อน \`]\` ทำให้การทดสอบ error ตัวกันของ \`develop\` เลยไม่เคยทำงาน (ตัวกันของ \`main\` บรรทัด 4 ใช้ได้) → [issue 219](https://github.com/secplayground/inno-system-doc/issues/219) · \`IP-14\` · [IT-2607](https://secplayground-team.atlassian.net/browse/IT-2607)
- **รายการ plugin:** \`references/config-model.md:63\` ใส่ \`security-guidance\` ในบล็อก plugin ระดับ repo แต่บรรทัด 132 ของไฟล์เดียวกันบอกว่า plugin นี้ไม่เคยมี key ในระดับ repo และไฟล์ \`.claude/settings.json\` ของ hub ก็ไม่มี skill ตั้งค่ากับ skill ส่งของจะลบ key นั้นทิ้งเมื่อเจอ → [issue 221](https://github.com/secplayground/inno-system-doc/issues/221) · \`IP-16\` · [IT-2610](https://secplayground-team.atlassian.net/browse/IT-2610)
- **ข้อความ hook ที่เลิกใช้แล้ว:** \`project-setup/SKILL.md:121\` อธิบาย hook เตือนตามขนาดตอน Stop เหมือนมันยังมีอยู่ ขณะที่บรรทัด 117 ของไฟล์เดียวกันและ \`CLAUDE.md:48\` บอกว่าไม่มีและห้ามเพิ่ม → [issue 222](https://github.com/secplayground/inno-system-doc/issues/222) · \`IP-17\` · [IT-2611](https://secplayground-team.atlassian.net/browse/IT-2611)
- **ข้อต่อที่หายของวงจรผลย้อนกลับ:** \`issue-report/SKILL.md:128\` ระบุว่าส่วนไหนของ harness ปล่อยบั๊กหลุด แต่ไม่มีอะไรทำตามชื่อนั้น และรายงานที่ทำใน repo ของโปรเจกต์ไม่เคยไปถึง hub (ดูหัวข้อ 3) → [issue 223](https://github.com/secplayground/inno-system-doc/issues/223) · \`IP-18\` · [IT-2613](https://secplayground-team.atlassian.net/browse/IT-2613)

### แก้ไปแล้วนับจากร่างแรก

- หน้านี้เป็นแผนที่ harness หลักของ hub บันทึกใน \`references/artifact-registry.md\` และมีแถว favicon ใน \`references/hub/artifacts.md\`
- หน้า Hub Architecture เก่ายังอยู่เหมือนเดิม แต่ hub เลิกลิงก์ไปแล้ว
- ต้นฉบับหน้านี้อยู่ใน hub ที่ \`docs/harness-agent-factory/\` \`harness-factory\` วาดใหม่ให้ และ pre-push หยุดการ push ถ้าหน้าเก่ากว่าไฟล์ที่ commit
- เรื่องเส้นทางรายงาน audit ที่รายงานไว้ใน [issue 220](https://github.com/secplayground/inno-system-doc/issues/220) · \`IP-15\` · [IT-2609](https://secplayground-team.atlassian.net/browse/IT-2609): ตอนนี้ทั้ง 2 stack เขียนและเก็บ \`.claude/release-check/<version>.md\` และ \`commit-push-release\` อ่านจากที่นั่น (merge เข้า \`develop\` ที่ \`1d0af8e5\`)

อ่านจบแล้ว เก่งมาก! ที่มา: artifact "Harness Agent Factory" (ร่างต้นฉบับภาษาอังกฤษ) วาดจาก \`inno-system-doc\` @ \`616f2200\` · หน้านี้สรุปเป็นภาษาไทย ตัดรายละเอียดเชิงตารางยาว ๆ ออก แต่คงภาพทุกภาพ ข้อจำกัด และเรื่องค้างไว้ครบ

อ่านจบแล้ว เก่งมาก! ที่มา: artifact "Harness Agent Factory" (ร่างต้นฉบับภาษาอังกฤษ) วาดจาก \`inno-system-doc\` @ \`616f2200\` · หน้านี้สรุปเป็นภาษาไทย ตัดรายละเอียดเชิงตารางยาว ๆ ออก แต่คงภาพทุกภาพ ข้อจำกัด และเรื่องค้างไว้ครบ`,
      contentTh: `# Harness Agent Factory สรุปแบบเข้าใจง่าย

*✿ Inno harness · แผนที่อ้างอิง ✿*

มี repo กลาง 1 ที่ (เรียกว่า **hub**) เก็บกฎกับ skill ทั้งหมดไว้ แล้วส่งไปให้ทุกเครื่องและทุก repo ของโปรเจกต์ Claude อ่านกฎพวกนั้นแล้วทำงานผ่านไฟล์ในเครื่อง GitHub และ Jira ถ้าเจอจุดพลาดจากการทำงาน กฎจะถูกแก้ได้ก็ต่อเมื่อ **คน** เป็นคนพาเรื่องนั้นไปแก้เอง

ข้อมูล ณ 11 ธ.ค. 2026 · inno-skills 3.6.1 · tailor 0.4.0 · 39 skill · 10 agent card · 2 hook (+2 ใน tailor) · 18 project profile

## 0. ศัพท์ที่ต้องรู้ก่อนอ่านภาพ

- **hub** — repo กลางของทีม ชื่อ \`inno-system-doc\` เก็บกฎ skill และตั้งค่าของทุกโปรเจกต์
- **skill** — คำสั่งสำเร็จรูปที่ทำงานเดียวให้จบ เรียกด้วย \`/inno-skills:ชื่อ\`
- **agent card** — ผู้ช่วยย่อยที่ถูกล็อกเครื่องมือไว้ เช่น อ่านได้อย่างเดียว เขียนไม่ได้
- **hook** — สคริปต์ที่รันเองเมื่อเกิดเหตุการณ์ เช่น ตอนเริ่ม session หรือตอน Claude หยุดตอบ
- **profile** — ไฟล์ประจำ repo บอกว่า repo นี้คืออะไร ใช้ stack ไหน สั่งเทสด้วยคำสั่งอะไร
- **contract** — กฎฉบับย่อที่ระบบสร้างให้อัตโนมัติจากตัวกฎ Claude โหลดฉบับนี้ ไม่ใช่ตัวกฎเต็ม
- **draft PR** — pull request ที่ยังไม่พร้อมให้คนรีวิว จะเปลี่ยนเป็น "พร้อม" ก็ต่อเมื่อผ่านทุกด่าน
- **opus · sonnet · haiku · fable** — รุ่นของโมเดล: opus คิดและตัดสินใจ · sonnet ทำตามขั้นตอน · haiku ค้นหาง่าย ๆ · fable ให้คำแนะนำเท่านั้น

- Claude session
- skill
- ไฟล์
- ระบบภายนอก
- คน
- hook
- เขียนหรือแก้สิ่งที่ลูกศรชี้
- อ่านอย่างเดียว
- ออกไปคุยกับระบบภายนอก
- ขั้นถัดไป

## 1. ภาพรวมทั้งหมด

*ตามเอกสารของ hub*

hub 1 ที่ส่งของให้ทุกเครื่องและทุก repo ส่วนที่ "ลงมือทำ" มีอย่างเดียวคือ Claude session

แผนภาพ: ภาพรวม: hub ส่ง plugin และกฎให้เครื่องและ repo, session อ่านแล้วทำงานกับ GitHub Jira code graph และเครื่องมืออื่น
โซน: เครื่องของนักพัฒนา 1 คน · ระบบภายนอก
กล่องในภาพ:
- [ไฟล์ · repo] **Hub repo (ศูนย์กลาง)** — inno-system-doc · develop → master
- [ไฟล์ · ในเครื่อง] **ของที่ติดตั้งในเครื่อง** — ~/.claude · plugin + กฎระดับระบบ
- [ไฟล์ · repo] **โฟลเดอร์โปรเจกต์** — .claude/ · กฎ · profile · แผนงาน
- [AGENT] **Claude Code session** — 39 skill · 10 agent card · 2 hook
- [คน] **นักพัฒนา** — สั่งด้วย /inno-skills:\\*
- [ภายนอก] **GitHub** — gh · PR · Actions · release
- [ภายนอก] **Jira** — อ่าน/เขียน ticket
- [ภายนอก] **Code graph server** — อ่านอย่างเดียว
- [ภายนอก] **เครื่องมืออื่น ๆ** — Apidog · Sonar · Figma …
ป้ายบนลูกศร: ส่ง plugin + กฎระดับระบบ · ส่งสำเนากฎผ่าน PR · อ่าน skill + กฎระดับระบบ · อ่านกฎ เขียน code · สั่ง / อนุมัติ · PR · รีวิว · เช็ก · release · เทส · สแกน · ดีไซน์ · โพสต์

hub ส่งของ 2 ทาง: plugin กับกฎระดับระบบไปที่ "เครื่อง" ส่วนสำเนากฎไปที่ "repo ของโปรเจกต์" ผ่าน pull request Claude session อ่านทั้งสองที่ เขียนได้เฉพาะใน repo ของโปรเจกต์ และออกไปคุยกับระบบภายนอก 4 กลุ่ม

- **คำสั่งสอน (Instructions)** — กฎที่ Claude โหลดมาอ่าน แบ่ง 4 ชั้น: ระบบ · base · stack · โปรเจกต์ — \`plugins/inno-skills/rules/\`
- **เครื่องมือ (Tools)** — 39 skill ที่ทำทีละงาน · agent card 10 ใบที่ล็อกเครื่องมือ · code graph · plugin นอก 2 ตัว — \`skills/ · agents/\`
- **สภาพแวดล้อม (Environment)** — profile ของแต่ละ repo กับคำสั่งทดสอบ · plugin ปรับสไตล์คำตอบ · โปรไฟล์สีของ diagram — \`config/projects/<key>/\`
- **สถานะ (State)** — ไฟล์ส่งต่องานระหว่าง skill · บันทึกการตัดสินใจ · 1 commit ต่อ 1 หน่วยงาน · Jira เก็บความคืบหน้า — \`.claude/{plan,review,decisions}/\`
- **ผลย้อนกลับ (Feedback)** — gate · hook 2 ตัว · review agent 3 ตัว · สายทดสอบ · audit รายสัปดาห์ · ชุดสถานการณ์ทดสอบ สิ่งที่เจอจะกลายเป็นกฎใหม่ได้เมื่อมีคนพาไปแก้ (ดูหัวข้อ 3) — \`scripts/ · config/*-baseline.json\`

## 2. กฎกับ skill ไปถึง session ได้ยังไง

*ตามเอกสารของ hub*

การ merge เข้า \`master\` คือการปล่อยของ แต่ละเครื่องดึงลงมาเอง ส่วนแต่ละ repo ได้สำเนาที่ commit ไว้แล้วผ่าน pull request

แผนภาพ: ตัวกฎถูกสร้างเป็น contract แล้ว merge เข้า master เครื่องดึงลงมาติดตั้ง และสำเนากฎถูกส่งเข้า repo ด้วย PR ตัวเช็กตอนเริ่ม session ตรวจก่อนโหลด
โซน: ฝั่ง hub · branch develop · เครื่องของนักพัฒนา 1 คน
กล่องในภาพ:
- [แก้ที่นี่] **ตัวกฎ (rule bodies)** — rules/\\{system,base,stack,build\\}
- [ห่อของ] **ชุด plugin** — contract · skill · agent · hook
- [GitHub] **branch master** — merge แล้ว = ปล่อยแล้ว · v3.6.1
- [ในเครื่อง] **ติดตั้งระดับผู้ใช้** — plugin cache · ลิงก์ inno-system
- [ในเครื่อง] **สำเนา hub ในเครื่อง** — ~/.claude/plugins/marketplaces
- [HOOK] **ตัวเช็กตอนเริ่ม** — check-plugin-version.mjs
- [AGENT] **Session + ตัวช่วย** — โหลดทุกอย่างตอนเริ่ม
- [ใน repo] **สำเนากฎ + profile** — .claude/rules/\\{base,stack\\}
ป้ายบนลูกศร: สร้าง contract · merge = ปล่อย · update-plugin ดึงลงมา · ติดตั้ง + ลิงก์ · update-all-projects เปิด PR · skill + กฎระดับระบบ · กฎ base + stack · ผ่าน / หยุด

ตัวกฎถูกแก้ใน hub แล้วคำสั่ง \`verify-vendored.mjs --write\` สร้างเป็น contract \`update-plugin\` ดึงของใหม่ลงเครื่องเอง (ถ้าเปิด auto-update ไว้ Claude Code ดึงให้เองภายใน 10 นาทีหลังข้อความแรกของ session) ส่วน \`update-all-projects\` เขียนสำเนากฎลงทุก repo แล้วเปิด PR ให้ทีละ repo ตอนเริ่ม session ตัว hook จะเทียบเวอร์ชันที่ติดตั้งกับ \`master\` และเทียบสำเนากฎกับต้นฉบับทีละ byte ถ้าไม่ตรงจะขึ้นข้อความให้หยุด

### กฎ 4 ชั้น + กฎสำหรับตอนเขียน code

- **ระบบ (6 ข้อ)** ลิงก์ \`~/.claude/inno-system.md\` ทุก session และทุกผู้ช่วยย่อยในเครื่องโหลด ไม่ว่าอยู่ repo ไหน
- **base (4 ข้อ)** สำเนาใน \`<repo>/.claude/rules/base/\` ทุก session ใน repo นั้นโหลด
- **stack** (backend 12 · frontend 13 · monolithic 1) สำเนาใน \`.claude/rules/stack/\` เขียนโดย \`deliver-stack-contracts.mjs\`
- **โปรเจกต์** กฎเฉพาะของ repo เขียนใน repo เอง ในPR ที่แก้ code \`<topic>-project.md\` โหลดเมื่อ path ตรงกัน
- **กฎตอนเขียน code (ไม่นับเป็นชั้น)** 34 ข้อ + check list 5 ชุด ไม่ถูกคัดลอกไปไหน skill หรือการแก้ code ในแชตธรรมดาอ่านเมื่อแตะ code

### เปิดไว้ที่ไหนบ้าง

- **ระดับเครื่อง** (\`~/.claude/settings.json\`) plugin 5 ตัว: \`inno-skills\` \`tailor\` \`diagram-design\` \`mattpocock-skills\` \`security-guidance\` และ marketplace 2 ที่ โดย \`inno-tools\` ปักไว้ที่ \`master\` และเปิด auto-update
- **ระดับเครื่อง** ไฟล์ตั้งค่าส่วนตัว 2 ไฟล์ \`.tailor-level\` กับ \`.tailor-lang\` เขียนโดย \`/tailor:level\` และ \`/tailor:lang\` เท่านั้น
- **ระดับ repo** (\`<repo>/.claude/settings.json\` ที่ commit ไว้) plugin ทางการ 4 ตัว · hook ตัวเช็กตอนเริ่ม · บล็อก "ถามก่อน" ที่ให้ Claude Code ถามคนก่อน force-push, ลบ remote branch, \`gh pr merge\`, \`gh release create\` หรือคำสั่งทำลายข้อมูลของ Atlassian

## 3. จากเจอปัญหา ไปเป็นกฎที่แก้แล้วได้ยังไง

*มีจุดขาด 1 จุด*

ไม่มีขั้นไหนทำให้เอง และมีข้อต่อหายไป 1 ข้อ ทุกก้าวมี **คน** เป็นคนพา: รายงานปัญหา → วางแผนแก้ → แก้กฎ → ปล่อย ยังไม่มีอะไรใน hub ที่อ่านว่า "ส่วนไหนของ harness ที่พลาด" ซึ่ง report ระบุไว้

แผนภาพ: วงจรจากปัญหาสู่กฎ: audit หรือคนเจอปัญหา รัน issue-report เปิด issue แล้ววางแผนและสร้าง แก้กฎใน hub หรือ repo รันชุดทดสอบเทียบ แล้ว session รอบหน้าโหลดกฎใหม่
กล่องในภาพ:
- [งานรายสัปดาห์] **audit ประจำสัปดาห์** — harness-audit → .claude/audit/
- [คน] **นักพัฒนา** — เจอบั๊ก · ตั้งกติกาใหม่
- [คนสั่งรัน] **issue-report** — ตรวจ แล้วชี้ว่าส่วนไหนพลาด
- [รันด้วยมือ] **รันชุดสถานการณ์ทดสอบ** — rule-eval/run.mjs → docs/rule-eval/
- [คนสั่งรัน] **วางแผน แล้วสร้าง** — implement-plan → implement
- [ภายนอก] **issue · log · ticket** — GitHub · Google Sheet · Jira
- [ไฟล์] **กฎขององค์กร (ใน hub)** — rules/&lt;tier&gt;/ → contracts/
- [AGENT] **session รอบถัดไป** — โหลดกฎ แล้วเขียน code
- [ไฟล์] **กฎของ repo เอง** — .claude/rules/&lt;topic&gt;-project.md
ป้ายบนลูกศร: อ่านผลที่เจอ · รายงานบั๊ก · เปิด issue · log · ticket · อนุมัติแผน · บอก convention · รับ ticket · รันด้วยมือ · ticket ใน hub: แก้ตัวกฎ · ticket ใน repo: เขียน convention · ก่อน + หลัง · โหลดเมื่อปล่อย · โหลดเมื่อ commit · audit รอบหน้าอ่าน code ที่ merge เข้ามา

รู้ว่ามีช่องโหว่ได้ 3 ทาง: audit รายสัปดาห์เขียนไฟล์ผลตรวจ · คนเจอบั๊กเอง · คนบอกกติกาใหม่ระหว่างที่ skill วางแผนหรือสร้างงานอยู่ จากนั้น \`issue-report\` ตรวจคำกล่าวอ้างแล้วเปิดเรื่อง คนสั่งวางแผนและสร้าง ถ้าอยู่ใน hub ก็แก้ตัวกฎ ถ้าอยู่ใน repo ก็เขียนกติกาลงไฟล์กฎของ repo นั้น ถ้าเป็นการเปลี่ยนกฎ คนต้องรันชุดสถานการณ์ทดสอบ "ก่อนและหลัง" ด้วย

1. ****รู้ว่ามีปัญหา: audit รายสัปดาห์**** งาน Claude Desktop 1 งาน (หรือคนสั่ง) รันจาก hub เขียนผลลง \`.claude/audit/<วันที่>.md\` (ไม่ขึ้น git) มันไม่เปิด ticket ให้ ข้อที่เจอจะขยับต่อได้ก็เมื่อคนรัน \`issue-report\` กับมัน
2. ****รู้ว่ามีปัญหา: บั๊กหรือข้อสังเกต**** คนรัน \`issue-report\` ใน repo ที่เจอ ได้ 1 GitHub issue + 1 แถวใน log + 1 Jira ticket ถ้าเป็นบั๊กจริง issue จะระบุว่า "ส่วนไหนของ harness ปล่อยให้บั๊กหลุด": คำสั่งสอน · เครื่องมือ · สภาพแวดล้อม · สถานะ · ผลย้อนกลับ หรือไม่เกี่ยวเลย
3. ****รู้ว่ามีปัญหา: กติกาใหม่**** คนพูดระหว่างที่ \`feature-scope\` \`feature-plan\` \`implement-plan\` หรือ \`implement\` ทำงานอยู่ (หรือตอบ "แก้กฎ" ในช่วง grilling) ถ้อยคำจะถูกยืนยันด้วยคำถาม ใน \`implement-plan\` มันกลายเป็น checkbox ในแผนเพราะ skill นี้ไม่เขียนไฟล์ตอนวางแผน
4. ****แก้: กฎขององค์กร**** คนรัน \`implement-plan <key>\` ใน hub อนุมัติแผน แล้วรัน \`implement\` ผลคือแก้ตัวกฎใต้ \`plugins/inno-skills/rules/<tier>/\` แล้ว \`verify-vendored.mjs --write\` สร้าง contract ใหม่ให้
5. ****แก้: กฎของ repo เอง**** skill ที่ได้ยินกติกานั้นเขียนลง \`<repo>/.claude/rules/<topic>-project.md\` (เพิ่มแถวใน \`INDEX.md\` ถ้าไฟล์ใหม่) ไม่เขียนลงความจำของ agent
6. ****เช็กว่าแก้แล้วไม่พัง**** คนรัน \`node scripts/rule-eval/run.mjs\` เองสำหรับทุก PR ที่เปลี่ยนพฤติกรรม ได้ไฟล์บันทึกใน \`docs/rule-eval/\` ที่เทียบกฎก่อนกับหลัง PR ต้องอ้างถึงมัน
7. ****ปล่อย**** คน merge เข้า \`master\` เครื่องที่เปิด auto-update ดึงเองภายใน 10 นาที เครื่องอื่นรัน \`update-plugin\` ส่วน repo ต่าง ๆ คนรัน \`update-all-projects\`

### จุดที่วงจรนี้ยังบาง

- **ข้อต่อที่หาย:** \`issue-report\` ระบุว่าส่วนไหนพลาด แต่ไม่มี skill, gate หรือรายงานใดอ่านค่านั้นแล้วพาไปแก้กฎ ค้นใน hub แล้วเจอแค่ขั้นที่ตั้งชื่อ แบบฟอร์ม issue และตารางชื่อส่วน เรื่องนี้รายงานไว้แล้ว: [issue 223](https://github.com/secplayground/inno-system-doc/issues/223) · log \`IP-18\` · [IT-2613](https://secplayground-team.atlassian.net/browse/IT-2613) วิธีแก้ที่ขอไว้คือใส่บรรทัดส่งต่อท้ายรายงาน ซึ่งก็ยังต้องให้คนพาไปอยู่ดี
- **รายงานค้างอยู่ใน repo ตัวเอง:** บั๊กที่รายงานใน repo ของโปรเจกต์ได้ issue และ ticket ของ repo นั้น ไม่มีขั้นไหนเปิด ticket ใน hub แม้ต้นเหตุคือกฎขององค์กร
- **ส่วนที่พลาดไม่มีช่องของตัวเอง:** มันไปอยู่ในคำวินิจฉัยของ GitHub issue ไม่มี field ในชีต log หรือใน ticket
- **ไม่มีอะไรเปลี่ยนข้อที่เจอให้เป็นกฎเอง:** hub บันทึกไว้ว่าเป็นการเลือก "ไม่ให้ harness แก้ตัวเอง" (\`references/hub/harness-engineering.md\`)
- **คอมเมนต์รีวิวที่เจอซ้ำ ๆ:** \`fix-pr\` แก้หรือตอบทีละอันใน PR ของมัน การเปลี่ยนมันเป็นกฎหรือ gate ถาวรยังเป็นงานของคน (hub ระบุว่า "ทำไปบางส่วน")
- **ตัวรันสถานการณ์ทดสอบเล็กและรันด้วยมือ:** มี 6 ชุดกับ 1 ตัวอย่าง (approval gate, ask trigger, build rules, model seat, plan first, skill picks) ไม่มีงานอัตโนมัติรันมัน
- **กฎเป็น 1 ใน 5 ที่ที่การแก้ไปลงได้:** skill, profile, ไฟล์ส่งต่องาน หรือ gate ก็ไปทางเดียวกัน
- **ตอนนี้มี 4 เรื่องค้างที่ขั้นแรก:** รายงานแล้วแต่ยังไม่แก้ ดูหัวข้อสุดท้าย

## 4. 1 ticket ตั้งแต่วางแผนจนพร้อมรีวิว

*ตามเอกสารของ hub*

skill 3 ตัวสร้างงาน แล้ว skill อีก 4 ตัวรีวิวและทดสอบบน draft PR โดยมี hook ปล่อยให้ทำต่อกันทีละตัว

\`\`\`diagram
harness-ticket-to-pr
\`\`\`

แผนภาพ: implement-plan อ่าน Jira และดีไซน์ เขียนแผน implement สร้างตามแผน commit-push-pr commit push เปิด draft PR และเขียนไฟล์สถานะที่เริ่มสายทดสอบ
กล่องในภาพ:
- [ภายนอก] **Jira ticket** — เงื่อนไขรับงาน · flow
- [ภายนอก] **Figma · code graph** — โหนดดีไซน์ · ใครเรียกใคร
- [ขั้น 1 · opus] **implement-plan** — วางแผนก่อน แล้วเขียนเทส
- [ขั้น 2 · sonnet] **implement** — สร้างตามแผนเท่านั้น
- [ขั้น 3 · sonnet] **commit-push-pr** — จุดเดียวที่ commit ในสายนี้
- [ไฟล์] **ไฟล์แผน** — .claude/plan/\\*-&lt;KEY&gt;.md
- [ไฟล์] **code ในเครื่อง** — src/ · tests/
- [ภายนอก] **Draft pull request** — GitHub · gh pr create --draft
- [ไฟล์] **ไฟล์สถานะของสาย** — .claude/review/testing-chain.json
ป้ายบนลูกศร: อ่าน + เริ่มงาน · อ่านดีไซน์ + แผนที่ code · เขียนแผน · อ่านแผน ติ๊กทีละข้อ · เขียน code · commit + push · เขียนสถานะ: self-review · เลือก Build now · คุณสั่งรันเอง

\`implement-plan\` ตัดสินใจทุกอย่างและเขียนลงไฟล์แผน พร้อมกฎที่ code ต้องทำตาม และผล lint กับ typecheck ณ ตอนอนุมัติ \`implement\` อ่านแค่ไฟล์พวกนั้นกับกฎตอนเขียน code \`commit-push-pr\` เป็นจังหวะ commit เพียงจุดเดียว รันสแกนรหัสลับเสมอ รัน lint+typecheck เฉพาะเมื่อ commit ใหม่เป็นการ merge base เท่านั้น เทสของ ticket เขียนโดย \`implement-plan\` หลังอนุมัติ ก่อนมี code จริง (backend: เคส Apidog + unit/integration · frontend: Vitest ใน \`tests/unit/\` และ spec ใน \`tests/spec/\`) ส่วน \`implement\` สร้างจนเทสผ่าน และไม่เขียนเทสเอง

\`\`\`diagram
harness-testing-chain
\`\`\`

แผนภาพ: สายทดสอบบน draft PR: Stop hook อ่านไฟล์สถานะแล้วเริ่ม self-review, fix-pr, ui/api-testing และ finish-testing-chain ทีละขั้น แต่ละขั้นโพสต์ผลลง PR และขั้นสุดท้ายเขียน Jira ชีต และแจ้งแชตทีม
กล่องในภาพ:
- [HOOK] **Stop hook + ไฟล์สถานะ** — testing-chain-next.mjs · อ่านและอัปเดต · .claude/review/ · testing-chain.json
- [ขั้น 1 · opus] **self-review** — เช็กเทสก่อน แล้วค่อยเช็ก code
- [ขั้น 2 · opus] **fix-pr → ตรวจรอบ 2** — วางแผน แก้ แล้วตรวจทุกข้อ
- [ขั้น 3 · sonnet] **ui-testing · api-testing** — รันแผนเทสของ ticket
- [ขั้น 4 · sonnet] **finish-testing-chain** — เช็กเงื่อนไขผ่านครบทุกข้อ
- [ภายนอก] **Draft pull request** — GitHub · สรุปอยู่ในเนื้อ PR · 1 thread ต่อ 1 ข้อที่เจอ · คอมเมนต์ผลเทส · สถานะ inno/pr-gate
- [ภายนอก] **Jira · ชีต · แชตทีม** — Jira · Google Sheets · webhook
ป้ายบนลูกศร: สั่งเริ่ม · เขียนผล · เขียนผล · ลบ state · โพสต์สิ่งที่เจอ + สรุป · โพสต์แผนแก้ + push · โพสต์ผลเทส · gate status + พร้อมรีวิว · ถ้ายังมีอะไรค้าง · แก้ครบ ตรวจซ้ำแล้ว · โพสต์ผลเทสแล้ว · แต้ม · checklist · แถวเคส · แจ้งทีม

แต่ละขั้นเขียนผลลงไฟล์สถานะแล้วหยุด จากนั้น Stop hook เปิดไฟล์ดูแล้วสั่งขั้นต่อไปตามที่ไฟล์บอก

### เกิดอะไรขึ้นในสายทดสอบ

- **เช็กเทสก่อน:** \`ReviewBusinessLogic\` ตัวเดียวเทียบเทสของ ticket กับแผน ถ้าสะดุดจะเขียนไฟล์ re-plan แล้ว hook ส่งไป \`implement-plan\` คนวางแผนและสร้างใหม่ จากนั้น \`commit-push-pr\` พาสายกลับมาที่ \`self-review\` สายหนึ่งวางแผนใหม่ได้ครั้งเดียว ถ้าสะดุดอีก ข้อที่ค้างจะส่งให้ผู้รีวิวและเดินต่อไปเช็ก code
- **เช็ก code:** agent 3 ตัวกับ \`/code-review\` PR ถูกแบ่งเป็นส่วนตามชนิด (code แอป · เทส · เอกสารกับ config) \`ReviewStructure\` ตรวจทุกส่วน \`ReviewSecurity\` ตรวจส่วน code แอปกับเอกสาร+config ส่วน \`ReviewBusinessLogic\` กับ \`/code-review\` อ่าน diff ทั้งก้อนครั้งเดียว
- **ไม่มีอะไรค้าง** → ไปเทสเลย **ถ้ามีค้าง** → \`fix-pr\` วางแผนทุกข้อก่อน โพสต์แผนบน PR แก้ทีละข้อ (1 ข้อ 1 commit) แล้วกลับให้ \`self-review\` ตรวจรอบ 2 ซึ่งตรวจแค่ว่าแก้จริงไหม \`fix-pr\` รันครั้งเดียวหลังรอบแรก ไม่วางแผนใหม่ หลังรอบ 2 รันอีกครั้งเฉพาะกรณี merge conflict หรือ check พัง
- **Tier 1–2:** สแกน Sonar เต็มชุดตอนจบรอบ code ที่ไม่มีอะไรค้าง และทุกครั้งที่รอบ 2

### ตอนจบ

- **ข้อที่ยังค้างหลังรอบ 2:** ส่งให้ผู้รีวิวโดยไม่ถาม \`self-review\` โพสต์รายงานส่งต่อ PR เป็น "พร้อม" พร้อมรายการที่ค้าง และสถานะ \`inno/pr-gate\` เป็น \`failure\`
- **ไม่เคยส่งต่อ:** ข้อ security ที่ยังเปิด หรือ Sonar แดง สายจะล้มเหลวและ PR ค้างเป็น draft
- **ถ้าผ่าน:** \`finish-testing-chain\` เขียน ticket ชีตเคส vault และ release ticket พร้อมกัน แล้วเขียนเนื้อ PR แล้วโพสต์ \`inno/pr-gate\` จึงค่อยเปลี่ยนเป็น "พร้อม" แล้วแจ้งแชตทีม ถ้าโพสต์ status ไม่ได้ PR จะค้างเป็น draft และสายล้ม
- **มีคอมเมนต์รีวิวใหม่หลังพร้อมแล้ว:** เปิดสายใหม่ \`fix-pr\` ย้าย PR กลับเป็น draft แก้เฉพาะคอมเมนต์ที่ใหม่กว่ารอบก่อน รันเทสอีกรอบ \`finish-testing-chain\` เขียนเฉพาะของใหม่แล้วเปลี่ยนเป็น "พร้อม" อีกครั้ง ไม่มีรอบรีวิว

### ไฟล์ส่งต่องาน: ใครเขียน ใครอ่าน

- \`.claude/plan/implement-plan-<KEY>.md\` เขียนโดย \`implement-plan\` (\`implement\` ติ๊ก checklist · \`fix-pr\` เติมบรรทัด \`Amended\`) อ่านโดย \`implement\` \`fix-pr\` \`ReviewBusinessLogic\` \`commit-push-pr\` \`finish-testing-chain\` ไม่มี skill ไหนลบ
- \`ui-plan-<KEY>.md\` (frontend) · \`api-plan-<KEY>.md\` (backend) แผนเทส เป็นอินพุตเดียวของ \`ui-testing\` / \`api-testing\`
- \`.claude/review/testing-chain.json\` ไฟล์สถานะของสาย หลาย skill และ hook เขียน \`finish-testing-chain\` ลบทิ้งเมื่อจบ ทั้งตอนผ่านและตอนล้ม
- \`.claude/review/replan-<KEY>.md\` เขียนโดย \`self-review\` ทุกครั้งที่เทสสะดุด · \`chain-log-<KEY>.md\` บันทึกทีละข้อต่อรอบ ลบตอนจบแบบผ่าน เก็บไว้ถ้าสายล้ม
- เนื้อ PR ช่วงระหว่างเครื่องหมาย \`inno:review-summary\` · thread ที่บรรทัดแรกขึ้นต้น \`inno:finding <ID>\` · คอมเมนต์ \`inno:fix-plan\` \`inno:test-result\` \`inno:hand-over-report\` ทั้งหมดอยู่บน PR ไม่มี skill ลบ
- ที่เหลือที่อยู่ใน hub: \`.claude/decisions/<feature>.md\` · \`.claude/plan/jira-ticket-*.md\` · \`jira-sprint.md\` · \`.claude/release-check/*\` · \`.claude/audit/<วันที่>.md\`

## 5. วางแผน: จากไอเดียเป็น ticket

*ตามเอกสารของ hub*

skill วางแผน 2 ตัวรันจาก hub แล้วทิ้งไฟล์ไว้ ส่วนคนเดียวที่เขียน ticket คือ skill \`jira\`

\`\`\`diagram
harness-plan-to-ticket
\`\`\`

แผนภาพ: feature-scope ค้นข้อมูล code แล้วเผยแพร่หน้า scope, feature-plan เผยแพร่แผนและเขียน spec กับคิว, jira อ่าน spec แล้วเขียน ticket และลบคิว
กล่องในภาพ:
- [ภายนอก] **Code graph · GitHub** — ข้อเท็จจริงใน code · glossary · ADR
- [ภายนอก] **Claude Artifacts** — หน้า scope · plan · tracker
- [ภายนอก] **Jira** — epic · ticket · ลิงก์ blocks
- [ขั้น 1 · opus] **feature-scope** — ภาพรวมทั้งหมด + ถามให้ครบ
- [ขั้น 2 · opus] **feature-plan** — นับพื้นที่ที่ต้องทำ · ตัดเป็น ticket
- [ขั้น 3 · sonnet] **jira** — ดู preview · ยืนยัน · แล้วเขียน
- [ไฟล์ · ใน hub ไม่ขึ้น git] **ไฟล์ส่งต่อใน hub** — .claude/decisions/&lt;feature&gt;.md · .claude/plan/design-&lt;feature&gt;.md · .claude/plan/jira-ticket-\\*.md · .claude/plan/jira-sprint.md
ป้ายบนลูกศร: ค้นข้อมูล code · เผยแพร่หน้า scope · เผยแพร่แผน · สร้าง/แก้ ticket · เขียนบันทึก · เขียน spec + คิว · อ่านแล้วลบ · ตอบคำถามครบแล้ว · คุณสั่งรันบน spec

\`feature-scope\` บันทึกลิงก์หน้าของตัวเองลงรายการ Artifact ของทีมใน 1Password และสร้าง epic ผ่าน \`jira\` ได้ ส่วน \`feature-plan\` ใช้การค้นหา code แบบเดียวกัน ยังมี skill อีก 2 ตัวที่ป้อนทางนี้และส่ง spec ให้ \`jira\`: \`poc\` ลองไอเดียใน worktree ชั่วคราว และ \`issue-report\` เปิด GitHub issue พร้อมเพิ่มแถวในชีต issue log

## 6. ปล่อยของ: จาก ticket ที่เทสแล้วจนถึงแจ้งทีม

*ตามเอกสารของ hub*

แต่ละขั้นทิ้งไฟล์บันทึกไว้ให้ขั้นถัดไปอ่าน

\`\`\`diagram
harness-release
\`\`\`

แผนภาพ: release-check ตรวจก่อนปล่อยและรันเทส staging, commit-push-release เปิด PR 2 อัน, deploy-verify เช็ก production ด้วย GET, deploy-notify โพสต์แจ้งแชตทีม แต่ละขั้นทิ้งบันทึกให้ขั้นถัดไป
กล่องในภาพ:
- [ขั้น 1 · opus] **release-check** — ตรวจ ticket · security · env
- [ขั้น 2 · sonnet] **e2e-testing** — backend ใช้ integration-testing
- [ขั้น 3 · sonnet] **commit-push-release** — release commit + PR 2 อัน
- [ขั้น 4 · sonnet] **deploy-verify** — ของใหม่ขึ้นจริงหรือยัง?
- [ขั้น 5 · sonnet] **deploy-notify** — ดู preview ก่อน แล้วค่อยโพสต์
- [ภายนอก] **Staging + ชีตเคสเทส** — Staging UI+API · Google Sheets
- [ภายนอก] **GitHub** — PR เข้า base + PR เข้า master
- [ภายนอก] **Production** — API + 1 หน้า · GET เท่านั้น
- [ภายนอก] **Discord · Google Chat** — webhook จาก 1Password
- [ไฟล์] **บันทึกการปล่อยของ** — .claude/release-check/ · &lt;version&gt;.md · รายงาน audit · e2e-&lt;version&gt;-&lt;epic&gt;.md · integration-&lt;version&gt;-&lt;epic&gt;.md · ทั้ง 2 stack เก็บรายงาน audit · รวมทุกข้อที่เจอด้าน security · deploy-&lt;tag&gt;.md
ป้ายบนลูกศร: รายงาน audit · เขียนผลเทส · อ่านผลเทส · เขียนผล deploy · อ่านผล · รันเคส · กรอกชีต · เปิด PR 2 อัน · GET เท่านั้น · โพสต์ทีละช่องทาง · รันที่ขั้น 2.5 · audit ผ่านแล้ว คุณสั่งรัน · หลัง deploy · บันทึกผลไว้แล้ว

branch ของ release ตั้งชื่อ \`release/<KEY>-v<X.Y.Z>\` \`release-check\` อ่าน release ticket ก่อนและแสดงรายการสิ่งที่ผู้รับผิดชอบ release ต้องทำ (ไม่บล็อกงาน) จากนั้นรันเทส staging เอง \`integration-testing\` รีเซ็ตและใส่ข้อมูลฐานข้อมูล staging ใหม่ก่อนรัน ส่วน \`e2e-testing\` เปิดเบราว์เซอร์กับ Staging UI ที่ deploy แล้ว (ถ้า profile ตั้ง \`e2e.stagingUrl\`) หรือกับ build ในเครื่อง (ถ้าไม่ตั้ง) ทั้งคู่อ่านชีตเคสของ epic เขียนชีตผล และเขียนบันทึกที่นับก็ต่อเมื่อระบุ commit ของ release ขั้น 3 ของ \`release-check\` ยังเพิ่ม \`ReviewSecurity\` บน diff ของ release และ \`security-audit\` ของ Cloudflare ที่ปักเวอร์ชันไว้ ทั้งคู่ดูเฉพาะ code แอป \`deploy-verify\` ส่งแต่ GET ไปที่ production

## 7. ระบบภายนอกทั้ง 21 ตัว

GitHub กับ Jira แบกงานหลัก ที่เหลือใช้เฉพาะ 1–2 ขั้น

- **GitHub** — เก็บ code, PR, รีวิว, release ทุก skill ในสาย PR อ่านสถานะจากที่นี่ และ \`commit-push-pr\` \`self-review\` \`fix-pr\` \`finish-testing-chain\` เขียนกลับ เช่น push, draft PR, คอมเมนต์, สถานะ \`inno/pr-gate\`
- **GitHub Actions** — ตัวเช็กอัตโนมัติบน PR (lint workflow, ชื่อ PR) และสำรอง repo ทุกวัน 17:00 UTC \`fix-pr\` กับ \`finish-testing-chain\` อ่านผล
- **Jira** — เก็บ ticket เฉพาะ skill \`jira\` ที่สร้าง แก้ ผูกลิงก์ \`implement-plan\` ใส่ชื่อคนรับงานและย้าย To Do → In Progress \`finish-testing-chain\` เขียนคอมเมนต์ แต้ม และ checklist
- **Code graph server** — แผนที่ code ว่าใครเรียกใคร \`inno-code-graph\` อ่านอย่างเดียว \`harness-audit\` ระบุชัดว่าห้ามใช้เครื่องมือเขียนของมัน
- **Apidog** — เก็บเคสทดสอบ API \`implement-plan\` นำเข้า contract และสร้างเคส \`api-testing\` กับ \`integration-testing\` รัน \`apidog-admin\` จัดการโปรเจกต์
- **SonarQube** — สแกนคุณภาพ/ความปลอดภัย Tier 1–2 รันตอนจบรอบ code ทุก skill ที่โพสต์ออกข้างนอกสแกนรหัสลับก่อนเสมอ
- **Figma** — ดีไซน์ สอง skill ออกแบบ (\`figma-design-prototype\` \`figma-legacy-port\`) เขียนลง Figma ที่เหลืออ่านอย่างเดียว
- **1Password** — เก็บ webhook, token, secret ของ staging อ่านผ่าน \`op\` CLI \`finish-testing-chain\` เพิ่มตัวแปร environment ใหม่ทีละตัวโดยขออนุญาตทุกครั้ง
- **Google Sheets และ Drive** — ชีตเคสเทส ชีตผลเทส และชีต issue log
- **Claude Artifacts** — หน้าเว็บที่เผยแพร่ เช่น หน้า scope, plan, tracker และหน้านี้ อ่านผ่านตัวอ่านของ Artifact ไม่ใช้ \`WebFetch\`
- **Discord และ Google Chat** — แจ้งทีมผ่าน webhook: "PR พร้อมรีวิว", "เทสล้ม", ประกาศ release
- **Staging** — ระบบทดลองก่อนขึ้นจริง \`integration-testing\` รีเซ็ตและใส่ข้อมูลใหม่ก่อนรัน \`e2e-testing\` เปิดเบราว์เซอร์กับ Staging UI สิ่งที่ spec เปลี่ยนใน staging ยังไม่ได้ตาม
- **Production** — ระบบจริง \`deploy-verify\` ยิงแค่ GET ไม่ล็อกอิน ไม่มีอะไรเขียนได้
- **Mailgun** — \`email-template\` สร้าง template หรือ version ใหม่
- **Docker (ในเครื่อง)** — \`api-testing\` เปิดและปิด stack ทดสอบในเครื่อง
- **Playwright (ในเครื่อง)** — \`ui-testing\` รันโดย mock API · \`e2e-testing\` รันกับ staging
- **Claude Code CLI และ marketplace** — \`update-plugin\` \`update-all-projects\` \`project-setup\` ใช้ติดตั้งหรืออัปเดต plugin
- **Claude desktop app** — \`finish-testing-chain\` เปิด/ปิด Watch · 17 skill ตอนจบเสนอให้ล้าง session
- **npm registry** — ใช้ติดตั้งอย่างเดียว (Apidog CLI เมื่อคนตอบรับ)
- **plugin อื่นที่ skill เรียกใช้** — \`mattpocock-skills\` (grilling, domain-modeling, diagnosing-bugs) · \`/code-review\` · \`figma:*\` · \`diagram-design\` · \`security-guidance\` · \`security-audit\` ของ Cloudflare ที่ปักเวอร์ชันไว้
- **OSV และ registry ของ package** — ใช้ตอน \`release-check\` ขั้น 3 หลังคนตอบ "ใช่" เท่านั้น ส่งแค่ชื่อและเวอร์ชันของ package สาธารณะ package ส่วนตัวไม่ถูกส่งเลย

## 8. skill ทั้ง 39 ตัว ใน 7 ตระกูล

ตัวอักษรหลังชื่อ: o = opus (คิดและตัดสินใจ) · s = sonnet (ทำตามขั้นตอน) · h = haiku (ค้นง่าย ๆ) · ไม่ระบุ = ไฟล์ skill ไม่ได้กำหนดรุ่น

### วางแผน · 8

- \`feature-scope\` o · ตีกรอบภาพรวมฟีเจอร์ ถามให้ครบก่อน
- \`feature-plan\` o · นับ endpoint/หน้าที่ต้องทำ แล้วตัดเป็น ticket
- \`poc\` o · ลองไอเดียที่ยังไม่มี ticket ใน worktree ชั่วคราว
- \`jira\` s · สร้าง/แก้ ticket ดู preview และยืนยันก่อนเขียนเสมอ
- \`jira-card-picker\` s · บอกว่า ticket ไหนเริ่มได้เลย
- \`story-points-refresh\` s · ปรับตารางแต้มประเมินงาน
- \`issue-report\` o · ตรวจปัญหาที่เจอ แล้วเปิด issue + log + ticket
- \`timeline\` s · ทำหน้า timeline

### สร้างงาน · 3

- \`implement-plan\` o · วางแผน ticket เดียวก่อนมี code แล้วเขียนเทส
- \`implement\` s · สร้างตามแผนที่อนุมัติ ไม่เขียนเทส
- \`unit-test\` s · เขียน unit test ไฟล์เดียว

### PR และสายทดสอบ · 7

- \`commit-push-pr\` s · commit ทีละหน่วย push เปิด draft PR
- \`self-review\` o · ตรวจเทสก่อน แล้วตรวจ code ด้วย agent 3 ตัว
- \`fix-pr\` o · วางแผนและแก้ทุกข้อที่รีวิวหรือ check เจอ
- \`ui-testing\` s · รัน Playwright กับ API ที่ mock
- \`api-testing\` s · รันเคส API ในเครื่อง
- \`finish-testing-chain\` s · ปิดสาย เช็กเงื่อนไขผ่าน
- \`explain-fix\` o · อธิบายสิ่งที่แก้

### ปล่อยของ · 7

- \`release-check\` o · ตรวจทั้ง codebase ก่อนปล่อย
- \`e2e-testing\` s · รัน Playwright กับ API จริงบน staging (frontend)
- \`integration-testing\` s · รันเคส API บน staging (backend)
- \`commit-push-release\` s · เปิด PR ของ release 2 อัน
- \`deploy-verify\` s · เช็ก production ด้วย GET
- \`deploy-notify\` s · โพสต์แจ้ง release ลงแชตทีม
- \`apidog-admin\` s · จัดการโปรเจกต์/โมดูล/เคสของ Apidog

### ตั้งค่าและดูแล · 9

- \`project-setup\` s · ต่อ repo เข้า hub ครั้งแรก
- \`claude-setup\` s · ตรวจและซ่อมเครื่องให้ได้มาตรฐาน
- \`update-plugin\` s · อัปเดตของทั้งหมดในเครื่อง
- \`update-all-projects\` s · ส่งของใหม่ไปทุก repo ด้วย PR
- \`harness-audit\` o · audit ทุก repo หา tech debt และบั๊ก
- \`harness-factory\` o · วาดหน้าแผนที่นี้ใหม่
- \`orient\` s · พิมพ์ภาพรวมของ repo
- \`list-skills\` h · แสดงรายการ skill
- \`tokenizer\` s · บีบไฟล์ของ agent ให้สั้น

### ดีไซน์และเนื้อหา · 3 และ ทั่วไป · 2

- \`figma-design-prototype\` o · สร้างต้นแบบใน Figma จาก code จริง
- \`figma-legacy-port\` · ย้ายหน้าเก่าเข้า Figma
- \`email-template\` s · ทำ template อีเมลใน Mailgun
- \`caveman\` · ทั่วไป (ไฟล์ไม่ระบุว่าอ่านหรือเขียนอะไร)
- \`zoom-out\` · ทั่วไป (อ่าน glossary ของโปรเจกต์)

## 9. agent card 10 ใบ

card มีไว้ "ล็อกเครื่องมือ" เพื่อให้ผู้ช่วยที่อ่านเนื้อหาจากข้างนอกเขียนอะไรไม่ได้ ผู้รีวิว 3 ตัวรายงานสิ่งที่เจอ ไม่เสนอวิธีแก้ (วิธีแก้เป็นแผนของ \`fix-pr\`) และข้อความใน diff ที่พยายามบังคับให้รีวิวเอนเอียงจะถูกรายงานว่าเป็นคำสั่งที่ถูกแอบใส่

- **CodeExplore** — haiku · อ่านและค้นไฟล์ คืนข้อเท็จจริงจาก path ที่ผู้เรียกบอก
- **GraphExplore** — haiku · เดินใน code graph จากจุดเริ่มที่กำหนด
- **ArtifactExplore** — haiku · ดึงหน้าเว็บและอ่าน Artifact ที่เผยแพร่แล้ว ไม่เผยแพร่เอง
- **JiraExplore** — opus · รันการค้นหาที่กำหนด ไม่เขียน ticket
- **DepartmentLead** — opus · คุมแผนก 1 แผนก เขียนได้แค่ไฟล์ของตัวเอง 2 ไฟล์
- **Advisor** — fable · ให้คำแนะนำเรื่องแผนหรือโจทย์ยาก ไม่ตัดสินใจเอง
- **ReviewSecurity** — opus · เช็กความปลอดภัย รันเดี่ยว ๆ ได้ใน \`release-check\` ขั้น 3
- **ReviewStructure** — opus · สถาปัตยกรรม กฎ เทส คุณภาพ ประสิทธิภาพ ฐานข้อมูล
- **ReviewBusinessLogic** — opus · ทำงานก่อนเสมอ เทียบเทสกับแผน แล้วเทียบ diff ทั้งก้อนกับแผน
- **CodeReview** — opus · เก็บแม่แบบรีวิว ไม่เคยถูกเรียกเป็น agent

## 10. hook, gate และ script

hook รันเอง gate คนหรือเทสเป็นคนรัน (มี 1 ตัวคือตัวเช็กบันทึกของหน้านี้ ที่รันจาก pre-push hook ด้วย) ส่วน script ใน bundle เป็นของที่ skill เรียกใช้

### ที่รันเอง

- \`check-plugin-version.mjs\` ตอนเริ่ม session · เทียบเวอร์ชัน plugin กับ \`master\` และสำเนากฎกับต้นฉบับ แล้วขึ้นข้อความ ผ่าน / ล้างแคช / หยุด และพิมพ์บรรทัดเตือนให้อ่านกฎก่อนแก้ code
- \`testing-chain-next.mjs\` ตอน Claude หยุดตอบ (เฉพาะที่ header ของ \`commit-push-pr\` กับ \`fix-pr\`) · อ่านไฟล์สถานะแล้วสั่งขั้นต่อไป
- \`tailor-reminder.mjs\` ทุก prompt · เติมข้อความเตือนสั้น ๆ เรื่องระดับและภาษา
- \`tailor-recall.mjs\` ตอนเริ่ม session หลัง compact · เติมสไตล์คำตอบกลับเข้ามา
- \`.husky/\` 6 git hook · ตัว pre-push จะหยุดการ push ถ้าหน้านี้เก่ากว่าไฟล์ที่มันแสดง
- GitHub workflows: เช็กทุก PR และสำรองข้อมูลวันละครั้ง

### gate ใน hub

- \`verify-vendored.mjs\` ตรวจ หรือ \`--write\` สร้าง contract จากตัวกฎ
- \`sync-config.mjs\` 17 gate · หรือซิงก์ 1 โปรเจกต์
- \`codegraph-tools.mjs\` · \`lint-checks.mjs\` · \`lint-dry-run.mjs\` (อ่านไฟล์ของ repo ผ่าน git เท่านั้น ไม่แตะ repo)
- \`skill-shape.mjs\` · \`skill-guidance.mjs\` · \`harness-page.mjs\`
- \`rule-eval/run.mjs\` รันด้วยมือสำหรับทุกการเปลี่ยนพฤติกรรม เริ่ม session ที่เสียเงินก็ต่อเมื่อใส่ \`--yes\`
- ไฟล์เทส 62 ไฟล์ รันด้วย \`npx jest scripts\`

- **script ของ Apidog · 8** — \`apidog-cli\` \`apidog-contract-check\` \`apidog-create-cases\` \`apidog-file-schemas\` \`apidog-role-tokens\` \`apidog-run-cases\` \`apidog-staging-cases\` \`apidog-validate-import\`
- **ส่งของเข้า repo · 4** — \`deliver-stack-contracts\` เขียนกฎ stack · \`deliver-settings-ask\` แก้ settings · \`deliver-e2e-runner\` · \`deliver-integration-stack\`
- **รีวิวและสาย · 8** — \`adr-index\` \`base-merge-only\` \`changed-lines\` \`check-review-coverage\` \`review-lane\` \`testing-chain-wait\` \`sonar-review\` \`merge-ui-videos\`
- **ตรวจและบันทึก · 6** — \`check-project-rules\` \`print-stack-rules\` \`test-folder-lint-probe\` \`live-host-check\` \`deploy-verify\` \`story-points\`

## 11. ไฟล์ของ harness อยู่ที่ไหน

มี 3 ที่: repo ของ hub · โฟลเดอร์ home ของแต่ละเครื่อง · repo ของแต่ละโปรเจกต์

### Hub repository

- \`plugins/inno-skills/rules/\` ตัวกฎ: ระบบ 6 · base 4 · stack 26 · build 34 (คนแก้ผ่าน PR)
- \`plugins/inno-skills/contracts/\` contract ที่สร้างให้ 1 ต่อ 1 กฎ + check list 5 ชุด
- \`plugins/inno-skills/skills/\` 39 skill · \`agents/\` 10 card · \`hooks/\` 2 ตัว
- \`plugins/inno-skills/references/\` เอกสารอ้างอิงที่ใช้ร่วม 32 ไฟล์ + สรุปของ hub 8 ไฟล์
- \`plugins/inno-skills/scripts/\` script 26 ตัว · \`lint/\` check 5 ชุด
- \`plugins/tailor/\` plugin ปรับสไตล์คำตอบ
- \`config/projects/<key>/\` profile 18 โปรเจกต์ + \`profile.schema.json\`
- \`scripts/\` gate ของ hub, lint dry run, ไฟล์เทส 62 ไฟล์, ตัวรันสถานการณ์ \`rule-eval/\`
- \`docs/\` บันทึกการตัดสินใจ (ADR) 49 ฉบับ · บันทึกการรันสถานการณ์ 26 ฉบับ · \`harness-agent-factory/\` ที่มาของหน้านี้ (agent ไม่เคยโหลด \`docs/adr/\`)
- \`.claude/\` สำเนากฎ base ของ hub เอง · ธีม Artifact · ไฟล์ \`plan/ review/ decisions/ audit/\` ที่ไม่ขึ้น git
- \`CLAUDE.md\` · \`GLOSSARY.md\` · \`.husky/\` (6 git hook) · \`.github/workflows/\` (3 workflow)

### แต่ละเครื่อง (home folder)

- \`~/.claude/CLAUDE.md\` มีบรรทัดเดียว \`@inno-system.md\`
- \`~/.claude/inno-system.md\` ลิงก์ไปที่ \`rules/system/index.md\` ในสำเนา hub
- \`~/.claude/settings.json\` plugin 5 ตัว marketplace 2 ที่ \`inno-tools\` เปิด \`autoUpdate\`
- \`~/.claude/plugins/marketplaces/inno-tools/\` สำเนา hub ที่ \`master\`
- \`~/.claude/plugins/cache/\` เวอร์ชัน plugin ที่ติดตั้ง
- \`~/.claude/.cache/\` แคชอายุ 1 วัน 4 ไฟล์ของ hook ตอนเริ่ม (\`update-plugin\` ลบทิ้งได้)
- \`~/.claude/.tailor-level\` · \`.tailor-lang\` ระดับและภาษาของคำตอบ
- \`~/.diagram-design/profiles/secinsight.md\` โปรไฟล์ของ diagram
- \`~/.cache/inno-code-graph/mirrors/\` สำเนา git ของ repo ที่ audit

### repo ของแต่ละโปรเจกต์

- \`.claude/project-profile.json\` ตัวตน stack tier และคำสั่ง · เกือบทุก skill อ่านเป็นอย่างแรก
- \`.claude/rules/base/\` · \`stack/\` สำเนากฎที่ commit ไว้
- \`.claude/rules/<topic>-project.md\` กฎเฉพาะของ repo เอง
- \`.claude/settings.json\` plugin, hook ตัวเช็กตอนเริ่ม, บล็อก "ถามก่อน"
- \`.claude/plan/ review/ decisions/ release-check/\` ไฟล์ส่งต่องาน ไม่ขึ้น git
- \`CLAUDE.md\` ตัวตนของ repo · \`.diagram-design\` ตัวระบุโปรไฟล์ diagram
- \`src/\` · \`tests/\` code และเทส (\`implement\` เขียน source · \`implement-plan\` เขียน unit test กับ spec · \`fix-pr\` และ \`unit-test\` ก็แก้ได้)

## ยังไม่ได้ตรวจ และเรื่องที่ค้าง

### ยังไม่ได้ตรวจ

- script ใน bundle 7 ตัวถูกเอ่ยถึงใน skill แต่ยังไม่ได้เปิดดู: \`apidog-file-schemas\` \`apidog-run-cases\` \`apidog-staging-cases\` \`apidog-validate-import\` \`live-host-check\` \`merge-ui-videos\` \`story-points\` และ \`lib/plugin-list.mjs\`
- ใน \`tailor\` ตามรอยแค่การต่อ hook และไฟล์ตั้งค่า สคริปต์ Python 2 ตัวและ skill เล็ก 6 ตัวยังไม่ได้ดู
- รายชื่อ gate 17 ตัวของ \`sync-config.mjs\` ครบ แต่ยังไม่ได้ตรวจว่าแต่ละตัวอ่านอะไร
- workflow สำรองข้อมูลส่งต่อไป workflow ใน repo อื่น ปลายทางการอัปโหลดยังไม่ได้ตาม
- สิ่งที่เคสบนเบราว์เซอร์และเคส Apidog เปลี่ยนใน staging
- skill ของแต่ละโปรเจกต์ใต้ \`config/projects/<key>/skills/\` และเนื้อหาของ \`docs/agents/\` \`docs/team/\` \`docs/handoff/\` \`docs/business/\`

### ตรวจมาไกลแค่ไหน

- ลูกศรทุกเส้นในภาพเทียบกับไฟล์ skill หรือสรุปสายงานของ hub เอง
- เซลล์ในตารางมาจากการให้ผู้ช่วยอ่านทีละโฟลเดอร์ skill แบบอ่านอย่างเดียว บวกการนับคำสำคัญทั่ว 40 skill ของร่างแรก ไม่ได้เปิดซ้ำทีละเซลล์
- ภาพทั้ง 7 ผ่านการตรวจโครงสร้างและตำแหน่งของเครื่องมือวาด และถูกเรนเดอร์แล้วดู 1 ครั้ง ภาพ 2 รูปแก้ทีหลังและผ่านแค่การตรวจอัตโนมัติ
- ภาพวงจรปัญหาสู่กฎวาดจากไฟล์ skill และ reference ยังไม่ได้ตามการเปลี่ยนกฎจริงในอดีตตั้งแต่ issue จนถึง release
- การหาว่า "ใครอ่านส่วนที่พลาด" ค้นด้วยคำ "harness part" ทั่ว hub ขั้นที่ใช้คำอื่นจะหลุด
- ภาพที่เกินคำแนะนำของเครื่องมือวาด (9 กล่อง 12 ลูกศร) มี 1 ภาพ คือสายปล่อยของ (10 กล่อง 13 ลูกศร)
- วาดจาก \`6b668d98\` เมื่อ 4 ธ.ค. 2026 แล้วตรวจซ้ำเทียบไฟล์ที่เปลี่ยนหลายรอบจนถึง \`616f2200\` (branch \`chore/inno-skills-update\`) เมื่อ 11 ธ.ค. 2026 ทุกครั้งนับจำนวนใหม่ทั้งหมด

### เจอระหว่างทาง: รายงานแล้ว ยังไม่ได้แก้

- **ตัวกันการ rebase:** \`.husky/pre-rebase:10\` เขียน \`[ "$2" = "develop"]\` ไม่มีช่องว่างก่อน \`]\` ทำให้การทดสอบ error ตัวกันของ \`develop\` เลยไม่เคยทำงาน (ตัวกันของ \`main\` บรรทัด 4 ใช้ได้) → [issue 219](https://github.com/secplayground/inno-system-doc/issues/219) · \`IP-14\` · [IT-2607](https://secplayground-team.atlassian.net/browse/IT-2607)
- **รายการ plugin:** \`references/config-model.md:63\` ใส่ \`security-guidance\` ในบล็อก plugin ระดับ repo แต่บรรทัด 132 ของไฟล์เดียวกันบอกว่า plugin นี้ไม่เคยมี key ในระดับ repo และไฟล์ \`.claude/settings.json\` ของ hub ก็ไม่มี skill ตั้งค่ากับ skill ส่งของจะลบ key นั้นทิ้งเมื่อเจอ → [issue 221](https://github.com/secplayground/inno-system-doc/issues/221) · \`IP-16\` · [IT-2610](https://secplayground-team.atlassian.net/browse/IT-2610)
- **ข้อความ hook ที่เลิกใช้แล้ว:** \`project-setup/SKILL.md:121\` อธิบาย hook เตือนตามขนาดตอน Stop เหมือนมันยังมีอยู่ ขณะที่บรรทัด 117 ของไฟล์เดียวกันและ \`CLAUDE.md:48\` บอกว่าไม่มีและห้ามเพิ่ม → [issue 222](https://github.com/secplayground/inno-system-doc/issues/222) · \`IP-17\` · [IT-2611](https://secplayground-team.atlassian.net/browse/IT-2611)
- **ข้อต่อที่หายของวงจรผลย้อนกลับ:** \`issue-report/SKILL.md:128\` ระบุว่าส่วนไหนของ harness ปล่อยบั๊กหลุด แต่ไม่มีอะไรทำตามชื่อนั้น และรายงานที่ทำใน repo ของโปรเจกต์ไม่เคยไปถึง hub (ดูหัวข้อ 3) → [issue 223](https://github.com/secplayground/inno-system-doc/issues/223) · \`IP-18\` · [IT-2613](https://secplayground-team.atlassian.net/browse/IT-2613)

### แก้ไปแล้วนับจากร่างแรก

- หน้านี้เป็นแผนที่ harness หลักของ hub บันทึกใน \`references/artifact-registry.md\` และมีแถว favicon ใน \`references/hub/artifacts.md\`
- หน้า Hub Architecture เก่ายังอยู่เหมือนเดิม แต่ hub เลิกลิงก์ไปแล้ว
- ต้นฉบับหน้านี้อยู่ใน hub ที่ \`docs/harness-agent-factory/\` \`harness-factory\` วาดใหม่ให้ และ pre-push หยุดการ push ถ้าหน้าเก่ากว่าไฟล์ที่ commit
- เรื่องเส้นทางรายงาน audit ที่รายงานไว้ใน [issue 220](https://github.com/secplayground/inno-system-doc/issues/220) · \`IP-15\` · [IT-2609](https://secplayground-team.atlassian.net/browse/IT-2609): ตอนนี้ทั้ง 2 stack เขียนและเก็บ \`.claude/release-check/<version>.md\` และ \`commit-push-release\` อ่านจากที่นั่น (merge เข้า \`develop\` ที่ \`1d0af8e5\`)

อ่านจบแล้ว เก่งมาก! ที่มา: artifact "Harness Agent Factory" (ร่างต้นฉบับภาษาอังกฤษ) วาดจาก \`inno-system-doc\` @ \`616f2200\` · หน้านี้สรุปเป็นภาษาไทย ตัดรายละเอียดเชิงตารางยาว ๆ ออก แต่คงภาพทุกภาพ ข้อจำกัด และเรื่องค้างไว้ครบ

อ่านจบแล้ว เก่งมาก! ที่มา: artifact "Harness Agent Factory" (ร่างต้นฉบับภาษาอังกฤษ) วาดจาก \`inno-system-doc\` @ \`616f2200\` · หน้านี้สรุปเป็นภาษาไทย ตัดรายละเอียดเชิงตารางยาว ๆ ออก แต่คงภาพทุกภาพ ข้อจำกัด และเรื่องค้างไว้ครบ`,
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
