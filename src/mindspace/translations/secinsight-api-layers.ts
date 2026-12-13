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
  "name-the-file-by-layer": {
    title: 'ตั้งชื่อไฟล์ตามเลเยอร์',
    instructions: 'เติม `isValidFileName` ให้คืน `true` เฉพาะเมื่อ `fileName` ตรงกับกฎตั้งชื่อของ `layer` นั้น: `controller` ลงท้าย `Controller.ts`, `usecase` ลงท้าย `UseCase.ts`, `service` ลงท้าย `Service.ts`, `repository` ลงท้าย `Repository.ts` โดยทั้งหมดเป็น PascalCase; `model` เป็นชื่อ PascalCase ที่ **ไม่มี** คำต่อท้าย (`EventModel.ts` จึงผิด); `route` เป็นตัวพิมพ์เล็กแบบ kebab-case ลงท้าย `.routes.ts`; `helper` เป็น camelCase',
    hint: 'สร้าง regular expression หนึ่งตัวต่อหนึ่งเลเยอร์ สี่เลเยอร์ที่มีคำต่อท้ายมีรูปร่างเหมือนกัน: `^[A-Z][A-Za-z0-9]*Controller\\.ts$` ส่วน model ต้องขึ้นต้นด้วยตัวพิมพ์ใหญ่และต้องไม่ลงท้ายด้วยคำของเลเยอร์อื่น',
  },
};

export default th;
