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
      contentEn: `<span class="rp-badge">✿ Inno harness · แผนที่อ้างอิง ✿</span>
<p class="rp-title">Harness Agent Factory<br>สรุปแบบเข้าใจง่าย</p>
<p class="rp-lead">มี repo กลาง 1 ที่ (เรียกว่า <b>hub</b>) เก็บกฎกับ skill ทั้งหมดไว้ แล้วส่งไปให้ทุกเครื่องและทุก repo ของโปรเจกต์ Claude อ่านกฎพวกนั้นแล้วทำงานผ่านไฟล์ในเครื่อง GitHub และ Jira ถ้าเจอจุดพลาดจากการทำงาน กฎจะถูกแก้ได้ก็ต่อเมื่อ <b>คน</b> เป็นคนพาเรื่องนั้นไปแก้เอง</p>
<div class="rp-chips">
<span class="rp-chip">ข้อมูล ณ 11 ธ.ค. 2026</span><span class="rp-chip">inno-skills 3.6.1</span><span class="rp-chip">tailor 0.4.0</span><span class="rp-chip">39 skill</span><span class="rp-chip">10 agent card</span><span class="rp-chip">2 hook (+2 ใน tailor)</span><span class="rp-chip">18 project profile</span>
</div>
<nav class="rp-jump" aria-label="ไปที่หัวข้อ">
<a href="#words">ศัพท์สั้น ๆ</a><a href="#overview">ภาพรวม</a><a href="#delivery">กฎไปถึงเครื่องเราได้ยังไง</a><a href="#loop">จากปัญหาสู่กฎใหม่</a><a href="#ticket">1 ticket</a><a href="#planning">วางแผน</a><a href="#release">ปล่อยของ</a><a href="#systems">ระบบภายนอก</a><a href="#skills">ทุก skill</a><a href="#agents">agent card</a><a href="#hooks">hook และ script</a><a href="#folders">โฟลเดอร์</a><a href="#gaps">ยังไม่ได้ตรวจ</a>
</nav>
<div class="rp-head"><span class="rp-num">0</span><h2 id="words">ศัพท์ที่ต้องรู้ก่อนอ่านภาพ</h2></div>
<div class="rp-grid">
<div class="rp-card rp-mini"><b>hub</b><span>repo กลางของทีม ชื่อ <code>inno-system-doc</code> เก็บกฎ skill และตั้งค่าของทุกโปรเจกต์</span></div>
<div class="rp-card rp-mini"><b>skill</b><span>คำสั่งสำเร็จรูปที่ทำงานเดียวให้จบ เรียกด้วย <code>/inno-skills:ชื่อ</code></span></div>
<div class="rp-card rp-mini"><b>agent card</b><span>ผู้ช่วยย่อยที่ถูกล็อกเครื่องมือไว้ เช่น อ่านได้อย่างเดียว เขียนไม่ได้</span></div>
<div class="rp-card rp-mini"><b>hook</b><span>สคริปต์ที่รันเองเมื่อเกิดเหตุการณ์ เช่น ตอนเริ่ม session หรือตอน Claude หยุดตอบ</span></div>
<div class="rp-card rp-mini"><b>profile</b><span>ไฟล์ประจำ repo บอกว่า repo นี้คืออะไร ใช้ stack ไหน สั่งเทสด้วยคำสั่งอะไร</span></div>
<div class="rp-card rp-mini"><b>contract</b><span>กฎฉบับย่อที่ระบบสร้างให้อัตโนมัติจากตัวกฎ Claude โหลดฉบับนี้ ไม่ใช่ตัวกฎเต็ม</span></div>
<div class="rp-card rp-mini"><b>draft PR</b><span>pull request ที่ยังไม่พร้อมให้คนรีวิว จะเปลี่ยนเป็น "พร้อม" ก็ต่อเมื่อผ่านทุกด่าน</span></div>
<div class="rp-card rp-mini"><b>opus · sonnet · haiku · fable</b><span>รุ่นของโมเดล: opus คิดและตัดสินใจ · sonnet ทำตามขั้นตอน · haiku ค้นหาง่าย ๆ · fable ให้คำแนะนำเท่านั้น</span></div>
</div>
<div class="rp-card rp-legend" aria-label="วิธีอ่านแผนภาพ">
<span><i class="rp-sq rp-ag"></i>Claude session</span>
<span><i class="rp-sq rp-sk"></i>skill</span>
<span><i class="rp-sq rp-fl"></i>ไฟล์</span>
<span><i class="rp-sq rp-ex"></i>ระบบภายนอก</span>
<span><i class="rp-sq rp-pe"></i>คน</span>
<span><i class="rp-sq rp-hk"></i>hook</span>
<span><i class="rp-ln rp-w"></i>เขียนหรือแก้สิ่งที่ลูกศรชี้</span>
<span><i class="rp-ln rp-r"></i>อ่านอย่างเดียว</span>
<span><i class="rp-ln rp-x"></i>ออกไปคุยกับระบบภายนอก</span>
<span><i class="rp-ln rp-n"></i>ขั้นถัดไป</span>
</div>
<div class="rp-head"><span class="rp-num">1</span><h2 id="overview">ภาพรวมทั้งหมด</h2><span class="rp-tag rp-doc">ตามเอกสารของ hub</span></div>
<p>hub 1 ที่ส่งของให้ทุกเครื่องและทุก repo ส่วนที่ "ลงมือทำ" มีอย่างเดียวคือ Claude session</p>

\`\`\`diagram
harness-overview
\`\`\`

<p class="rp-cap">hub ส่งของ 2 ทาง: plugin กับกฎระดับระบบไปที่ "เครื่อง" ส่วนสำเนากฎไปที่ "repo ของโปรเจกต์" ผ่าน pull request Claude session อ่านทั้งสองที่ เขียนได้เฉพาะใน repo ของโปรเจกต์ และออกไปคุยกับระบบภายนอก 4 กลุ่ม</p>
<div class="rp-grid">
<div class="rp-card rp-mini"><b>คำสั่งสอน (Instructions)</b><span>กฎที่ Claude โหลดมาอ่าน แบ่ง 4 ชั้น: ระบบ · base · stack · โปรเจกต์</span><code>plugins/inno-skills/rules/</code></div>
<div class="rp-card rp-mini"><b>เครื่องมือ (Tools)</b><span>39 skill ที่ทำทีละงาน · agent card 10 ใบที่ล็อกเครื่องมือ · code graph · plugin นอก 2 ตัว</span><code>skills/ · agents/</code></div>
<div class="rp-card rp-mini"><b>สภาพแวดล้อม (Environment)</b><span>profile ของแต่ละ repo กับคำสั่งทดสอบ · plugin ปรับสไตล์คำตอบ · โปรไฟล์สีของ diagram</span><code>config/projects/&lt;key&gt;/</code></div>
<div class="rp-card rp-mini"><b>สถานะ (State)</b><span>ไฟล์ส่งต่องานระหว่าง skill · บันทึกการตัดสินใจ · 1 commit ต่อ 1 หน่วยงาน · Jira เก็บความคืบหน้า</span><code>.claude/{plan,review,decisions}/</code></div>
<div class="rp-card rp-mini"><b>ผลย้อนกลับ (Feedback)</b><span>gate · hook 2 ตัว · review agent 3 ตัว · สายทดสอบ · audit รายสัปดาห์ · ชุดสถานการณ์ทดสอบ สิ่งที่เจอจะกลายเป็นกฎใหม่ได้เมื่อมีคนพาไปแก้ (ดูหัวข้อ 3)</span><code>scripts/ · config/*-baseline.json</code></div>
</div>
<div class="rp-head"><span class="rp-num">2</span><h2 id="delivery">กฎกับ skill ไปถึง session ได้ยังไง</h2><span class="rp-tag rp-doc">ตามเอกสารของ hub</span></div>
<p>การ merge เข้า <code>master</code> คือการปล่อยของ แต่ละเครื่องดึงลงมาเอง ส่วนแต่ละ repo ได้สำเนาที่ commit ไว้แล้วผ่าน pull request</p>

\`\`\`diagram
harness-delivery
\`\`\`

<p class="rp-cap">ตัวกฎถูกแก้ใน hub แล้วคำสั่ง <code>verify-vendored.mjs --write</code> สร้างเป็น contract <code>update-plugin</code> ดึงของใหม่ลงเครื่องเอง (ถ้าเปิด auto-update ไว้ Claude Code ดึงให้เองภายใน 10 นาทีหลังข้อความแรกของ session) ส่วน <code>update-all-projects</code> เขียนสำเนากฎลงทุก repo แล้วเปิด PR ให้ทีละ repo ตอนเริ่ม session ตัว hook จะเทียบเวอร์ชันที่ติดตั้งกับ <code>master</code> และเทียบสำเนากฎกับต้นฉบับทีละ byte ถ้าไม่ตรงจะขึ้นข้อความให้หยุด</p>
<div class="rp-two">
<div class="rp-card rp-panel"><h3>กฎ 4 ชั้น + กฎสำหรับตอนเขียน code</h3><ul class="rp-list">
<li><b>ระบบ (6 ข้อ)</b> ลิงก์ <code>~/.claude/inno-system.md</code> ทุก session และทุกผู้ช่วยย่อยในเครื่องโหลด ไม่ว่าอยู่ repo ไหน</li>
<li><b>base (4 ข้อ)</b> สำเนาใน <code>&lt;repo&gt;/.claude/rules/base/</code> ทุก session ใน repo นั้นโหลด</li>
<li><b>stack</b> (backend 12 · frontend 13 · monolithic 1) สำเนาใน <code>.claude/rules/stack/</code> เขียนโดย <code>deliver-stack-contracts.mjs</code></li>
<li><b>โปรเจกต์</b> กฎเฉพาะของ repo เขียนใน repo เอง ในPR ที่แก้ code <code>&lt;topic&gt;-project.md</code> โหลดเมื่อ path ตรงกัน</li>
<li><b>กฎตอนเขียน code (ไม่นับเป็นชั้น)</b> 34 ข้อ + check list 5 ชุด ไม่ถูกคัดลอกไปไหน skill หรือการแก้ code ในแชตธรรมดาอ่านเมื่อแตะ code</li></ul></div>
<div class="rp-card rp-panel"><h3>เปิดไว้ที่ไหนบ้าง</h3><ul class="rp-list">
<li><b>ระดับเครื่อง</b> (<code>~/.claude/settings.json</code>) plugin 5 ตัว: <code>inno-skills</code> <code>tailor</code> <code>diagram-design</code> <code>mattpocock-skills</code> <code>security-guidance</code> และ marketplace 2 ที่ โดย <code>inno-tools</code> ปักไว้ที่ <code>master</code> และเปิด auto-update</li>
<li><b>ระดับเครื่อง</b> ไฟล์ตั้งค่าส่วนตัว 2 ไฟล์ <code>.tailor-level</code> กับ <code>.tailor-lang</code> เขียนโดย <code>/tailor:level</code> และ <code>/tailor:lang</code> เท่านั้น</li>
<li><b>ระดับ repo</b> (<code>&lt;repo&gt;/.claude/settings.json</code> ที่ commit ไว้) plugin ทางการ 4 ตัว · hook ตัวเช็กตอนเริ่ม · บล็อก "ถามก่อน" ที่ให้ Claude Code ถามคนก่อน force-push, ลบ remote branch, <code>gh pr merge</code>, <code>gh release create</code> หรือคำสั่งทำลายข้อมูลของ Atlassian</li></ul></div>
</div>
<div class="rp-head"><span class="rp-num">3</span><h2 id="loop">จากเจอปัญหา ไปเป็นกฎที่แก้แล้วได้ยังไง</h2><span class="rp-tag rp-warn">มีจุดขาด 1 จุด</span></div>
<p>ไม่มีขั้นไหนทำให้เอง และมีข้อต่อหายไป 1 ข้อ ทุกก้าวมี <b>คน</b> เป็นคนพา: รายงานปัญหา → วางแผนแก้ → แก้กฎ → ปล่อย ยังไม่มีอะไรใน hub ที่อ่านว่า "ส่วนไหนของ harness ที่พลาด" ซึ่ง report ระบุไว้</p>

\`\`\`diagram
harness-rule-loop
\`\`\`

<p class="rp-cap">รู้ว่ามีช่องโหว่ได้ 3 ทาง: audit รายสัปดาห์เขียนไฟล์ผลตรวจ · คนเจอบั๊กเอง · คนบอกกติกาใหม่ระหว่างที่ skill วางแผนหรือสร้างงานอยู่ จากนั้น <code>issue-report</code> ตรวจคำกล่าวอ้างแล้วเปิดเรื่อง คนสั่งวางแผนและสร้าง ถ้าอยู่ใน hub ก็แก้ตัวกฎ ถ้าอยู่ใน repo ก็เขียนกติกาลงไฟล์กฎของ repo นั้น ถ้าเป็นการเปลี่ยนกฎ คนต้องรันชุดสถานการณ์ทดสอบ "ก่อนและหลัง" ด้วย</p>
<ol class="rp-steps">
<li class="rp-card"><div><b>รู้ว่ามีปัญหา: audit รายสัปดาห์</b>งาน Claude Desktop 1 งาน (หรือคนสั่ง) รันจาก hub เขียนผลลง <code>.claude/audit/&lt;วันที่&gt;.md</code> (ไม่ขึ้น git) มันไม่เปิด ticket ให้ ข้อที่เจอจะขยับต่อได้ก็เมื่อคนรัน <code>issue-report</code> กับมัน</div></li>
<li class="rp-card"><div><b>รู้ว่ามีปัญหา: บั๊กหรือข้อสังเกต</b>คนรัน <code>issue-report</code> ใน repo ที่เจอ ได้ 1 GitHub issue + 1 แถวใน log + 1 Jira ticket ถ้าเป็นบั๊กจริง issue จะระบุว่า "ส่วนไหนของ harness ปล่อยให้บั๊กหลุด": คำสั่งสอน · เครื่องมือ · สภาพแวดล้อม · สถานะ · ผลย้อนกลับ หรือไม่เกี่ยวเลย</div></li>
<li class="rp-card"><div><b>รู้ว่ามีปัญหา: กติกาใหม่</b>คนพูดระหว่างที่ <code>feature-scope</code> <code>feature-plan</code> <code>implement-plan</code> หรือ <code>implement</code> ทำงานอยู่ (หรือตอบ "แก้กฎ" ในช่วง grilling) ถ้อยคำจะถูกยืนยันด้วยคำถาม ใน <code>implement-plan</code> มันกลายเป็น checkbox ในแผนเพราะ skill นี้ไม่เขียนไฟล์ตอนวางแผน</div></li>
<li class="rp-card"><div><b>แก้: กฎขององค์กร</b>คนรัน <code>implement-plan &lt;key&gt;</code> ใน hub อนุมัติแผน แล้วรัน <code>implement</code> ผลคือแก้ตัวกฎใต้ <code>plugins/inno-skills/rules/&lt;tier&gt;/</code> แล้ว <code>verify-vendored.mjs --write</code> สร้าง contract ใหม่ให้</div></li>
<li class="rp-card"><div><b>แก้: กฎของ repo เอง</b>skill ที่ได้ยินกติกานั้นเขียนลง <code>&lt;repo&gt;/.claude/rules/&lt;topic&gt;-project.md</code> (เพิ่มแถวใน <code>INDEX.md</code> ถ้าไฟล์ใหม่) ไม่เขียนลงความจำของ agent</div></li>
<li class="rp-card"><div><b>เช็กว่าแก้แล้วไม่พัง</b>คนรัน <code>node scripts/rule-eval/run.mjs</code> เองสำหรับทุก PR ที่เปลี่ยนพฤติกรรม ได้ไฟล์บันทึกใน <code>docs/rule-eval/</code> ที่เทียบกฎก่อนกับหลัง PR ต้องอ้างถึงมัน</div></li>
<li class="rp-card"><div><b>ปล่อย</b>คน merge เข้า <code>master</code> เครื่องที่เปิด auto-update ดึงเองภายใน 10 นาที เครื่องอื่นรัน <code>update-plugin</code> ส่วน repo ต่าง ๆ คนรัน <code>update-all-projects</code></div></li>
</ol>
<div class="rp-card rp-todo rp-panel"><h3>จุดที่วงจรนี้ยังบาง</h3><ul class="rp-flat">
<li><b>ข้อต่อที่หาย:</b> <code>issue-report</code> ระบุว่าส่วนไหนพลาด แต่ไม่มี skill, gate หรือรายงานใดอ่านค่านั้นแล้วพาไปแก้กฎ ค้นใน hub แล้วเจอแค่ขั้นที่ตั้งชื่อ แบบฟอร์ม issue และตารางชื่อส่วน เรื่องนี้รายงานไว้แล้ว: <a href="https://github.com/secplayground/inno-system-doc/issues/223">issue 223</a> · log <code>IP-18</code> · <a href="https://secplayground-team.atlassian.net/browse/IT-2613">IT-2613</a> วิธีแก้ที่ขอไว้คือใส่บรรทัดส่งต่อท้ายรายงาน ซึ่งก็ยังต้องให้คนพาไปอยู่ดี</li>
<li><b>รายงานค้างอยู่ใน repo ตัวเอง:</b> บั๊กที่รายงานใน repo ของโปรเจกต์ได้ issue และ ticket ของ repo นั้น ไม่มีขั้นไหนเปิด ticket ใน hub แม้ต้นเหตุคือกฎขององค์กร</li>
<li><b>ส่วนที่พลาดไม่มีช่องของตัวเอง:</b> มันไปอยู่ในคำวินิจฉัยของ GitHub issue ไม่มี field ในชีต log หรือใน ticket</li>
<li><b>ไม่มีอะไรเปลี่ยนข้อที่เจอให้เป็นกฎเอง:</b> hub บันทึกไว้ว่าเป็นการเลือก "ไม่ให้ harness แก้ตัวเอง" (<code>references/hub/harness-engineering.md</code>)</li>
<li><b>คอมเมนต์รีวิวที่เจอซ้ำ ๆ:</b> <code>fix-pr</code> แก้หรือตอบทีละอันใน PR ของมัน การเปลี่ยนมันเป็นกฎหรือ gate ถาวรยังเป็นงานของคน (hub ระบุว่า "ทำไปบางส่วน")</li>
<li><b>ตัวรันสถานการณ์ทดสอบเล็กและรันด้วยมือ:</b> มี 6 ชุดกับ 1 ตัวอย่าง (approval gate, ask trigger, build rules, model seat, plan first, skill picks) ไม่มีงานอัตโนมัติรันมัน</li>
<li><b>กฎเป็น 1 ใน 5 ที่ที่การแก้ไปลงได้:</b> skill, profile, ไฟล์ส่งต่องาน หรือ gate ก็ไปทางเดียวกัน</li>
<li><b>ตอนนี้มี 4 เรื่องค้างที่ขั้นแรก:</b> รายงานแล้วแต่ยังไม่แก้ ดูหัวข้อสุดท้าย</li></ul></div>
<div class="rp-head"><span class="rp-num">4</span><h2 id="ticket">1 ticket ตั้งแต่วางแผนจนพร้อมรีวิว</h2><span class="rp-tag rp-doc">ตามเอกสารของ hub</span></div>
<p>skill 3 ตัวสร้างงาน แล้ว skill อีก 4 ตัวรีวิวและทดสอบบน draft PR โดยมี hook ปล่อยให้ทำต่อกันทีละตัว</p>

\`\`\`diagram
harness-ticket-to-pr
\`\`\`

<p class="rp-cap"><code>implement-plan</code> ตัดสินใจทุกอย่างและเขียนลงไฟล์แผน พร้อมกฎที่ code ต้องทำตาม และผล lint กับ typecheck ณ ตอนอนุมัติ <code>implement</code> อ่านแค่ไฟล์พวกนั้นกับกฎตอนเขียน code <code>commit-push-pr</code> เป็นจังหวะ commit เพียงจุดเดียว รันสแกนรหัสลับเสมอ รัน lint+typecheck เฉพาะเมื่อ commit ใหม่เป็นการ merge base เท่านั้น เทสของ ticket เขียนโดย <code>implement-plan</code> หลังอนุมัติ ก่อนมี code จริง (backend: เคส Apidog + unit/integration · frontend: Vitest ใน <code>tests/unit/</code> และ spec ใน <code>tests/spec/</code>) ส่วน <code>implement</code> สร้างจนเทสผ่าน และไม่เขียนเทสเอง</p>

\`\`\`diagram
harness-testing-chain
\`\`\`

<p class="rp-cap">แต่ละขั้นเขียนผลลงไฟล์สถานะแล้วหยุด จากนั้น Stop hook เปิดไฟล์ดูแล้วสั่งขั้นต่อไปตามที่ไฟล์บอก</p>
<div class="rp-two">
<div class="rp-card rp-panel"><h3>เกิดอะไรขึ้นในสายทดสอบ</h3><ul class="rp-list">
<li><b>เช็กเทสก่อน:</b> <code>ReviewBusinessLogic</code> ตัวเดียวเทียบเทสของ ticket กับแผน ถ้าสะดุดจะเขียนไฟล์ re-plan แล้ว hook ส่งไป <code>implement-plan</code> คนวางแผนและสร้างใหม่ จากนั้น <code>commit-push-pr</code> พาสายกลับมาที่ <code>self-review</code> สายหนึ่งวางแผนใหม่ได้ครั้งเดียว ถ้าสะดุดอีก ข้อที่ค้างจะส่งให้ผู้รีวิวและเดินต่อไปเช็ก code</li>
<li><b>เช็ก code:</b> agent 3 ตัวกับ <code>/code-review</code> PR ถูกแบ่งเป็นส่วนตามชนิด (code แอป · เทส · เอกสารกับ config) <code>ReviewStructure</code> ตรวจทุกส่วน <code>ReviewSecurity</code> ตรวจส่วน code แอปกับเอกสาร+config ส่วน <code>ReviewBusinessLogic</code> กับ <code>/code-review</code> อ่าน diff ทั้งก้อนครั้งเดียว</li>
<li><b>ไม่มีอะไรค้าง</b> → ไปเทสเลย <b>ถ้ามีค้าง</b> → <code>fix-pr</code> วางแผนทุกข้อก่อน โพสต์แผนบน PR แก้ทีละข้อ (1 ข้อ 1 commit) แล้วกลับให้ <code>self-review</code> ตรวจรอบ 2 ซึ่งตรวจแค่ว่าแก้จริงไหม <code>fix-pr</code> รันครั้งเดียวหลังรอบแรก ไม่วางแผนใหม่ หลังรอบ 2 รันอีกครั้งเฉพาะกรณี merge conflict หรือ check พัง</li>
<li><b>Tier 1–2:</b> สแกน Sonar เต็มชุดตอนจบรอบ code ที่ไม่มีอะไรค้าง และทุกครั้งที่รอบ 2</li></ul></div>
<div class="rp-card rp-panel"><h3>ตอนจบ</h3><ul class="rp-list">
<li><b>ข้อที่ยังค้างหลังรอบ 2:</b> ส่งให้ผู้รีวิวโดยไม่ถาม <code>self-review</code> โพสต์รายงานส่งต่อ PR เป็น "พร้อม" พร้อมรายการที่ค้าง และสถานะ <code>inno/pr-gate</code> เป็น <code>failure</code></li>
<li><b>ไม่เคยส่งต่อ:</b> ข้อ security ที่ยังเปิด หรือ Sonar แดง สายจะล้มเหลวและ PR ค้างเป็น draft</li>
<li><b>ถ้าผ่าน:</b> <code>finish-testing-chain</code> เขียน ticket ชีตเคส vault และ release ticket พร้อมกัน แล้วเขียนเนื้อ PR แล้วโพสต์ <code>inno/pr-gate</code> จึงค่อยเปลี่ยนเป็น "พร้อม" แล้วแจ้งแชตทีม ถ้าโพสต์ status ไม่ได้ PR จะค้างเป็น draft และสายล้ม</li>
<li><b>มีคอมเมนต์รีวิวใหม่หลังพร้อมแล้ว:</b> เปิดสายใหม่ <code>fix-pr</code> ย้าย PR กลับเป็น draft แก้เฉพาะคอมเมนต์ที่ใหม่กว่ารอบก่อน รันเทสอีกรอบ <code>finish-testing-chain</code> เขียนเฉพาะของใหม่แล้วเปลี่ยนเป็น "พร้อม" อีกครั้ง ไม่มีรอบรีวิว</li></ul></div>
</div>
<div class="rp-card rp-panel"><h3>ไฟล์ส่งต่องาน: ใครเขียน ใครอ่าน</h3><ul class="rp-list">
<li><code>.claude/plan/implement-plan-&lt;KEY&gt;.md</code> เขียนโดย <code>implement-plan</code> (<code>implement</code> ติ๊ก checklist · <code>fix-pr</code> เติมบรรทัด <code>Amended</code>) อ่านโดย <code>implement</code> <code>fix-pr</code> <code>ReviewBusinessLogic</code> <code>commit-push-pr</code> <code>finish-testing-chain</code> ไม่มี skill ไหนลบ</li>
<li><code>ui-plan-&lt;KEY&gt;.md</code> (frontend) · <code>api-plan-&lt;KEY&gt;.md</code> (backend) แผนเทส เป็นอินพุตเดียวของ <code>ui-testing</code> / <code>api-testing</code></li>
<li><code>.claude/review/testing-chain.json</code> ไฟล์สถานะของสาย หลาย skill และ hook เขียน <code>finish-testing-chain</code> ลบทิ้งเมื่อจบ ทั้งตอนผ่านและตอนล้ม</li>
<li><code>.claude/review/replan-&lt;KEY&gt;.md</code> เขียนโดย <code>self-review</code> ทุกครั้งที่เทสสะดุด · <code>chain-log-&lt;KEY&gt;.md</code> บันทึกทีละข้อต่อรอบ ลบตอนจบแบบผ่าน เก็บไว้ถ้าสายล้ม</li>
<li>เนื้อ PR ช่วงระหว่างเครื่องหมาย <code>inno:review-summary</code> · thread ที่บรรทัดแรกขึ้นต้น <code>inno:finding &lt;ID&gt;</code> · คอมเมนต์ <code>inno:fix-plan</code> <code>inno:test-result</code> <code>inno:hand-over-report</code> ทั้งหมดอยู่บน PR ไม่มี skill ลบ</li>
<li>ที่เหลือที่อยู่ใน hub: <code>.claude/decisions/&lt;feature&gt;.md</code> · <code>.claude/plan/jira-ticket-*.md</code> · <code>jira-sprint.md</code> · <code>.claude/release-check/*</code> · <code>.claude/audit/&lt;วันที่&gt;.md</code></li></ul></div>
<div class="rp-head"><span class="rp-num">5</span><h2 id="planning">วางแผน: จากไอเดียเป็น ticket</h2><span class="rp-tag rp-doc">ตามเอกสารของ hub</span></div>
<p>skill วางแผน 2 ตัวรันจาก hub แล้วทิ้งไฟล์ไว้ ส่วนคนเดียวที่เขียน ticket คือ skill <code>jira</code></p>

\`\`\`diagram
harness-plan-to-ticket
\`\`\`

<p class="rp-cap"><code>feature-scope</code> บันทึกลิงก์หน้าของตัวเองลงรายการ Artifact ของทีมใน 1Password และสร้าง epic ผ่าน <code>jira</code> ได้ ส่วน <code>feature-plan</code> ใช้การค้นหา code แบบเดียวกัน ยังมี skill อีก 2 ตัวที่ป้อนทางนี้และส่ง spec ให้ <code>jira</code>: <code>poc</code> ลองไอเดียใน worktree ชั่วคราว และ <code>issue-report</code> เปิด GitHub issue พร้อมเพิ่มแถวในชีต issue log</p>
<div class="rp-head"><span class="rp-num">6</span><h2 id="release">ปล่อยของ: จาก ticket ที่เทสแล้วจนถึงแจ้งทีม</h2><span class="rp-tag rp-doc">ตามเอกสารของ hub</span></div>
<p>แต่ละขั้นทิ้งไฟล์บันทึกไว้ให้ขั้นถัดไปอ่าน</p>

\`\`\`diagram
harness-release
\`\`\`

<p class="rp-cap">branch ของ release ตั้งชื่อ <code>release/&lt;KEY&gt;-v&lt;X.Y.Z&gt;</code> <code>release-check</code> อ่าน release ticket ก่อนและแสดงรายการสิ่งที่ผู้รับผิดชอบ release ต้องทำ (ไม่บล็อกงาน) จากนั้นรันเทส staging เอง <code>integration-testing</code> รีเซ็ตและใส่ข้อมูลฐานข้อมูล staging ใหม่ก่อนรัน ส่วน <code>e2e-testing</code> เปิดเบราว์เซอร์กับ Staging UI ที่ deploy แล้ว (ถ้า profile ตั้ง <code>e2e.stagingUrl</code>) หรือกับ build ในเครื่อง (ถ้าไม่ตั้ง) ทั้งคู่อ่านชีตเคสของ epic เขียนชีตผล และเขียนบันทึกที่นับก็ต่อเมื่อระบุ commit ของ release ขั้น 3 ของ <code>release-check</code> ยังเพิ่ม <code>ReviewSecurity</code> บน diff ของ release และ <code>security-audit</code> ของ Cloudflare ที่ปักเวอร์ชันไว้ ทั้งคู่ดูเฉพาะ code แอป <code>deploy-verify</code> ส่งแต่ GET ไปที่ production</p>
<div class="rp-head"><span class="rp-num">7</span><h2 id="systems">ระบบภายนอกทั้ง 21 ตัว</h2></div>
<p>GitHub กับ Jira แบกงานหลัก ที่เหลือใช้เฉพาะ 1–2 ขั้น</p>
<div class="rp-grid">
<div class="rp-card rp-mini"><b>GitHub</b><span>เก็บ code, PR, รีวิว, release ทุก skill ในสาย PR อ่านสถานะจากที่นี่ และ <code>commit-push-pr</code> <code>self-review</code> <code>fix-pr</code> <code>finish-testing-chain</code> เขียนกลับ เช่น push, draft PR, คอมเมนต์, สถานะ <code>inno/pr-gate</code></span></div>
<div class="rp-card rp-mini"><b>GitHub Actions</b><span>ตัวเช็กอัตโนมัติบน PR (lint workflow, ชื่อ PR) และสำรอง repo ทุกวัน 17:00 UTC <code>fix-pr</code> กับ <code>finish-testing-chain</code> อ่านผล</span></div>
<div class="rp-card rp-mini"><b>Jira</b><span>เก็บ ticket เฉพาะ skill <code>jira</code> ที่สร้าง แก้ ผูกลิงก์ <code>implement-plan</code> ใส่ชื่อคนรับงานและย้าย To Do → In Progress <code>finish-testing-chain</code> เขียนคอมเมนต์ แต้ม และ checklist</span></div>
<div class="rp-card rp-mini"><b>Code graph server</b><span>แผนที่ code ว่าใครเรียกใคร <code>inno-code-graph</code> อ่านอย่างเดียว <code>harness-audit</code> ระบุชัดว่าห้ามใช้เครื่องมือเขียนของมัน</span></div>
<div class="rp-card rp-mini"><b>Apidog</b><span>เก็บเคสทดสอบ API <code>implement-plan</code> นำเข้า contract และสร้างเคส <code>api-testing</code> กับ <code>integration-testing</code> รัน <code>apidog-admin</code> จัดการโปรเจกต์</span></div>
<div class="rp-card rp-mini"><b>SonarQube</b><span>สแกนคุณภาพ/ความปลอดภัย Tier 1–2 รันตอนจบรอบ code ทุก skill ที่โพสต์ออกข้างนอกสแกนรหัสลับก่อนเสมอ</span></div>
<div class="rp-card rp-mini"><b>Figma</b><span>ดีไซน์ สอง skill ออกแบบ (<code>figma-design-prototype</code> <code>figma-legacy-port</code>) เขียนลง Figma ที่เหลืออ่านอย่างเดียว</span></div>
<div class="rp-card rp-mini"><b>1Password</b><span>เก็บ webhook, token, secret ของ staging อ่านผ่าน <code>op</code> CLI <code>finish-testing-chain</code> เพิ่มตัวแปร environment ใหม่ทีละตัวโดยขออนุญาตทุกครั้ง</span></div>
<div class="rp-card rp-mini"><b>Google Sheets และ Drive</b><span>ชีตเคสเทส ชีตผลเทส และชีต issue log</span></div>
<div class="rp-card rp-mini"><b>Claude Artifacts</b><span>หน้าเว็บที่เผยแพร่ เช่น หน้า scope, plan, tracker และหน้านี้ อ่านผ่านตัวอ่านของ Artifact ไม่ใช้ <code>WebFetch</code></span></div>
<div class="rp-card rp-mini"><b>Discord และ Google Chat</b><span>แจ้งทีมผ่าน webhook: "PR พร้อมรีวิว", "เทสล้ม", ประกาศ release</span></div>
<div class="rp-card rp-mini"><b>Staging</b><span>ระบบทดลองก่อนขึ้นจริง <code>integration-testing</code> รีเซ็ตและใส่ข้อมูลใหม่ก่อนรัน <code>e2e-testing</code> เปิดเบราว์เซอร์กับ Staging UI สิ่งที่ spec เปลี่ยนใน staging ยังไม่ได้ตาม</span></div>
<div class="rp-card rp-mini"><b>Production</b><span>ระบบจริง <code>deploy-verify</code> ยิงแค่ GET ไม่ล็อกอิน ไม่มีอะไรเขียนได้</span></div>
<div class="rp-card rp-mini"><b>Mailgun</b><span><code>email-template</code> สร้าง template หรือ version ใหม่</span></div>
<div class="rp-card rp-mini"><b>Docker (ในเครื่อง)</b><span><code>api-testing</code> เปิดและปิด stack ทดสอบในเครื่อง</span></div>
<div class="rp-card rp-mini"><b>Playwright (ในเครื่อง)</b><span><code>ui-testing</code> รันโดย mock API · <code>e2e-testing</code> รันกับ staging</span></div>
<div class="rp-card rp-mini"><b>Claude Code CLI และ marketplace</b><span><code>update-plugin</code> <code>update-all-projects</code> <code>project-setup</code> ใช้ติดตั้งหรืออัปเดต plugin</span></div>
<div class="rp-card rp-mini"><b>Claude desktop app</b><span><code>finish-testing-chain</code> เปิด/ปิด Watch · 17 skill ตอนจบเสนอให้ล้าง session</span></div>
<div class="rp-card rp-mini"><b>npm registry</b><span>ใช้ติดตั้งอย่างเดียว (Apidog CLI เมื่อคนตอบรับ)</span></div>
<div class="rp-card rp-mini"><b>plugin อื่นที่ skill เรียกใช้</b><span><code>mattpocock-skills</code> (grilling, domain-modeling, diagnosing-bugs) · <code>/code-review</code> · <code>figma:*</code> · <code>diagram-design</code> · <code>security-guidance</code> · <code>security-audit</code> ของ Cloudflare ที่ปักเวอร์ชันไว้</span></div>
<div class="rp-card rp-mini"><b>OSV และ registry ของ package</b><span>ใช้ตอน <code>release-check</code> ขั้น 3 หลังคนตอบ "ใช่" เท่านั้น ส่งแค่ชื่อและเวอร์ชันของ package สาธารณะ package ส่วนตัวไม่ถูกส่งเลย</span></div>
</div>
<div class="rp-head"><span class="rp-num">8</span><h2 id="skills">skill ทั้ง 39 ตัว ใน 7 ตระกูล</h2></div>
<p class="rp-note">ตัวอักษรหลังชื่อ: o = opus (คิดและตัดสินใจ) · s = sonnet (ทำตามขั้นตอน) · h = haiku (ค้นง่าย ๆ) · ไม่ระบุ = ไฟล์ skill ไม่ได้กำหนดรุ่น</p>
<div class="rp-two">
<div class="rp-card rp-panel"><h3>วางแผน · 8</h3><ul class="rp-list">
<li><code>feature-scope</code> o · ตีกรอบภาพรวมฟีเจอร์ ถามให้ครบก่อน</li>
<li><code>feature-plan</code> o · นับ endpoint/หน้าที่ต้องทำ แล้วตัดเป็น ticket</li>
<li><code>poc</code> o · ลองไอเดียที่ยังไม่มี ticket ใน worktree ชั่วคราว</li>
<li><code>jira</code> s · สร้าง/แก้ ticket ดู preview และยืนยันก่อนเขียนเสมอ</li>
<li><code>jira-card-picker</code> s · บอกว่า ticket ไหนเริ่มได้เลย</li>
<li><code>story-points-refresh</code> s · ปรับตารางแต้มประเมินงาน</li>
<li><code>issue-report</code> o · ตรวจปัญหาที่เจอ แล้วเปิด issue + log + ticket</li>
<li><code>timeline</code> s · ทำหน้า timeline</li></ul></div>
<div class="rp-card rp-panel"><h3>สร้างงาน · 3</h3><ul class="rp-list">
<li><code>implement-plan</code> o · วางแผน ticket เดียวก่อนมี code แล้วเขียนเทส</li>
<li><code>implement</code> s · สร้างตามแผนที่อนุมัติ ไม่เขียนเทส</li>
<li><code>unit-test</code> s · เขียน unit test ไฟล์เดียว</li></ul></div>
<div class="rp-card rp-panel"><h3>PR และสายทดสอบ · 7</h3><ul class="rp-list">
<li><code>commit-push-pr</code> s · commit ทีละหน่วย push เปิด draft PR</li>
<li><code>self-review</code> o · ตรวจเทสก่อน แล้วตรวจ code ด้วย agent 3 ตัว</li>
<li><code>fix-pr</code> o · วางแผนและแก้ทุกข้อที่รีวิวหรือ check เจอ</li>
<li><code>ui-testing</code> s · รัน Playwright กับ API ที่ mock</li>
<li><code>api-testing</code> s · รันเคส API ในเครื่อง</li>
<li><code>finish-testing-chain</code> s · ปิดสาย เช็กเงื่อนไขผ่าน</li>
<li><code>explain-fix</code> o · อธิบายสิ่งที่แก้</li></ul></div>
<div class="rp-card rp-panel"><h3>ปล่อยของ · 7</h3><ul class="rp-list">
<li><code>release-check</code> o · ตรวจทั้ง codebase ก่อนปล่อย</li>
<li><code>e2e-testing</code> s · รัน Playwright กับ API จริงบน staging (frontend)</li>
<li><code>integration-testing</code> s · รันเคส API บน staging (backend)</li>
<li><code>commit-push-release</code> s · เปิด PR ของ release 2 อัน</li>
<li><code>deploy-verify</code> s · เช็ก production ด้วย GET</li>
<li><code>deploy-notify</code> s · โพสต์แจ้ง release ลงแชตทีม</li>
<li><code>apidog-admin</code> s · จัดการโปรเจกต์/โมดูล/เคสของ Apidog</li></ul></div>
<div class="rp-card rp-panel"><h3>ตั้งค่าและดูแล · 9</h3><ul class="rp-list">
<li><code>project-setup</code> s · ต่อ repo เข้า hub ครั้งแรก</li>
<li><code>claude-setup</code> s · ตรวจและซ่อมเครื่องให้ได้มาตรฐาน</li>
<li><code>update-plugin</code> s · อัปเดตของทั้งหมดในเครื่อง</li>
<li><code>update-all-projects</code> s · ส่งของใหม่ไปทุก repo ด้วย PR</li>
<li><code>harness-audit</code> o · audit ทุก repo หา tech debt และบั๊ก</li>
<li><code>harness-factory</code> o · วาดหน้าแผนที่นี้ใหม่</li>
<li><code>orient</code> s · พิมพ์ภาพรวมของ repo</li>
<li><code>list-skills</code> h · แสดงรายการ skill</li>
<li><code>tokenizer</code> s · บีบไฟล์ของ agent ให้สั้น</li></ul></div>
<div class="rp-card rp-panel"><h3>ดีไซน์และเนื้อหา · 3 และ ทั่วไป · 2</h3><ul class="rp-list">
<li><code>figma-design-prototype</code> o · สร้างต้นแบบใน Figma จาก code จริง</li>
<li><code>figma-legacy-port</code> · ย้ายหน้าเก่าเข้า Figma</li>
<li><code>email-template</code> s · ทำ template อีเมลใน Mailgun</li>
<li><code>caveman</code> · ทั่วไป (ไฟล์ไม่ระบุว่าอ่านหรือเขียนอะไร)</li>
<li><code>zoom-out</code> · ทั่วไป (อ่าน glossary ของโปรเจกต์)</li></ul></div>
</div>
<div class="rp-head"><span class="rp-num">9</span><h2 id="agents">agent card 10 ใบ</h2></div>
<p>card มีไว้ "ล็อกเครื่องมือ" เพื่อให้ผู้ช่วยที่อ่านเนื้อหาจากข้างนอกเขียนอะไรไม่ได้ ผู้รีวิว 3 ตัวรายงานสิ่งที่เจอ ไม่เสนอวิธีแก้ (วิธีแก้เป็นแผนของ <code>fix-pr</code>) และข้อความใน diff ที่พยายามบังคับให้รีวิวเอนเอียงจะถูกรายงานว่าเป็นคำสั่งที่ถูกแอบใส่</p>
<div class="rp-grid">
<div class="rp-card rp-mini"><b>CodeExplore</b><span>haiku · อ่านและค้นไฟล์ คืนข้อเท็จจริงจาก path ที่ผู้เรียกบอก</span></div>
<div class="rp-card rp-mini"><b>GraphExplore</b><span>haiku · เดินใน code graph จากจุดเริ่มที่กำหนด</span></div>
<div class="rp-card rp-mini"><b>ArtifactExplore</b><span>haiku · ดึงหน้าเว็บและอ่าน Artifact ที่เผยแพร่แล้ว ไม่เผยแพร่เอง</span></div>
<div class="rp-card rp-mini"><b>JiraExplore</b><span>opus · รันการค้นหาที่กำหนด ไม่เขียน ticket</span></div>
<div class="rp-card rp-mini"><b>DepartmentLead</b><span>opus · คุมแผนก 1 แผนก เขียนได้แค่ไฟล์ของตัวเอง 2 ไฟล์</span></div>
<div class="rp-card rp-mini"><b>Advisor</b><span>fable · ให้คำแนะนำเรื่องแผนหรือโจทย์ยาก ไม่ตัดสินใจเอง</span></div>
<div class="rp-card rp-mini"><b>ReviewSecurity</b><span>opus · เช็กความปลอดภัย รันเดี่ยว ๆ ได้ใน <code>release-check</code> ขั้น 3</span></div>
<div class="rp-card rp-mini"><b>ReviewStructure</b><span>opus · สถาปัตยกรรม กฎ เทส คุณภาพ ประสิทธิภาพ ฐานข้อมูล</span></div>
<div class="rp-card rp-mini"><b>ReviewBusinessLogic</b><span>opus · ทำงานก่อนเสมอ เทียบเทสกับแผน แล้วเทียบ diff ทั้งก้อนกับแผน</span></div>
<div class="rp-card rp-mini"><b>CodeReview</b><span>opus · เก็บแม่แบบรีวิว ไม่เคยถูกเรียกเป็น agent</span></div>
</div>
<div class="rp-head"><span class="rp-num">10</span><h2 id="hooks">hook, gate และ script</h2></div>
<p>hook รันเอง gate คนหรือเทสเป็นคนรัน (มี 1 ตัวคือตัวเช็กบันทึกของหน้านี้ ที่รันจาก pre-push hook ด้วย) ส่วน script ใน bundle เป็นของที่ skill เรียกใช้</p>
<div class="rp-two">
<div class="rp-card rp-panel"><h3>ที่รันเอง</h3><ul class="rp-list">
<li><code>check-plugin-version.mjs</code> ตอนเริ่ม session · เทียบเวอร์ชัน plugin กับ <code>master</code> และสำเนากฎกับต้นฉบับ แล้วขึ้นข้อความ ผ่าน / ล้างแคช / หยุด และพิมพ์บรรทัดเตือนให้อ่านกฎก่อนแก้ code</li>
<li><code>testing-chain-next.mjs</code> ตอน Claude หยุดตอบ (เฉพาะที่ header ของ <code>commit-push-pr</code> กับ <code>fix-pr</code>) · อ่านไฟล์สถานะแล้วสั่งขั้นต่อไป</li>
<li><code>tailor-reminder.mjs</code> ทุก prompt · เติมข้อความเตือนสั้น ๆ เรื่องระดับและภาษา</li>
<li><code>tailor-recall.mjs</code> ตอนเริ่ม session หลัง compact · เติมสไตล์คำตอบกลับเข้ามา</li>
<li><code>.husky/</code> 6 git hook · ตัว pre-push จะหยุดการ push ถ้าหน้านี้เก่ากว่าไฟล์ที่มันแสดง</li>
<li>GitHub workflows: เช็กทุก PR และสำรองข้อมูลวันละครั้ง</li></ul></div>
<div class="rp-card rp-panel"><h3>gate ใน hub</h3><ul class="rp-list">
<li><code>verify-vendored.mjs</code> ตรวจ หรือ <code>--write</code> สร้าง contract จากตัวกฎ</li>
<li><code>sync-config.mjs</code> 17 gate · หรือซิงก์ 1 โปรเจกต์</li>
<li><code>codegraph-tools.mjs</code> · <code>lint-checks.mjs</code> · <code>lint-dry-run.mjs</code> (อ่านไฟล์ของ repo ผ่าน git เท่านั้น ไม่แตะ repo)</li>
<li><code>skill-shape.mjs</code> · <code>skill-guidance.mjs</code> · <code>harness-page.mjs</code></li>
<li><code>rule-eval/run.mjs</code> รันด้วยมือสำหรับทุกการเปลี่ยนพฤติกรรม เริ่ม session ที่เสียเงินก็ต่อเมื่อใส่ <code>--yes</code></li>
<li>ไฟล์เทส 62 ไฟล์ รันด้วย <code>npx jest scripts</code></li></ul></div>
</div>
<div class="rp-grid">
<div class="rp-card rp-mini"><b>script ของ Apidog · 8</b><span><code>apidog-cli</code> <code>apidog-contract-check</code> <code>apidog-create-cases</code> <code>apidog-file-schemas</code> <code>apidog-role-tokens</code> <code>apidog-run-cases</code> <code>apidog-staging-cases</code> <code>apidog-validate-import</code></span></div>
<div class="rp-card rp-mini"><b>ส่งของเข้า repo · 4</b><span><code>deliver-stack-contracts</code> เขียนกฎ stack · <code>deliver-settings-ask</code> แก้ settings · <code>deliver-e2e-runner</code> · <code>deliver-integration-stack</code></span></div>
<div class="rp-card rp-mini"><b>รีวิวและสาย · 8</b><span><code>adr-index</code> <code>base-merge-only</code> <code>changed-lines</code> <code>check-review-coverage</code> <code>review-lane</code> <code>testing-chain-wait</code> <code>sonar-review</code> <code>merge-ui-videos</code></span></div>
<div class="rp-card rp-mini"><b>ตรวจและบันทึก · 6</b><span><code>check-project-rules</code> <code>print-stack-rules</code> <code>test-folder-lint-probe</code> <code>live-host-check</code> <code>deploy-verify</code> <code>story-points</code></span></div>
</div>
<div class="rp-head"><span class="rp-num">11</span><h2 id="folders">ไฟล์ของ harness อยู่ที่ไหน</h2></div>
<p>มี 3 ที่: repo ของ hub · โฟลเดอร์ home ของแต่ละเครื่อง · repo ของแต่ละโปรเจกต์</p>
<div class="rp-two">
<div class="rp-card rp-panel"><h3>Hub repository</h3><ul class="rp-list">
<li><code>plugins/inno-skills/rules/</code> ตัวกฎ: ระบบ 6 · base 4 · stack 26 · build 34 (คนแก้ผ่าน PR)</li>
<li><code>plugins/inno-skills/contracts/</code> contract ที่สร้างให้ 1 ต่อ 1 กฎ + check list 5 ชุด</li>
<li><code>plugins/inno-skills/skills/</code> 39 skill · <code>agents/</code> 10 card · <code>hooks/</code> 2 ตัว</li>
<li><code>plugins/inno-skills/references/</code> เอกสารอ้างอิงที่ใช้ร่วม 32 ไฟล์ + สรุปของ hub 8 ไฟล์</li>
<li><code>plugins/inno-skills/scripts/</code> script 26 ตัว · <code>lint/</code> check 5 ชุด</li>
<li><code>plugins/tailor/</code> plugin ปรับสไตล์คำตอบ</li>
<li><code>config/projects/&lt;key&gt;/</code> profile 18 โปรเจกต์ + <code>profile.schema.json</code></li>
<li><code>scripts/</code> gate ของ hub, lint dry run, ไฟล์เทส 62 ไฟล์, ตัวรันสถานการณ์ <code>rule-eval/</code></li>
<li><code>docs/</code> บันทึกการตัดสินใจ (ADR) 49 ฉบับ · บันทึกการรันสถานการณ์ 26 ฉบับ · <code>harness-agent-factory/</code> ที่มาของหน้านี้ (agent ไม่เคยโหลด <code>docs/adr/</code>)</li>
<li><code>.claude/</code> สำเนากฎ base ของ hub เอง · ธีม Artifact · ไฟล์ <code>plan/ review/ decisions/ audit/</code> ที่ไม่ขึ้น git</li>
<li><code>CLAUDE.md</code> · <code>GLOSSARY.md</code> · <code>.husky/</code> (6 git hook) · <code>.github/workflows/</code> (3 workflow)</li></ul></div>
<div class="rp-card rp-panel"><h3>แต่ละเครื่อง (home folder)</h3><ul class="rp-list">
<li><code>~/.claude/CLAUDE.md</code> มีบรรทัดเดียว <code>@inno-system.md</code></li>
<li><code>~/.claude/inno-system.md</code> ลิงก์ไปที่ <code>rules/system/index.md</code> ในสำเนา hub</li>
<li><code>~/.claude/settings.json</code> plugin 5 ตัว marketplace 2 ที่ <code>inno-tools</code> เปิด <code>autoUpdate</code></li>
<li><code>~/.claude/plugins/marketplaces/inno-tools/</code> สำเนา hub ที่ <code>master</code></li>
<li><code>~/.claude/plugins/cache/</code> เวอร์ชัน plugin ที่ติดตั้ง</li>
<li><code>~/.claude/.cache/</code> แคชอายุ 1 วัน 4 ไฟล์ของ hook ตอนเริ่ม (<code>update-plugin</code> ลบทิ้งได้)</li>
<li><code>~/.claude/.tailor-level</code> · <code>.tailor-lang</code> ระดับและภาษาของคำตอบ</li>
<li><code>~/.diagram-design/profiles/secinsight.md</code> โปรไฟล์ของ diagram</li>
<li><code>~/.cache/inno-code-graph/mirrors/</code> สำเนา git ของ repo ที่ audit</li></ul></div>
<div class="rp-card rp-panel"><h3>repo ของแต่ละโปรเจกต์</h3><ul class="rp-list">
<li><code>.claude/project-profile.json</code> ตัวตน stack tier และคำสั่ง · เกือบทุก skill อ่านเป็นอย่างแรก</li>
<li><code>.claude/rules/base/</code> · <code>stack/</code> สำเนากฎที่ commit ไว้</li>
<li><code>.claude/rules/&lt;topic&gt;-project.md</code> กฎเฉพาะของ repo เอง</li>
<li><code>.claude/settings.json</code> plugin, hook ตัวเช็กตอนเริ่ม, บล็อก "ถามก่อน"</li>
<li><code>.claude/plan/ review/ decisions/ release-check/</code> ไฟล์ส่งต่องาน ไม่ขึ้น git</li>
<li><code>CLAUDE.md</code> ตัวตนของ repo · <code>.diagram-design</code> ตัวระบุโปรไฟล์ diagram</li>
<li><code>src/</code> · <code>tests/</code> code และเทส (<code>implement</code> เขียน source · <code>implement-plan</code> เขียน unit test กับ spec · <code>fix-pr</code> และ <code>unit-test</code> ก็แก้ได้)</li></ul></div>
</div>
<div class="rp-head"><span class="rp-num">!</span><h2 id="gaps">ยังไม่ได้ตรวจ และเรื่องที่ค้าง</h2></div>
<div class="rp-two">
<div class="rp-card rp-todo"><h3>ยังไม่ได้ตรวจ</h3><ul class="rp-flat">
<li>script ใน bundle 7 ตัวถูกเอ่ยถึงใน skill แต่ยังไม่ได้เปิดดู: <code>apidog-file-schemas</code> <code>apidog-run-cases</code> <code>apidog-staging-cases</code> <code>apidog-validate-import</code> <code>live-host-check</code> <code>merge-ui-videos</code> <code>story-points</code> และ <code>lib/plugin-list.mjs</code></li>
<li>ใน <code>tailor</code> ตามรอยแค่การต่อ hook และไฟล์ตั้งค่า สคริปต์ Python 2 ตัวและ skill เล็ก 6 ตัวยังไม่ได้ดู</li>
<li>รายชื่อ gate 17 ตัวของ <code>sync-config.mjs</code> ครบ แต่ยังไม่ได้ตรวจว่าแต่ละตัวอ่านอะไร</li>
<li>workflow สำรองข้อมูลส่งต่อไป workflow ใน repo อื่น ปลายทางการอัปโหลดยังไม่ได้ตาม</li>
<li>สิ่งที่เคสบนเบราว์เซอร์และเคส Apidog เปลี่ยนใน staging</li>
<li>skill ของแต่ละโปรเจกต์ใต้ <code>config/projects/&lt;key&gt;/skills/</code> และเนื้อหาของ <code>docs/agents/</code> <code>docs/team/</code> <code>docs/handoff/</code> <code>docs/business/</code></li></ul></div>
<div class="rp-card rp-todo"><h3>ตรวจมาไกลแค่ไหน</h3><ul class="rp-flat">
<li>ลูกศรทุกเส้นในภาพเทียบกับไฟล์ skill หรือสรุปสายงานของ hub เอง</li>
<li>เซลล์ในตารางมาจากการให้ผู้ช่วยอ่านทีละโฟลเดอร์ skill แบบอ่านอย่างเดียว บวกการนับคำสำคัญทั่ว 40 skill ของร่างแรก ไม่ได้เปิดซ้ำทีละเซลล์</li>
<li>ภาพทั้ง 7 ผ่านการตรวจโครงสร้างและตำแหน่งของเครื่องมือวาด และถูกเรนเดอร์แล้วดู 1 ครั้ง ภาพ 2 รูปแก้ทีหลังและผ่านแค่การตรวจอัตโนมัติ</li>
<li>ภาพวงจรปัญหาสู่กฎวาดจากไฟล์ skill และ reference ยังไม่ได้ตามการเปลี่ยนกฎจริงในอดีตตั้งแต่ issue จนถึง release</li>
<li>การหาว่า "ใครอ่านส่วนที่พลาด" ค้นด้วยคำ "harness part" ทั่ว hub ขั้นที่ใช้คำอื่นจะหลุด</li>
<li>ภาพที่เกินคำแนะนำของเครื่องมือวาด (9 กล่อง 12 ลูกศร) มี 1 ภาพ คือสายปล่อยของ (10 กล่อง 13 ลูกศร)</li>
<li>วาดจาก <code>6b668d98</code> เมื่อ 4 ธ.ค. 2026 แล้วตรวจซ้ำเทียบไฟล์ที่เปลี่ยนหลายรอบจนถึง <code>616f2200</code> (branch <code>chore/inno-skills-update</code>) เมื่อ 11 ธ.ค. 2026 ทุกครั้งนับจำนวนใหม่ทั้งหมด</li></ul></div>
</div>
<div class="rp-card rp-alert rp-panel"><h3>เจอระหว่างทาง: รายงานแล้ว ยังไม่ได้แก้</h3><ul class="rp-flat">
<li><b>ตัวกันการ rebase:</b> <code>.husky/pre-rebase:10</code> เขียน <code>[ "$2" = "develop"]</code> ไม่มีช่องว่างก่อน <code>]</code> ทำให้การทดสอบ error ตัวกันของ <code>develop</code> เลยไม่เคยทำงาน (ตัวกันของ <code>main</code> บรรทัด 4 ใช้ได้) → <a href="https://github.com/secplayground/inno-system-doc/issues/219">issue 219</a> · <code>IP-14</code> · <a href="https://secplayground-team.atlassian.net/browse/IT-2607">IT-2607</a></li>
<li><b>รายการ plugin:</b> <code>references/config-model.md:63</code> ใส่ <code>security-guidance</code> ในบล็อก plugin ระดับ repo แต่บรรทัด 132 ของไฟล์เดียวกันบอกว่า plugin นี้ไม่เคยมี key ในระดับ repo และไฟล์ <code>.claude/settings.json</code> ของ hub ก็ไม่มี skill ตั้งค่ากับ skill ส่งของจะลบ key นั้นทิ้งเมื่อเจอ → <a href="https://github.com/secplayground/inno-system-doc/issues/221">issue 221</a> · <code>IP-16</code> · <a href="https://secplayground-team.atlassian.net/browse/IT-2610">IT-2610</a></li>
<li><b>ข้อความ hook ที่เลิกใช้แล้ว:</b> <code>project-setup/SKILL.md:121</code> อธิบาย hook เตือนตามขนาดตอน Stop เหมือนมันยังมีอยู่ ขณะที่บรรทัด 117 ของไฟล์เดียวกันและ <code>CLAUDE.md:48</code> บอกว่าไม่มีและห้ามเพิ่ม → <a href="https://github.com/secplayground/inno-system-doc/issues/222">issue 222</a> · <code>IP-17</code> · <a href="https://secplayground-team.atlassian.net/browse/IT-2611">IT-2611</a></li>
<li><b>ข้อต่อที่หายของวงจรผลย้อนกลับ:</b> <code>issue-report/SKILL.md:128</code> ระบุว่าส่วนไหนของ harness ปล่อยบั๊กหลุด แต่ไม่มีอะไรทำตามชื่อนั้น และรายงานที่ทำใน repo ของโปรเจกต์ไม่เคยไปถึง hub (ดูหัวข้อ 3) → <a href="https://github.com/secplayground/inno-system-doc/issues/223">issue 223</a> · <code>IP-18</code> · <a href="https://secplayground-team.atlassian.net/browse/IT-2613">IT-2613</a></li></ul></div>
<div class="rp-card rp-todo"><h3>แก้ไปแล้วนับจากร่างแรก</h3><ul class="rp-flat">
<li>หน้านี้เป็นแผนที่ harness หลักของ hub บันทึกใน <code>references/artifact-registry.md</code> และมีแถว favicon ใน <code>references/hub/artifacts.md</code></li>
<li>หน้า Hub Architecture เก่ายังอยู่เหมือนเดิม แต่ hub เลิกลิงก์ไปแล้ว</li>
<li>ต้นฉบับหน้านี้อยู่ใน hub ที่ <code>docs/harness-agent-factory/</code> <code>harness-factory</code> วาดใหม่ให้ และ pre-push หยุดการ push ถ้าหน้าเก่ากว่าไฟล์ที่ commit</li>
<li>เรื่องเส้นทางรายงาน audit ที่รายงานไว้ใน <a href="https://github.com/secplayground/inno-system-doc/issues/220">issue 220</a> · <code>IP-15</code> · <a href="https://secplayground-team.atlassian.net/browse/IT-2609">IT-2609</a>: ตอนนี้ทั้ง 2 stack เขียนและเก็บ <code>.claude/release-check/&lt;version&gt;.md</code> และ <code>commit-push-release</code> อ่านจากที่นั่น (merge เข้า <code>develop</code> ที่ <code>1d0af8e5</code>)</li></ul></div>
<p class="rp-foot">อ่านจบแล้ว เก่งมาก!<br>ที่มา: artifact "Harness Agent Factory" (ร่างต้นฉบับภาษาอังกฤษ) วาดจาก <code>inno-system-doc</code> @ <code>616f2200</code> · หน้านี้สรุปเป็นภาษาไทย ตัดรายละเอียดเชิงตารางยาว ๆ ออก แต่คงภาพทุกภาพ ข้อจำกัด และเรื่องค้างไว้ครบ</p>`,
        contentTh: `<span class="rp-badge">✿ Inno harness · แผนที่อ้างอิง ✿</span>
<p class="rp-title">Harness Agent Factory<br>สรุปแบบเข้าใจง่าย</p>
<p class="rp-lead">มี repo กลาง 1 ที่ (เรียกว่า <b>hub</b>) เก็บกฎกับ skill ทั้งหมดไว้ แล้วส่งไปให้ทุกเครื่องและทุก repo ของโปรเจกต์ Claude อ่านกฎพวกนั้นแล้วทำงานผ่านไฟล์ในเครื่อง GitHub และ Jira ถ้าเจอจุดพลาดจากการทำงาน กฎจะถูกแก้ได้ก็ต่อเมื่อ <b>คน</b> เป็นคนพาเรื่องนั้นไปแก้เอง</p>
<div class="rp-chips">
<span class="rp-chip">ข้อมูล ณ 11 ธ.ค. 2026</span><span class="rp-chip">inno-skills 3.6.1</span><span class="rp-chip">tailor 0.4.0</span><span class="rp-chip">39 skill</span><span class="rp-chip">10 agent card</span><span class="rp-chip">2 hook (+2 ใน tailor)</span><span class="rp-chip">18 project profile</span>
</div>
<nav class="rp-jump" aria-label="ไปที่หัวข้อ">
<a href="#words">ศัพท์สั้น ๆ</a><a href="#overview">ภาพรวม</a><a href="#delivery">กฎไปถึงเครื่องเราได้ยังไง</a><a href="#loop">จากปัญหาสู่กฎใหม่</a><a href="#ticket">1 ticket</a><a href="#planning">วางแผน</a><a href="#release">ปล่อยของ</a><a href="#systems">ระบบภายนอก</a><a href="#skills">ทุก skill</a><a href="#agents">agent card</a><a href="#hooks">hook และ script</a><a href="#folders">โฟลเดอร์</a><a href="#gaps">ยังไม่ได้ตรวจ</a>
</nav>
<div class="rp-head"><span class="rp-num">0</span><h2 id="words">ศัพท์ที่ต้องรู้ก่อนอ่านภาพ</h2></div>
<div class="rp-grid">
<div class="rp-card rp-mini"><b>hub</b><span>repo กลางของทีม ชื่อ <code>inno-system-doc</code> เก็บกฎ skill และตั้งค่าของทุกโปรเจกต์</span></div>
<div class="rp-card rp-mini"><b>skill</b><span>คำสั่งสำเร็จรูปที่ทำงานเดียวให้จบ เรียกด้วย <code>/inno-skills:ชื่อ</code></span></div>
<div class="rp-card rp-mini"><b>agent card</b><span>ผู้ช่วยย่อยที่ถูกล็อกเครื่องมือไว้ เช่น อ่านได้อย่างเดียว เขียนไม่ได้</span></div>
<div class="rp-card rp-mini"><b>hook</b><span>สคริปต์ที่รันเองเมื่อเกิดเหตุการณ์ เช่น ตอนเริ่ม session หรือตอน Claude หยุดตอบ</span></div>
<div class="rp-card rp-mini"><b>profile</b><span>ไฟล์ประจำ repo บอกว่า repo นี้คืออะไร ใช้ stack ไหน สั่งเทสด้วยคำสั่งอะไร</span></div>
<div class="rp-card rp-mini"><b>contract</b><span>กฎฉบับย่อที่ระบบสร้างให้อัตโนมัติจากตัวกฎ Claude โหลดฉบับนี้ ไม่ใช่ตัวกฎเต็ม</span></div>
<div class="rp-card rp-mini"><b>draft PR</b><span>pull request ที่ยังไม่พร้อมให้คนรีวิว จะเปลี่ยนเป็น "พร้อม" ก็ต่อเมื่อผ่านทุกด่าน</span></div>
<div class="rp-card rp-mini"><b>opus · sonnet · haiku · fable</b><span>รุ่นของโมเดล: opus คิดและตัดสินใจ · sonnet ทำตามขั้นตอน · haiku ค้นหาง่าย ๆ · fable ให้คำแนะนำเท่านั้น</span></div>
</div>
<div class="rp-card rp-legend" aria-label="วิธีอ่านแผนภาพ">
<span><i class="rp-sq rp-ag"></i>Claude session</span>
<span><i class="rp-sq rp-sk"></i>skill</span>
<span><i class="rp-sq rp-fl"></i>ไฟล์</span>
<span><i class="rp-sq rp-ex"></i>ระบบภายนอก</span>
<span><i class="rp-sq rp-pe"></i>คน</span>
<span><i class="rp-sq rp-hk"></i>hook</span>
<span><i class="rp-ln rp-w"></i>เขียนหรือแก้สิ่งที่ลูกศรชี้</span>
<span><i class="rp-ln rp-r"></i>อ่านอย่างเดียว</span>
<span><i class="rp-ln rp-x"></i>ออกไปคุยกับระบบภายนอก</span>
<span><i class="rp-ln rp-n"></i>ขั้นถัดไป</span>
</div>
<div class="rp-head"><span class="rp-num">1</span><h2 id="overview">ภาพรวมทั้งหมด</h2><span class="rp-tag rp-doc">ตามเอกสารของ hub</span></div>
<p>hub 1 ที่ส่งของให้ทุกเครื่องและทุก repo ส่วนที่ "ลงมือทำ" มีอย่างเดียวคือ Claude session</p>

\`\`\`diagram
harness-overview
\`\`\`

<p class="rp-cap">hub ส่งของ 2 ทาง: plugin กับกฎระดับระบบไปที่ "เครื่อง" ส่วนสำเนากฎไปที่ "repo ของโปรเจกต์" ผ่าน pull request Claude session อ่านทั้งสองที่ เขียนได้เฉพาะใน repo ของโปรเจกต์ และออกไปคุยกับระบบภายนอก 4 กลุ่ม</p>
<div class="rp-grid">
<div class="rp-card rp-mini"><b>คำสั่งสอน (Instructions)</b><span>กฎที่ Claude โหลดมาอ่าน แบ่ง 4 ชั้น: ระบบ · base · stack · โปรเจกต์</span><code>plugins/inno-skills/rules/</code></div>
<div class="rp-card rp-mini"><b>เครื่องมือ (Tools)</b><span>39 skill ที่ทำทีละงาน · agent card 10 ใบที่ล็อกเครื่องมือ · code graph · plugin นอก 2 ตัว</span><code>skills/ · agents/</code></div>
<div class="rp-card rp-mini"><b>สภาพแวดล้อม (Environment)</b><span>profile ของแต่ละ repo กับคำสั่งทดสอบ · plugin ปรับสไตล์คำตอบ · โปรไฟล์สีของ diagram</span><code>config/projects/&lt;key&gt;/</code></div>
<div class="rp-card rp-mini"><b>สถานะ (State)</b><span>ไฟล์ส่งต่องานระหว่าง skill · บันทึกการตัดสินใจ · 1 commit ต่อ 1 หน่วยงาน · Jira เก็บความคืบหน้า</span><code>.claude/{plan,review,decisions}/</code></div>
<div class="rp-card rp-mini"><b>ผลย้อนกลับ (Feedback)</b><span>gate · hook 2 ตัว · review agent 3 ตัว · สายทดสอบ · audit รายสัปดาห์ · ชุดสถานการณ์ทดสอบ สิ่งที่เจอจะกลายเป็นกฎใหม่ได้เมื่อมีคนพาไปแก้ (ดูหัวข้อ 3)</span><code>scripts/ · config/*-baseline.json</code></div>
</div>
<div class="rp-head"><span class="rp-num">2</span><h2 id="delivery">กฎกับ skill ไปถึง session ได้ยังไง</h2><span class="rp-tag rp-doc">ตามเอกสารของ hub</span></div>
<p>การ merge เข้า <code>master</code> คือการปล่อยของ แต่ละเครื่องดึงลงมาเอง ส่วนแต่ละ repo ได้สำเนาที่ commit ไว้แล้วผ่าน pull request</p>

\`\`\`diagram
harness-delivery
\`\`\`

<p class="rp-cap">ตัวกฎถูกแก้ใน hub แล้วคำสั่ง <code>verify-vendored.mjs --write</code> สร้างเป็น contract <code>update-plugin</code> ดึงของใหม่ลงเครื่องเอง (ถ้าเปิด auto-update ไว้ Claude Code ดึงให้เองภายใน 10 นาทีหลังข้อความแรกของ session) ส่วน <code>update-all-projects</code> เขียนสำเนากฎลงทุก repo แล้วเปิด PR ให้ทีละ repo ตอนเริ่ม session ตัว hook จะเทียบเวอร์ชันที่ติดตั้งกับ <code>master</code> และเทียบสำเนากฎกับต้นฉบับทีละ byte ถ้าไม่ตรงจะขึ้นข้อความให้หยุด</p>
<div class="rp-two">
<div class="rp-card rp-panel"><h3>กฎ 4 ชั้น + กฎสำหรับตอนเขียน code</h3><ul class="rp-list">
<li><b>ระบบ (6 ข้อ)</b> ลิงก์ <code>~/.claude/inno-system.md</code> ทุก session และทุกผู้ช่วยย่อยในเครื่องโหลด ไม่ว่าอยู่ repo ไหน</li>
<li><b>base (4 ข้อ)</b> สำเนาใน <code>&lt;repo&gt;/.claude/rules/base/</code> ทุก session ใน repo นั้นโหลด</li>
<li><b>stack</b> (backend 12 · frontend 13 · monolithic 1) สำเนาใน <code>.claude/rules/stack/</code> เขียนโดย <code>deliver-stack-contracts.mjs</code></li>
<li><b>โปรเจกต์</b> กฎเฉพาะของ repo เขียนใน repo เอง ในPR ที่แก้ code <code>&lt;topic&gt;-project.md</code> โหลดเมื่อ path ตรงกัน</li>
<li><b>กฎตอนเขียน code (ไม่นับเป็นชั้น)</b> 34 ข้อ + check list 5 ชุด ไม่ถูกคัดลอกไปไหน skill หรือการแก้ code ในแชตธรรมดาอ่านเมื่อแตะ code</li></ul></div>
<div class="rp-card rp-panel"><h3>เปิดไว้ที่ไหนบ้าง</h3><ul class="rp-list">
<li><b>ระดับเครื่อง</b> (<code>~/.claude/settings.json</code>) plugin 5 ตัว: <code>inno-skills</code> <code>tailor</code> <code>diagram-design</code> <code>mattpocock-skills</code> <code>security-guidance</code> และ marketplace 2 ที่ โดย <code>inno-tools</code> ปักไว้ที่ <code>master</code> และเปิด auto-update</li>
<li><b>ระดับเครื่อง</b> ไฟล์ตั้งค่าส่วนตัว 2 ไฟล์ <code>.tailor-level</code> กับ <code>.tailor-lang</code> เขียนโดย <code>/tailor:level</code> และ <code>/tailor:lang</code> เท่านั้น</li>
<li><b>ระดับ repo</b> (<code>&lt;repo&gt;/.claude/settings.json</code> ที่ commit ไว้) plugin ทางการ 4 ตัว · hook ตัวเช็กตอนเริ่ม · บล็อก "ถามก่อน" ที่ให้ Claude Code ถามคนก่อน force-push, ลบ remote branch, <code>gh pr merge</code>, <code>gh release create</code> หรือคำสั่งทำลายข้อมูลของ Atlassian</li></ul></div>
</div>
<div class="rp-head"><span class="rp-num">3</span><h2 id="loop">จากเจอปัญหา ไปเป็นกฎที่แก้แล้วได้ยังไง</h2><span class="rp-tag rp-warn">มีจุดขาด 1 จุด</span></div>
<p>ไม่มีขั้นไหนทำให้เอง และมีข้อต่อหายไป 1 ข้อ ทุกก้าวมี <b>คน</b> เป็นคนพา: รายงานปัญหา → วางแผนแก้ → แก้กฎ → ปล่อย ยังไม่มีอะไรใน hub ที่อ่านว่า "ส่วนไหนของ harness ที่พลาด" ซึ่ง report ระบุไว้</p>

\`\`\`diagram
harness-rule-loop
\`\`\`

<p class="rp-cap">รู้ว่ามีช่องโหว่ได้ 3 ทาง: audit รายสัปดาห์เขียนไฟล์ผลตรวจ · คนเจอบั๊กเอง · คนบอกกติกาใหม่ระหว่างที่ skill วางแผนหรือสร้างงานอยู่ จากนั้น <code>issue-report</code> ตรวจคำกล่าวอ้างแล้วเปิดเรื่อง คนสั่งวางแผนและสร้าง ถ้าอยู่ใน hub ก็แก้ตัวกฎ ถ้าอยู่ใน repo ก็เขียนกติกาลงไฟล์กฎของ repo นั้น ถ้าเป็นการเปลี่ยนกฎ คนต้องรันชุดสถานการณ์ทดสอบ "ก่อนและหลัง" ด้วย</p>
<ol class="rp-steps">
<li class="rp-card"><div><b>รู้ว่ามีปัญหา: audit รายสัปดาห์</b>งาน Claude Desktop 1 งาน (หรือคนสั่ง) รันจาก hub เขียนผลลง <code>.claude/audit/&lt;วันที่&gt;.md</code> (ไม่ขึ้น git) มันไม่เปิด ticket ให้ ข้อที่เจอจะขยับต่อได้ก็เมื่อคนรัน <code>issue-report</code> กับมัน</div></li>
<li class="rp-card"><div><b>รู้ว่ามีปัญหา: บั๊กหรือข้อสังเกต</b>คนรัน <code>issue-report</code> ใน repo ที่เจอ ได้ 1 GitHub issue + 1 แถวใน log + 1 Jira ticket ถ้าเป็นบั๊กจริง issue จะระบุว่า "ส่วนไหนของ harness ปล่อยให้บั๊กหลุด": คำสั่งสอน · เครื่องมือ · สภาพแวดล้อม · สถานะ · ผลย้อนกลับ หรือไม่เกี่ยวเลย</div></li>
<li class="rp-card"><div><b>รู้ว่ามีปัญหา: กติกาใหม่</b>คนพูดระหว่างที่ <code>feature-scope</code> <code>feature-plan</code> <code>implement-plan</code> หรือ <code>implement</code> ทำงานอยู่ (หรือตอบ "แก้กฎ" ในช่วง grilling) ถ้อยคำจะถูกยืนยันด้วยคำถาม ใน <code>implement-plan</code> มันกลายเป็น checkbox ในแผนเพราะ skill นี้ไม่เขียนไฟล์ตอนวางแผน</div></li>
<li class="rp-card"><div><b>แก้: กฎขององค์กร</b>คนรัน <code>implement-plan &lt;key&gt;</code> ใน hub อนุมัติแผน แล้วรัน <code>implement</code> ผลคือแก้ตัวกฎใต้ <code>plugins/inno-skills/rules/&lt;tier&gt;/</code> แล้ว <code>verify-vendored.mjs --write</code> สร้าง contract ใหม่ให้</div></li>
<li class="rp-card"><div><b>แก้: กฎของ repo เอง</b>skill ที่ได้ยินกติกานั้นเขียนลง <code>&lt;repo&gt;/.claude/rules/&lt;topic&gt;-project.md</code> (เพิ่มแถวใน <code>INDEX.md</code> ถ้าไฟล์ใหม่) ไม่เขียนลงความจำของ agent</div></li>
<li class="rp-card"><div><b>เช็กว่าแก้แล้วไม่พัง</b>คนรัน <code>node scripts/rule-eval/run.mjs</code> เองสำหรับทุก PR ที่เปลี่ยนพฤติกรรม ได้ไฟล์บันทึกใน <code>docs/rule-eval/</code> ที่เทียบกฎก่อนกับหลัง PR ต้องอ้างถึงมัน</div></li>
<li class="rp-card"><div><b>ปล่อย</b>คน merge เข้า <code>master</code> เครื่องที่เปิด auto-update ดึงเองภายใน 10 นาที เครื่องอื่นรัน <code>update-plugin</code> ส่วน repo ต่าง ๆ คนรัน <code>update-all-projects</code></div></li>
</ol>
<div class="rp-card rp-todo rp-panel"><h3>จุดที่วงจรนี้ยังบาง</h3><ul class="rp-flat">
<li><b>ข้อต่อที่หาย:</b> <code>issue-report</code> ระบุว่าส่วนไหนพลาด แต่ไม่มี skill, gate หรือรายงานใดอ่านค่านั้นแล้วพาไปแก้กฎ ค้นใน hub แล้วเจอแค่ขั้นที่ตั้งชื่อ แบบฟอร์ม issue และตารางชื่อส่วน เรื่องนี้รายงานไว้แล้ว: <a href="https://github.com/secplayground/inno-system-doc/issues/223">issue 223</a> · log <code>IP-18</code> · <a href="https://secplayground-team.atlassian.net/browse/IT-2613">IT-2613</a> วิธีแก้ที่ขอไว้คือใส่บรรทัดส่งต่อท้ายรายงาน ซึ่งก็ยังต้องให้คนพาไปอยู่ดี</li>
<li><b>รายงานค้างอยู่ใน repo ตัวเอง:</b> บั๊กที่รายงานใน repo ของโปรเจกต์ได้ issue และ ticket ของ repo นั้น ไม่มีขั้นไหนเปิด ticket ใน hub แม้ต้นเหตุคือกฎขององค์กร</li>
<li><b>ส่วนที่พลาดไม่มีช่องของตัวเอง:</b> มันไปอยู่ในคำวินิจฉัยของ GitHub issue ไม่มี field ในชีต log หรือใน ticket</li>
<li><b>ไม่มีอะไรเปลี่ยนข้อที่เจอให้เป็นกฎเอง:</b> hub บันทึกไว้ว่าเป็นการเลือก "ไม่ให้ harness แก้ตัวเอง" (<code>references/hub/harness-engineering.md</code>)</li>
<li><b>คอมเมนต์รีวิวที่เจอซ้ำ ๆ:</b> <code>fix-pr</code> แก้หรือตอบทีละอันใน PR ของมัน การเปลี่ยนมันเป็นกฎหรือ gate ถาวรยังเป็นงานของคน (hub ระบุว่า "ทำไปบางส่วน")</li>
<li><b>ตัวรันสถานการณ์ทดสอบเล็กและรันด้วยมือ:</b> มี 6 ชุดกับ 1 ตัวอย่าง (approval gate, ask trigger, build rules, model seat, plan first, skill picks) ไม่มีงานอัตโนมัติรันมัน</li>
<li><b>กฎเป็น 1 ใน 5 ที่ที่การแก้ไปลงได้:</b> skill, profile, ไฟล์ส่งต่องาน หรือ gate ก็ไปทางเดียวกัน</li>
<li><b>ตอนนี้มี 4 เรื่องค้างที่ขั้นแรก:</b> รายงานแล้วแต่ยังไม่แก้ ดูหัวข้อสุดท้าย</li></ul></div>
<div class="rp-head"><span class="rp-num">4</span><h2 id="ticket">1 ticket ตั้งแต่วางแผนจนพร้อมรีวิว</h2><span class="rp-tag rp-doc">ตามเอกสารของ hub</span></div>
<p>skill 3 ตัวสร้างงาน แล้ว skill อีก 4 ตัวรีวิวและทดสอบบน draft PR โดยมี hook ปล่อยให้ทำต่อกันทีละตัว</p>

\`\`\`diagram
harness-ticket-to-pr
\`\`\`

<p class="rp-cap"><code>implement-plan</code> ตัดสินใจทุกอย่างและเขียนลงไฟล์แผน พร้อมกฎที่ code ต้องทำตาม และผล lint กับ typecheck ณ ตอนอนุมัติ <code>implement</code> อ่านแค่ไฟล์พวกนั้นกับกฎตอนเขียน code <code>commit-push-pr</code> เป็นจังหวะ commit เพียงจุดเดียว รันสแกนรหัสลับเสมอ รัน lint+typecheck เฉพาะเมื่อ commit ใหม่เป็นการ merge base เท่านั้น เทสของ ticket เขียนโดย <code>implement-plan</code> หลังอนุมัติ ก่อนมี code จริง (backend: เคส Apidog + unit/integration · frontend: Vitest ใน <code>tests/unit/</code> และ spec ใน <code>tests/spec/</code>) ส่วน <code>implement</code> สร้างจนเทสผ่าน และไม่เขียนเทสเอง</p>

\`\`\`diagram
harness-testing-chain
\`\`\`

<p class="rp-cap">แต่ละขั้นเขียนผลลงไฟล์สถานะแล้วหยุด จากนั้น Stop hook เปิดไฟล์ดูแล้วสั่งขั้นต่อไปตามที่ไฟล์บอก</p>
<div class="rp-two">
<div class="rp-card rp-panel"><h3>เกิดอะไรขึ้นในสายทดสอบ</h3><ul class="rp-list">
<li><b>เช็กเทสก่อน:</b> <code>ReviewBusinessLogic</code> ตัวเดียวเทียบเทสของ ticket กับแผน ถ้าสะดุดจะเขียนไฟล์ re-plan แล้ว hook ส่งไป <code>implement-plan</code> คนวางแผนและสร้างใหม่ จากนั้น <code>commit-push-pr</code> พาสายกลับมาที่ <code>self-review</code> สายหนึ่งวางแผนใหม่ได้ครั้งเดียว ถ้าสะดุดอีก ข้อที่ค้างจะส่งให้ผู้รีวิวและเดินต่อไปเช็ก code</li>
<li><b>เช็ก code:</b> agent 3 ตัวกับ <code>/code-review</code> PR ถูกแบ่งเป็นส่วนตามชนิด (code แอป · เทส · เอกสารกับ config) <code>ReviewStructure</code> ตรวจทุกส่วน <code>ReviewSecurity</code> ตรวจส่วน code แอปกับเอกสาร+config ส่วน <code>ReviewBusinessLogic</code> กับ <code>/code-review</code> อ่าน diff ทั้งก้อนครั้งเดียว</li>
<li><b>ไม่มีอะไรค้าง</b> → ไปเทสเลย <b>ถ้ามีค้าง</b> → <code>fix-pr</code> วางแผนทุกข้อก่อน โพสต์แผนบน PR แก้ทีละข้อ (1 ข้อ 1 commit) แล้วกลับให้ <code>self-review</code> ตรวจรอบ 2 ซึ่งตรวจแค่ว่าแก้จริงไหม <code>fix-pr</code> รันครั้งเดียวหลังรอบแรก ไม่วางแผนใหม่ หลังรอบ 2 รันอีกครั้งเฉพาะกรณี merge conflict หรือ check พัง</li>
<li><b>Tier 1–2:</b> สแกน Sonar เต็มชุดตอนจบรอบ code ที่ไม่มีอะไรค้าง และทุกครั้งที่รอบ 2</li></ul></div>
<div class="rp-card rp-panel"><h3>ตอนจบ</h3><ul class="rp-list">
<li><b>ข้อที่ยังค้างหลังรอบ 2:</b> ส่งให้ผู้รีวิวโดยไม่ถาม <code>self-review</code> โพสต์รายงานส่งต่อ PR เป็น "พร้อม" พร้อมรายการที่ค้าง และสถานะ <code>inno/pr-gate</code> เป็น <code>failure</code></li>
<li><b>ไม่เคยส่งต่อ:</b> ข้อ security ที่ยังเปิด หรือ Sonar แดง สายจะล้มเหลวและ PR ค้างเป็น draft</li>
<li><b>ถ้าผ่าน:</b> <code>finish-testing-chain</code> เขียน ticket ชีตเคส vault และ release ticket พร้อมกัน แล้วเขียนเนื้อ PR แล้วโพสต์ <code>inno/pr-gate</code> จึงค่อยเปลี่ยนเป็น "พร้อม" แล้วแจ้งแชตทีม ถ้าโพสต์ status ไม่ได้ PR จะค้างเป็น draft และสายล้ม</li>
<li><b>มีคอมเมนต์รีวิวใหม่หลังพร้อมแล้ว:</b> เปิดสายใหม่ <code>fix-pr</code> ย้าย PR กลับเป็น draft แก้เฉพาะคอมเมนต์ที่ใหม่กว่ารอบก่อน รันเทสอีกรอบ <code>finish-testing-chain</code> เขียนเฉพาะของใหม่แล้วเปลี่ยนเป็น "พร้อม" อีกครั้ง ไม่มีรอบรีวิว</li></ul></div>
</div>
<div class="rp-card rp-panel"><h3>ไฟล์ส่งต่องาน: ใครเขียน ใครอ่าน</h3><ul class="rp-list">
<li><code>.claude/plan/implement-plan-&lt;KEY&gt;.md</code> เขียนโดย <code>implement-plan</code> (<code>implement</code> ติ๊ก checklist · <code>fix-pr</code> เติมบรรทัด <code>Amended</code>) อ่านโดย <code>implement</code> <code>fix-pr</code> <code>ReviewBusinessLogic</code> <code>commit-push-pr</code> <code>finish-testing-chain</code> ไม่มี skill ไหนลบ</li>
<li><code>ui-plan-&lt;KEY&gt;.md</code> (frontend) · <code>api-plan-&lt;KEY&gt;.md</code> (backend) แผนเทส เป็นอินพุตเดียวของ <code>ui-testing</code> / <code>api-testing</code></li>
<li><code>.claude/review/testing-chain.json</code> ไฟล์สถานะของสาย หลาย skill และ hook เขียน <code>finish-testing-chain</code> ลบทิ้งเมื่อจบ ทั้งตอนผ่านและตอนล้ม</li>
<li><code>.claude/review/replan-&lt;KEY&gt;.md</code> เขียนโดย <code>self-review</code> ทุกครั้งที่เทสสะดุด · <code>chain-log-&lt;KEY&gt;.md</code> บันทึกทีละข้อต่อรอบ ลบตอนจบแบบผ่าน เก็บไว้ถ้าสายล้ม</li>
<li>เนื้อ PR ช่วงระหว่างเครื่องหมาย <code>inno:review-summary</code> · thread ที่บรรทัดแรกขึ้นต้น <code>inno:finding &lt;ID&gt;</code> · คอมเมนต์ <code>inno:fix-plan</code> <code>inno:test-result</code> <code>inno:hand-over-report</code> ทั้งหมดอยู่บน PR ไม่มี skill ลบ</li>
<li>ที่เหลือที่อยู่ใน hub: <code>.claude/decisions/&lt;feature&gt;.md</code> · <code>.claude/plan/jira-ticket-*.md</code> · <code>jira-sprint.md</code> · <code>.claude/release-check/*</code> · <code>.claude/audit/&lt;วันที่&gt;.md</code></li></ul></div>
<div class="rp-head"><span class="rp-num">5</span><h2 id="planning">วางแผน: จากไอเดียเป็น ticket</h2><span class="rp-tag rp-doc">ตามเอกสารของ hub</span></div>
<p>skill วางแผน 2 ตัวรันจาก hub แล้วทิ้งไฟล์ไว้ ส่วนคนเดียวที่เขียน ticket คือ skill <code>jira</code></p>

\`\`\`diagram
harness-plan-to-ticket
\`\`\`

<p class="rp-cap"><code>feature-scope</code> บันทึกลิงก์หน้าของตัวเองลงรายการ Artifact ของทีมใน 1Password และสร้าง epic ผ่าน <code>jira</code> ได้ ส่วน <code>feature-plan</code> ใช้การค้นหา code แบบเดียวกัน ยังมี skill อีก 2 ตัวที่ป้อนทางนี้และส่ง spec ให้ <code>jira</code>: <code>poc</code> ลองไอเดียใน worktree ชั่วคราว และ <code>issue-report</code> เปิด GitHub issue พร้อมเพิ่มแถวในชีต issue log</p>
<div class="rp-head"><span class="rp-num">6</span><h2 id="release">ปล่อยของ: จาก ticket ที่เทสแล้วจนถึงแจ้งทีม</h2><span class="rp-tag rp-doc">ตามเอกสารของ hub</span></div>
<p>แต่ละขั้นทิ้งไฟล์บันทึกไว้ให้ขั้นถัดไปอ่าน</p>

\`\`\`diagram
harness-release
\`\`\`

<p class="rp-cap">branch ของ release ตั้งชื่อ <code>release/&lt;KEY&gt;-v&lt;X.Y.Z&gt;</code> <code>release-check</code> อ่าน release ticket ก่อนและแสดงรายการสิ่งที่ผู้รับผิดชอบ release ต้องทำ (ไม่บล็อกงาน) จากนั้นรันเทส staging เอง <code>integration-testing</code> รีเซ็ตและใส่ข้อมูลฐานข้อมูล staging ใหม่ก่อนรัน ส่วน <code>e2e-testing</code> เปิดเบราว์เซอร์กับ Staging UI ที่ deploy แล้ว (ถ้า profile ตั้ง <code>e2e.stagingUrl</code>) หรือกับ build ในเครื่อง (ถ้าไม่ตั้ง) ทั้งคู่อ่านชีตเคสของ epic เขียนชีตผล และเขียนบันทึกที่นับก็ต่อเมื่อระบุ commit ของ release ขั้น 3 ของ <code>release-check</code> ยังเพิ่ม <code>ReviewSecurity</code> บน diff ของ release และ <code>security-audit</code> ของ Cloudflare ที่ปักเวอร์ชันไว้ ทั้งคู่ดูเฉพาะ code แอป <code>deploy-verify</code> ส่งแต่ GET ไปที่ production</p>
<div class="rp-head"><span class="rp-num">7</span><h2 id="systems">ระบบภายนอกทั้ง 21 ตัว</h2></div>
<p>GitHub กับ Jira แบกงานหลัก ที่เหลือใช้เฉพาะ 1–2 ขั้น</p>
<div class="rp-grid">
<div class="rp-card rp-mini"><b>GitHub</b><span>เก็บ code, PR, รีวิว, release ทุก skill ในสาย PR อ่านสถานะจากที่นี่ และ <code>commit-push-pr</code> <code>self-review</code> <code>fix-pr</code> <code>finish-testing-chain</code> เขียนกลับ เช่น push, draft PR, คอมเมนต์, สถานะ <code>inno/pr-gate</code></span></div>
<div class="rp-card rp-mini"><b>GitHub Actions</b><span>ตัวเช็กอัตโนมัติบน PR (lint workflow, ชื่อ PR) และสำรอง repo ทุกวัน 17:00 UTC <code>fix-pr</code> กับ <code>finish-testing-chain</code> อ่านผล</span></div>
<div class="rp-card rp-mini"><b>Jira</b><span>เก็บ ticket เฉพาะ skill <code>jira</code> ที่สร้าง แก้ ผูกลิงก์ <code>implement-plan</code> ใส่ชื่อคนรับงานและย้าย To Do → In Progress <code>finish-testing-chain</code> เขียนคอมเมนต์ แต้ม และ checklist</span></div>
<div class="rp-card rp-mini"><b>Code graph server</b><span>แผนที่ code ว่าใครเรียกใคร <code>inno-code-graph</code> อ่านอย่างเดียว <code>harness-audit</code> ระบุชัดว่าห้ามใช้เครื่องมือเขียนของมัน</span></div>
<div class="rp-card rp-mini"><b>Apidog</b><span>เก็บเคสทดสอบ API <code>implement-plan</code> นำเข้า contract และสร้างเคส <code>api-testing</code> กับ <code>integration-testing</code> รัน <code>apidog-admin</code> จัดการโปรเจกต์</span></div>
<div class="rp-card rp-mini"><b>SonarQube</b><span>สแกนคุณภาพ/ความปลอดภัย Tier 1–2 รันตอนจบรอบ code ทุก skill ที่โพสต์ออกข้างนอกสแกนรหัสลับก่อนเสมอ</span></div>
<div class="rp-card rp-mini"><b>Figma</b><span>ดีไซน์ สอง skill ออกแบบ (<code>figma-design-prototype</code> <code>figma-legacy-port</code>) เขียนลง Figma ที่เหลืออ่านอย่างเดียว</span></div>
<div class="rp-card rp-mini"><b>1Password</b><span>เก็บ webhook, token, secret ของ staging อ่านผ่าน <code>op</code> CLI <code>finish-testing-chain</code> เพิ่มตัวแปร environment ใหม่ทีละตัวโดยขออนุญาตทุกครั้ง</span></div>
<div class="rp-card rp-mini"><b>Google Sheets และ Drive</b><span>ชีตเคสเทส ชีตผลเทส และชีต issue log</span></div>
<div class="rp-card rp-mini"><b>Claude Artifacts</b><span>หน้าเว็บที่เผยแพร่ เช่น หน้า scope, plan, tracker และหน้านี้ อ่านผ่านตัวอ่านของ Artifact ไม่ใช้ <code>WebFetch</code></span></div>
<div class="rp-card rp-mini"><b>Discord และ Google Chat</b><span>แจ้งทีมผ่าน webhook: "PR พร้อมรีวิว", "เทสล้ม", ประกาศ release</span></div>
<div class="rp-card rp-mini"><b>Staging</b><span>ระบบทดลองก่อนขึ้นจริง <code>integration-testing</code> รีเซ็ตและใส่ข้อมูลใหม่ก่อนรัน <code>e2e-testing</code> เปิดเบราว์เซอร์กับ Staging UI สิ่งที่ spec เปลี่ยนใน staging ยังไม่ได้ตาม</span></div>
<div class="rp-card rp-mini"><b>Production</b><span>ระบบจริง <code>deploy-verify</code> ยิงแค่ GET ไม่ล็อกอิน ไม่มีอะไรเขียนได้</span></div>
<div class="rp-card rp-mini"><b>Mailgun</b><span><code>email-template</code> สร้าง template หรือ version ใหม่</span></div>
<div class="rp-card rp-mini"><b>Docker (ในเครื่อง)</b><span><code>api-testing</code> เปิดและปิด stack ทดสอบในเครื่อง</span></div>
<div class="rp-card rp-mini"><b>Playwright (ในเครื่อง)</b><span><code>ui-testing</code> รันโดย mock API · <code>e2e-testing</code> รันกับ staging</span></div>
<div class="rp-card rp-mini"><b>Claude Code CLI และ marketplace</b><span><code>update-plugin</code> <code>update-all-projects</code> <code>project-setup</code> ใช้ติดตั้งหรืออัปเดต plugin</span></div>
<div class="rp-card rp-mini"><b>Claude desktop app</b><span><code>finish-testing-chain</code> เปิด/ปิด Watch · 17 skill ตอนจบเสนอให้ล้าง session</span></div>
<div class="rp-card rp-mini"><b>npm registry</b><span>ใช้ติดตั้งอย่างเดียว (Apidog CLI เมื่อคนตอบรับ)</span></div>
<div class="rp-card rp-mini"><b>plugin อื่นที่ skill เรียกใช้</b><span><code>mattpocock-skills</code> (grilling, domain-modeling, diagnosing-bugs) · <code>/code-review</code> · <code>figma:*</code> · <code>diagram-design</code> · <code>security-guidance</code> · <code>security-audit</code> ของ Cloudflare ที่ปักเวอร์ชันไว้</span></div>
<div class="rp-card rp-mini"><b>OSV และ registry ของ package</b><span>ใช้ตอน <code>release-check</code> ขั้น 3 หลังคนตอบ "ใช่" เท่านั้น ส่งแค่ชื่อและเวอร์ชันของ package สาธารณะ package ส่วนตัวไม่ถูกส่งเลย</span></div>
</div>
<div class="rp-head"><span class="rp-num">8</span><h2 id="skills">skill ทั้ง 39 ตัว ใน 7 ตระกูล</h2></div>
<p class="rp-note">ตัวอักษรหลังชื่อ: o = opus (คิดและตัดสินใจ) · s = sonnet (ทำตามขั้นตอน) · h = haiku (ค้นง่าย ๆ) · ไม่ระบุ = ไฟล์ skill ไม่ได้กำหนดรุ่น</p>
<div class="rp-two">
<div class="rp-card rp-panel"><h3>วางแผน · 8</h3><ul class="rp-list">
<li><code>feature-scope</code> o · ตีกรอบภาพรวมฟีเจอร์ ถามให้ครบก่อน</li>
<li><code>feature-plan</code> o · นับ endpoint/หน้าที่ต้องทำ แล้วตัดเป็น ticket</li>
<li><code>poc</code> o · ลองไอเดียที่ยังไม่มี ticket ใน worktree ชั่วคราว</li>
<li><code>jira</code> s · สร้าง/แก้ ticket ดู preview และยืนยันก่อนเขียนเสมอ</li>
<li><code>jira-card-picker</code> s · บอกว่า ticket ไหนเริ่มได้เลย</li>
<li><code>story-points-refresh</code> s · ปรับตารางแต้มประเมินงาน</li>
<li><code>issue-report</code> o · ตรวจปัญหาที่เจอ แล้วเปิด issue + log + ticket</li>
<li><code>timeline</code> s · ทำหน้า timeline</li></ul></div>
<div class="rp-card rp-panel"><h3>สร้างงาน · 3</h3><ul class="rp-list">
<li><code>implement-plan</code> o · วางแผน ticket เดียวก่อนมี code แล้วเขียนเทส</li>
<li><code>implement</code> s · สร้างตามแผนที่อนุมัติ ไม่เขียนเทส</li>
<li><code>unit-test</code> s · เขียน unit test ไฟล์เดียว</li></ul></div>
<div class="rp-card rp-panel"><h3>PR และสายทดสอบ · 7</h3><ul class="rp-list">
<li><code>commit-push-pr</code> s · commit ทีละหน่วย push เปิด draft PR</li>
<li><code>self-review</code> o · ตรวจเทสก่อน แล้วตรวจ code ด้วย agent 3 ตัว</li>
<li><code>fix-pr</code> o · วางแผนและแก้ทุกข้อที่รีวิวหรือ check เจอ</li>
<li><code>ui-testing</code> s · รัน Playwright กับ API ที่ mock</li>
<li><code>api-testing</code> s · รันเคส API ในเครื่อง</li>
<li><code>finish-testing-chain</code> s · ปิดสาย เช็กเงื่อนไขผ่าน</li>
<li><code>explain-fix</code> o · อธิบายสิ่งที่แก้</li></ul></div>
<div class="rp-card rp-panel"><h3>ปล่อยของ · 7</h3><ul class="rp-list">
<li><code>release-check</code> o · ตรวจทั้ง codebase ก่อนปล่อย</li>
<li><code>e2e-testing</code> s · รัน Playwright กับ API จริงบน staging (frontend)</li>
<li><code>integration-testing</code> s · รันเคส API บน staging (backend)</li>
<li><code>commit-push-release</code> s · เปิด PR ของ release 2 อัน</li>
<li><code>deploy-verify</code> s · เช็ก production ด้วย GET</li>
<li><code>deploy-notify</code> s · โพสต์แจ้ง release ลงแชตทีม</li>
<li><code>apidog-admin</code> s · จัดการโปรเจกต์/โมดูล/เคสของ Apidog</li></ul></div>
<div class="rp-card rp-panel"><h3>ตั้งค่าและดูแล · 9</h3><ul class="rp-list">
<li><code>project-setup</code> s · ต่อ repo เข้า hub ครั้งแรก</li>
<li><code>claude-setup</code> s · ตรวจและซ่อมเครื่องให้ได้มาตรฐาน</li>
<li><code>update-plugin</code> s · อัปเดตของทั้งหมดในเครื่อง</li>
<li><code>update-all-projects</code> s · ส่งของใหม่ไปทุก repo ด้วย PR</li>
<li><code>harness-audit</code> o · audit ทุก repo หา tech debt และบั๊ก</li>
<li><code>harness-factory</code> o · วาดหน้าแผนที่นี้ใหม่</li>
<li><code>orient</code> s · พิมพ์ภาพรวมของ repo</li>
<li><code>list-skills</code> h · แสดงรายการ skill</li>
<li><code>tokenizer</code> s · บีบไฟล์ของ agent ให้สั้น</li></ul></div>
<div class="rp-card rp-panel"><h3>ดีไซน์และเนื้อหา · 3 และ ทั่วไป · 2</h3><ul class="rp-list">
<li><code>figma-design-prototype</code> o · สร้างต้นแบบใน Figma จาก code จริง</li>
<li><code>figma-legacy-port</code> · ย้ายหน้าเก่าเข้า Figma</li>
<li><code>email-template</code> s · ทำ template อีเมลใน Mailgun</li>
<li><code>caveman</code> · ทั่วไป (ไฟล์ไม่ระบุว่าอ่านหรือเขียนอะไร)</li>
<li><code>zoom-out</code> · ทั่วไป (อ่าน glossary ของโปรเจกต์)</li></ul></div>
</div>
<div class="rp-head"><span class="rp-num">9</span><h2 id="agents">agent card 10 ใบ</h2></div>
<p>card มีไว้ "ล็อกเครื่องมือ" เพื่อให้ผู้ช่วยที่อ่านเนื้อหาจากข้างนอกเขียนอะไรไม่ได้ ผู้รีวิว 3 ตัวรายงานสิ่งที่เจอ ไม่เสนอวิธีแก้ (วิธีแก้เป็นแผนของ <code>fix-pr</code>) และข้อความใน diff ที่พยายามบังคับให้รีวิวเอนเอียงจะถูกรายงานว่าเป็นคำสั่งที่ถูกแอบใส่</p>
<div class="rp-grid">
<div class="rp-card rp-mini"><b>CodeExplore</b><span>haiku · อ่านและค้นไฟล์ คืนข้อเท็จจริงจาก path ที่ผู้เรียกบอก</span></div>
<div class="rp-card rp-mini"><b>GraphExplore</b><span>haiku · เดินใน code graph จากจุดเริ่มที่กำหนด</span></div>
<div class="rp-card rp-mini"><b>ArtifactExplore</b><span>haiku · ดึงหน้าเว็บและอ่าน Artifact ที่เผยแพร่แล้ว ไม่เผยแพร่เอง</span></div>
<div class="rp-card rp-mini"><b>JiraExplore</b><span>opus · รันการค้นหาที่กำหนด ไม่เขียน ticket</span></div>
<div class="rp-card rp-mini"><b>DepartmentLead</b><span>opus · คุมแผนก 1 แผนก เขียนได้แค่ไฟล์ของตัวเอง 2 ไฟล์</span></div>
<div class="rp-card rp-mini"><b>Advisor</b><span>fable · ให้คำแนะนำเรื่องแผนหรือโจทย์ยาก ไม่ตัดสินใจเอง</span></div>
<div class="rp-card rp-mini"><b>ReviewSecurity</b><span>opus · เช็กความปลอดภัย รันเดี่ยว ๆ ได้ใน <code>release-check</code> ขั้น 3</span></div>
<div class="rp-card rp-mini"><b>ReviewStructure</b><span>opus · สถาปัตยกรรม กฎ เทส คุณภาพ ประสิทธิภาพ ฐานข้อมูล</span></div>
<div class="rp-card rp-mini"><b>ReviewBusinessLogic</b><span>opus · ทำงานก่อนเสมอ เทียบเทสกับแผน แล้วเทียบ diff ทั้งก้อนกับแผน</span></div>
<div class="rp-card rp-mini"><b>CodeReview</b><span>opus · เก็บแม่แบบรีวิว ไม่เคยถูกเรียกเป็น agent</span></div>
</div>
<div class="rp-head"><span class="rp-num">10</span><h2 id="hooks">hook, gate และ script</h2></div>
<p>hook รันเอง gate คนหรือเทสเป็นคนรัน (มี 1 ตัวคือตัวเช็กบันทึกของหน้านี้ ที่รันจาก pre-push hook ด้วย) ส่วน script ใน bundle เป็นของที่ skill เรียกใช้</p>
<div class="rp-two">
<div class="rp-card rp-panel"><h3>ที่รันเอง</h3><ul class="rp-list">
<li><code>check-plugin-version.mjs</code> ตอนเริ่ม session · เทียบเวอร์ชัน plugin กับ <code>master</code> และสำเนากฎกับต้นฉบับ แล้วขึ้นข้อความ ผ่าน / ล้างแคช / หยุด และพิมพ์บรรทัดเตือนให้อ่านกฎก่อนแก้ code</li>
<li><code>testing-chain-next.mjs</code> ตอน Claude หยุดตอบ (เฉพาะที่ header ของ <code>commit-push-pr</code> กับ <code>fix-pr</code>) · อ่านไฟล์สถานะแล้วสั่งขั้นต่อไป</li>
<li><code>tailor-reminder.mjs</code> ทุก prompt · เติมข้อความเตือนสั้น ๆ เรื่องระดับและภาษา</li>
<li><code>tailor-recall.mjs</code> ตอนเริ่ม session หลัง compact · เติมสไตล์คำตอบกลับเข้ามา</li>
<li><code>.husky/</code> 6 git hook · ตัว pre-push จะหยุดการ push ถ้าหน้านี้เก่ากว่าไฟล์ที่มันแสดง</li>
<li>GitHub workflows: เช็กทุก PR และสำรองข้อมูลวันละครั้ง</li></ul></div>
<div class="rp-card rp-panel"><h3>gate ใน hub</h3><ul class="rp-list">
<li><code>verify-vendored.mjs</code> ตรวจ หรือ <code>--write</code> สร้าง contract จากตัวกฎ</li>
<li><code>sync-config.mjs</code> 17 gate · หรือซิงก์ 1 โปรเจกต์</li>
<li><code>codegraph-tools.mjs</code> · <code>lint-checks.mjs</code> · <code>lint-dry-run.mjs</code> (อ่านไฟล์ของ repo ผ่าน git เท่านั้น ไม่แตะ repo)</li>
<li><code>skill-shape.mjs</code> · <code>skill-guidance.mjs</code> · <code>harness-page.mjs</code></li>
<li><code>rule-eval/run.mjs</code> รันด้วยมือสำหรับทุกการเปลี่ยนพฤติกรรม เริ่ม session ที่เสียเงินก็ต่อเมื่อใส่ <code>--yes</code></li>
<li>ไฟล์เทส 62 ไฟล์ รันด้วย <code>npx jest scripts</code></li></ul></div>
</div>
<div class="rp-grid">
<div class="rp-card rp-mini"><b>script ของ Apidog · 8</b><span><code>apidog-cli</code> <code>apidog-contract-check</code> <code>apidog-create-cases</code> <code>apidog-file-schemas</code> <code>apidog-role-tokens</code> <code>apidog-run-cases</code> <code>apidog-staging-cases</code> <code>apidog-validate-import</code></span></div>
<div class="rp-card rp-mini"><b>ส่งของเข้า repo · 4</b><span><code>deliver-stack-contracts</code> เขียนกฎ stack · <code>deliver-settings-ask</code> แก้ settings · <code>deliver-e2e-runner</code> · <code>deliver-integration-stack</code></span></div>
<div class="rp-card rp-mini"><b>รีวิวและสาย · 8</b><span><code>adr-index</code> <code>base-merge-only</code> <code>changed-lines</code> <code>check-review-coverage</code> <code>review-lane</code> <code>testing-chain-wait</code> <code>sonar-review</code> <code>merge-ui-videos</code></span></div>
<div class="rp-card rp-mini"><b>ตรวจและบันทึก · 6</b><span><code>check-project-rules</code> <code>print-stack-rules</code> <code>test-folder-lint-probe</code> <code>live-host-check</code> <code>deploy-verify</code> <code>story-points</code></span></div>
</div>
<div class="rp-head"><span class="rp-num">11</span><h2 id="folders">ไฟล์ของ harness อยู่ที่ไหน</h2></div>
<p>มี 3 ที่: repo ของ hub · โฟลเดอร์ home ของแต่ละเครื่อง · repo ของแต่ละโปรเจกต์</p>
<div class="rp-two">
<div class="rp-card rp-panel"><h3>Hub repository</h3><ul class="rp-list">
<li><code>plugins/inno-skills/rules/</code> ตัวกฎ: ระบบ 6 · base 4 · stack 26 · build 34 (คนแก้ผ่าน PR)</li>
<li><code>plugins/inno-skills/contracts/</code> contract ที่สร้างให้ 1 ต่อ 1 กฎ + check list 5 ชุด</li>
<li><code>plugins/inno-skills/skills/</code> 39 skill · <code>agents/</code> 10 card · <code>hooks/</code> 2 ตัว</li>
<li><code>plugins/inno-skills/references/</code> เอกสารอ้างอิงที่ใช้ร่วม 32 ไฟล์ + สรุปของ hub 8 ไฟล์</li>
<li><code>plugins/inno-skills/scripts/</code> script 26 ตัว · <code>lint/</code> check 5 ชุด</li>
<li><code>plugins/tailor/</code> plugin ปรับสไตล์คำตอบ</li>
<li><code>config/projects/&lt;key&gt;/</code> profile 18 โปรเจกต์ + <code>profile.schema.json</code></li>
<li><code>scripts/</code> gate ของ hub, lint dry run, ไฟล์เทส 62 ไฟล์, ตัวรันสถานการณ์ <code>rule-eval/</code></li>
<li><code>docs/</code> บันทึกการตัดสินใจ (ADR) 49 ฉบับ · บันทึกการรันสถานการณ์ 26 ฉบับ · <code>harness-agent-factory/</code> ที่มาของหน้านี้ (agent ไม่เคยโหลด <code>docs/adr/</code>)</li>
<li><code>.claude/</code> สำเนากฎ base ของ hub เอง · ธีม Artifact · ไฟล์ <code>plan/ review/ decisions/ audit/</code> ที่ไม่ขึ้น git</li>
<li><code>CLAUDE.md</code> · <code>GLOSSARY.md</code> · <code>.husky/</code> (6 git hook) · <code>.github/workflows/</code> (3 workflow)</li></ul></div>
<div class="rp-card rp-panel"><h3>แต่ละเครื่อง (home folder)</h3><ul class="rp-list">
<li><code>~/.claude/CLAUDE.md</code> มีบรรทัดเดียว <code>@inno-system.md</code></li>
<li><code>~/.claude/inno-system.md</code> ลิงก์ไปที่ <code>rules/system/index.md</code> ในสำเนา hub</li>
<li><code>~/.claude/settings.json</code> plugin 5 ตัว marketplace 2 ที่ <code>inno-tools</code> เปิด <code>autoUpdate</code></li>
<li><code>~/.claude/plugins/marketplaces/inno-tools/</code> สำเนา hub ที่ <code>master</code></li>
<li><code>~/.claude/plugins/cache/</code> เวอร์ชัน plugin ที่ติดตั้ง</li>
<li><code>~/.claude/.cache/</code> แคชอายุ 1 วัน 4 ไฟล์ของ hook ตอนเริ่ม (<code>update-plugin</code> ลบทิ้งได้)</li>
<li><code>~/.claude/.tailor-level</code> · <code>.tailor-lang</code> ระดับและภาษาของคำตอบ</li>
<li><code>~/.diagram-design/profiles/secinsight.md</code> โปรไฟล์ของ diagram</li>
<li><code>~/.cache/inno-code-graph/mirrors/</code> สำเนา git ของ repo ที่ audit</li></ul></div>
<div class="rp-card rp-panel"><h3>repo ของแต่ละโปรเจกต์</h3><ul class="rp-list">
<li><code>.claude/project-profile.json</code> ตัวตน stack tier และคำสั่ง · เกือบทุก skill อ่านเป็นอย่างแรก</li>
<li><code>.claude/rules/base/</code> · <code>stack/</code> สำเนากฎที่ commit ไว้</li>
<li><code>.claude/rules/&lt;topic&gt;-project.md</code> กฎเฉพาะของ repo เอง</li>
<li><code>.claude/settings.json</code> plugin, hook ตัวเช็กตอนเริ่ม, บล็อก "ถามก่อน"</li>
<li><code>.claude/plan/ review/ decisions/ release-check/</code> ไฟล์ส่งต่องาน ไม่ขึ้น git</li>
<li><code>CLAUDE.md</code> ตัวตนของ repo · <code>.diagram-design</code> ตัวระบุโปรไฟล์ diagram</li>
<li><code>src/</code> · <code>tests/</code> code และเทส (<code>implement</code> เขียน source · <code>implement-plan</code> เขียน unit test กับ spec · <code>fix-pr</code> และ <code>unit-test</code> ก็แก้ได้)</li></ul></div>
</div>
<div class="rp-head"><span class="rp-num">!</span><h2 id="gaps">ยังไม่ได้ตรวจ และเรื่องที่ค้าง</h2></div>
<div class="rp-two">
<div class="rp-card rp-todo"><h3>ยังไม่ได้ตรวจ</h3><ul class="rp-flat">
<li>script ใน bundle 7 ตัวถูกเอ่ยถึงใน skill แต่ยังไม่ได้เปิดดู: <code>apidog-file-schemas</code> <code>apidog-run-cases</code> <code>apidog-staging-cases</code> <code>apidog-validate-import</code> <code>live-host-check</code> <code>merge-ui-videos</code> <code>story-points</code> และ <code>lib/plugin-list.mjs</code></li>
<li>ใน <code>tailor</code> ตามรอยแค่การต่อ hook และไฟล์ตั้งค่า สคริปต์ Python 2 ตัวและ skill เล็ก 6 ตัวยังไม่ได้ดู</li>
<li>รายชื่อ gate 17 ตัวของ <code>sync-config.mjs</code> ครบ แต่ยังไม่ได้ตรวจว่าแต่ละตัวอ่านอะไร</li>
<li>workflow สำรองข้อมูลส่งต่อไป workflow ใน repo อื่น ปลายทางการอัปโหลดยังไม่ได้ตาม</li>
<li>สิ่งที่เคสบนเบราว์เซอร์และเคส Apidog เปลี่ยนใน staging</li>
<li>skill ของแต่ละโปรเจกต์ใต้ <code>config/projects/&lt;key&gt;/skills/</code> และเนื้อหาของ <code>docs/agents/</code> <code>docs/team/</code> <code>docs/handoff/</code> <code>docs/business/</code></li></ul></div>
<div class="rp-card rp-todo"><h3>ตรวจมาไกลแค่ไหน</h3><ul class="rp-flat">
<li>ลูกศรทุกเส้นในภาพเทียบกับไฟล์ skill หรือสรุปสายงานของ hub เอง</li>
<li>เซลล์ในตารางมาจากการให้ผู้ช่วยอ่านทีละโฟลเดอร์ skill แบบอ่านอย่างเดียว บวกการนับคำสำคัญทั่ว 40 skill ของร่างแรก ไม่ได้เปิดซ้ำทีละเซลล์</li>
<li>ภาพทั้ง 7 ผ่านการตรวจโครงสร้างและตำแหน่งของเครื่องมือวาด และถูกเรนเดอร์แล้วดู 1 ครั้ง ภาพ 2 รูปแก้ทีหลังและผ่านแค่การตรวจอัตโนมัติ</li>
<li>ภาพวงจรปัญหาสู่กฎวาดจากไฟล์ skill และ reference ยังไม่ได้ตามการเปลี่ยนกฎจริงในอดีตตั้งแต่ issue จนถึง release</li>
<li>การหาว่า "ใครอ่านส่วนที่พลาด" ค้นด้วยคำ "harness part" ทั่ว hub ขั้นที่ใช้คำอื่นจะหลุด</li>
<li>ภาพที่เกินคำแนะนำของเครื่องมือวาด (9 กล่อง 12 ลูกศร) มี 1 ภาพ คือสายปล่อยของ (10 กล่อง 13 ลูกศร)</li>
<li>วาดจาก <code>6b668d98</code> เมื่อ 4 ธ.ค. 2026 แล้วตรวจซ้ำเทียบไฟล์ที่เปลี่ยนหลายรอบจนถึง <code>616f2200</code> (branch <code>chore/inno-skills-update</code>) เมื่อ 11 ธ.ค. 2026 ทุกครั้งนับจำนวนใหม่ทั้งหมด</li></ul></div>
</div>
<div class="rp-card rp-alert rp-panel"><h3>เจอระหว่างทาง: รายงานแล้ว ยังไม่ได้แก้</h3><ul class="rp-flat">
<li><b>ตัวกันการ rebase:</b> <code>.husky/pre-rebase:10</code> เขียน <code>[ "$2" = "develop"]</code> ไม่มีช่องว่างก่อน <code>]</code> ทำให้การทดสอบ error ตัวกันของ <code>develop</code> เลยไม่เคยทำงาน (ตัวกันของ <code>main</code> บรรทัด 4 ใช้ได้) → <a href="https://github.com/secplayground/inno-system-doc/issues/219">issue 219</a> · <code>IP-14</code> · <a href="https://secplayground-team.atlassian.net/browse/IT-2607">IT-2607</a></li>
<li><b>รายการ plugin:</b> <code>references/config-model.md:63</code> ใส่ <code>security-guidance</code> ในบล็อก plugin ระดับ repo แต่บรรทัด 132 ของไฟล์เดียวกันบอกว่า plugin นี้ไม่เคยมี key ในระดับ repo และไฟล์ <code>.claude/settings.json</code> ของ hub ก็ไม่มี skill ตั้งค่ากับ skill ส่งของจะลบ key นั้นทิ้งเมื่อเจอ → <a href="https://github.com/secplayground/inno-system-doc/issues/221">issue 221</a> · <code>IP-16</code> · <a href="https://secplayground-team.atlassian.net/browse/IT-2610">IT-2610</a></li>
<li><b>ข้อความ hook ที่เลิกใช้แล้ว:</b> <code>project-setup/SKILL.md:121</code> อธิบาย hook เตือนตามขนาดตอน Stop เหมือนมันยังมีอยู่ ขณะที่บรรทัด 117 ของไฟล์เดียวกันและ <code>CLAUDE.md:48</code> บอกว่าไม่มีและห้ามเพิ่ม → <a href="https://github.com/secplayground/inno-system-doc/issues/222">issue 222</a> · <code>IP-17</code> · <a href="https://secplayground-team.atlassian.net/browse/IT-2611">IT-2611</a></li>
<li><b>ข้อต่อที่หายของวงจรผลย้อนกลับ:</b> <code>issue-report/SKILL.md:128</code> ระบุว่าส่วนไหนของ harness ปล่อยบั๊กหลุด แต่ไม่มีอะไรทำตามชื่อนั้น และรายงานที่ทำใน repo ของโปรเจกต์ไม่เคยไปถึง hub (ดูหัวข้อ 3) → <a href="https://github.com/secplayground/inno-system-doc/issues/223">issue 223</a> · <code>IP-18</code> · <a href="https://secplayground-team.atlassian.net/browse/IT-2613">IT-2613</a></li></ul></div>
<div class="rp-card rp-todo"><h3>แก้ไปแล้วนับจากร่างแรก</h3><ul class="rp-flat">
<li>หน้านี้เป็นแผนที่ harness หลักของ hub บันทึกใน <code>references/artifact-registry.md</code> และมีแถว favicon ใน <code>references/hub/artifacts.md</code></li>
<li>หน้า Hub Architecture เก่ายังอยู่เหมือนเดิม แต่ hub เลิกลิงก์ไปแล้ว</li>
<li>ต้นฉบับหน้านี้อยู่ใน hub ที่ <code>docs/harness-agent-factory/</code> <code>harness-factory</code> วาดใหม่ให้ และ pre-push หยุดการ push ถ้าหน้าเก่ากว่าไฟล์ที่ commit</li>
<li>เรื่องเส้นทางรายงาน audit ที่รายงานไว้ใน <a href="https://github.com/secplayground/inno-system-doc/issues/220">issue 220</a> · <code>IP-15</code> · <a href="https://secplayground-team.atlassian.net/browse/IT-2609">IT-2609</a>: ตอนนี้ทั้ง 2 stack เขียนและเก็บ <code>.claude/release-check/&lt;version&gt;.md</code> และ <code>commit-push-release</code> อ่านจากที่นั่น (merge เข้า <code>develop</code> ที่ <code>1d0af8e5</code>)</li></ul></div>
<p class="rp-foot">อ่านจบแล้ว เก่งมาก!<br>ที่มา: artifact "Harness Agent Factory" (ร่างต้นฉบับภาษาอังกฤษ) วาดจาก <code>inno-system-doc</code> @ <code>616f2200</code> · หน้านี้สรุปเป็นภาษาไทย ตัดรายละเอียดเชิงตารางยาว ๆ ออก แต่คงภาพทุกภาพ ข้อจำกัด และเรื่องค้างไว้ครบ</p>`,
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
