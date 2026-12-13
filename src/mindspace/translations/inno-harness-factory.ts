import type { LabTh } from "../seeders/types";

// Thai lab text, keyed by lab id. Code spans stay as written.
const th: Record<string, LabTh> = {
  "harness-audit": {
    title: "ตรวจ harness",
    instructions: "เติมห้าฟังก์ชันให้ตรงกับ harness ที่อธิบายในบทนี้ `ruleCopyPath(tier)`: ที่อยู่ของสำเนากฎชั้น `system`, `base`, `stack`, `project` (`~/.claude/inno-system.md`, `.claude/rules/base/`, `.claude/rules/stack/`, `.claude/rules/<topic>-project.md`) `modelFor(skill)`: `opus` สำหรับ `implement-plan`, `self-review`, `fix-pr`, `feature-scope`, `release-check` `haiku` สำหรับ `list-skills` และ `sonnet` สำหรับ skill อื่นทั้งหมด `nextStep(step, hasFindings, stack, round)`: สายทดสอบ หลัง `commit-push-pr` คือ `self-review` ถ้า `self-review` รอบ 1 เจอข้อค้างไป `fix-pr` ถ้าไม่เจอ หรืออยู่รอบ 2 ไป `ui-testing` (frontend) หรือ `api-testing` (backend) `fix-pr` กลับไป `self-review` ขั้นเทสไป `finish-testing-chain` ซึ่งจบที่ `ready` `productionAllows(method)`: production รับแค่ `GET` `isAutomatic(step)`: `true` สำหรับ `session-start version check`, `stop hook starts next skill` และ `weekly audit` นอกนั้น `false` เช่น `turn a finding into a rule`",
    hint: "ใช้ object lookup สำหรับ `ruleCopyPath` ส่วน `modelFor` ให้ลิสต์ skill ที่เป็น opus กับตัวเดียวที่เป็น haiku แล้วให้ค่าเริ่มต้นเป็น sonnet ใน `nextStep` เฉพาะ `self-review` รอบ 1 ที่มีข้อค้างเท่านั้นที่ไป `fix-pr` นอกนั้นไปขั้นเทส `isAutomatic` เป็นรายการที่อนุญาตสั้น ๆ",
  },
};

export default th;
