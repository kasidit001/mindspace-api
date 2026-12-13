import type { LabTh } from "../seeders/types";

// Thai lab text, keyed by lab id. Code spans stay as written.
const th: Record<string, LabTh> = {
  "name-the-next-file": {
    title: "บอกชื่อไฟล์ถัดไป",
    instructions: "เติม `nextFileFor` ให้อ่านบรรทัดอ้างอิง `this.<X>Service.foo()` หรือ `this.<X>Repository.foo()` (สัญญาณของการข้ามจาก Service ไป Repository ตามบทเรียนนี้) แล้วคืนพาธของไฟล์ถัดไป คือ `src/services/<X>Service.ts` หรือ `src/repositories/<X>Repository.ts`",
    hint: "regex แบบ `/this\\.(\\w+)(Service|Repository)\\./` จับได้ทั้งชื่อและเลเยอร์",
  },
  "classify-the-return-contract": {
    title: "จัดประเภทสัญญาค่าที่คืน",
    instructions: "เติม `classifyContract` ให้อ่านชื่อเมธอดแล้วคืนว่ามีสัญญาค่าที่คืนแบบไหน ตามกฎของบทเรียนนี้ คือ `\"nullable\"` สำหรับ `find<X>By<Key>`, `\"list\"` สำหรับ `getAll<X>` และ `get<X>Options`, `\"guaranteed\"` สำหรับ `get<X>By<Key>`, `\"mutation\"` สำหรับ `create<X>`, `update<X>By<Key>` และ `delete<X>By<Key>`",
    hint: "เช็กคำนำหน้าของ mutation (create/update/delete) ก่อน แล้วตามด้วย getAll/Options และสุดท้ายคือ find*By* กับ get*By*",
  },
  "which-side-gets-a-migration": {
    title: "ฝั่งไหนมี Migration?",
    instructions: "เติม `hasMigrations` ให้รับสตริงการเรียก `SequelizeConnection.getClient(...)` (ตามที่ปรากฏใน `src/models/index.ts`) แล้วคืน `true` เฉพาะ connection `secinsight` ตามกฎของบทเรียนนี้ที่ว่า `secinsight` ใช้ migration ส่วน `misp` ไม่ใช้",
    hint: "ชื่อ connection ทั้งสองต่างกันที่มีคำว่า \"secinsight\" หรือไม่ ใช้ `getClientCall.includes('secinsightConnection')` ก็พอ",
  },
  "standards-audit": {
    title: "ตรวจมาตรฐาน",
    instructions: "เติมห้าฟังก์ชันให้ตรงกับมาตรฐานในบทนี้ `isValidFileName(layer, fileName)`: `controller`, `usecase`, `service`, `repository` ต้องเป็น PascalCase พร้อมคำลงท้าย (`Controller.ts`, `UseCase.ts`, `Service.ts`, `Repository.ts`); `model` เป็น PascalCase ไม่มีคำลงท้ายของเลเยอร์; `route` เป็น kebab-case ตัวพิมพ์เล็กลงท้าย `.routes.ts`; `helper` เป็น camelCase `caseFor(kind)`: รูปแบบตัวอักษรของ `folder`, `helperFolder`, `table`, `url`, `class`, `variable` `homeFolder(item)`: ที่อยู่ของ `scheduled job entry`, `error type`, `response shape`, `request validation type`, `payload type`, `migration`, `database connection`, `rate limiter` `fixCommand(cmd)`: เปลี่ยน `bun test...` เป็น `bun run test...` คำสั่งอื่นไม่แตะ `ruleStatus(rule)`: `verified` หรือ `document-only`",
    hint: "ใช้ object lookup สำหรับ `caseFor`, `homeFolder` และ `ruleStatus` ส่วน `fixCommand` เติม `run` เฉพาะคำสั่งที่ขึ้นต้นด้วย `bun test` ชื่อไฟล์ใช้ regular expression หนึ่งตัวต่อเลเยอร์ model ต้องขึ้นต้นด้วยตัวพิมพ์ใหญ่และไม่ลงท้ายด้วยคำของเลเยอร์อื่น",
  },
};

export default th;
