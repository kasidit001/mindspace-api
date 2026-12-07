import type { LabTh } from "../seeders/types";

const PREDICT = "โปรแกรมนี้พิมพ์อะไร เขียนแต่ละบรรทัดที่พิมพ์ในบรรทัดของตัวเอง แล้วเทียบกับสิ่งที่ Node จริงพิมพ์ออกมา";

export const part2: Record<string, LabTh> = {
  "ts-19-function-overloading-predict": {
    title: "ทาย: Function Overloading",
    instructions: PREDICT,
    explanation: "ตอน runtime มีฟังก์ชันเดียวที่แตกสาขาตามชนิดของอาร์กิวเมนต์ บรรทัด overload หายไปเมื่อ TypeScript คอมไพล์เป็น JavaScript",
  },
  "ts-20-function-types-quiz": {
    title: "ทดสอบ: Function Types",
    instructions: "`[1, 2, 3].forEach((n) => results.push(n));` โดย `forEach` คาดหวัง `(value: number) => void` ทำไมถึงคอมไพล์ผ่านทั้งที่ `push` คืนตัวเลข",
    explanation: "สำหรับ *ชนิด* ของฟังก์ชันที่คืน `void` TypeScript อนุญาตให้ implementation คืนค่าได้ เพราะผลลัพธ์ถูกละไว้อยู่แล้ว",
    options: ["คอมไพล์ไม่ผ่าน ต้องใช้วงเล็บปีกกา", "callback ที่ระบุว่าคืน `void` คืนค่าอะไรก็ได้ ซึ่งผู้เรียกจะไม่สนใจ", "คอมไพเลอร์ยกเว้นให้ `push` เป็นกรณีพิเศษ", "`forEach` ถูกระบุชนิดให้คืน `any`"],
  },
  "ts-20-function-types-lab": {
    title: "curry และ compose แบบมีชนิด",
    instructions: "เขียนตัวช่วย generic สองตัว:\n\n- `curry2<A, B, C>(fn: (a: A, b: B) => C): (a: A) => (b: B) => C` แปลงฟังก์ชันสองอาร์กิวเมนต์ให้เป็นสายของฟังก์ชันที่รับทีละอาร์กิวเมนต์\n- `compose<A, B, C>(f: (b: B) => C, g: (a: A) => B): (a: A) => C` คืนฟังก์ชันที่เรียก `g` ก่อนแล้วจึงเรียก `f`",
    hint: "`curry2` คืน `(a) => (b) => fn(a, b)` ส่วน `compose` คืน `(a) => f(g(a))`",
  },
  "ts-21-type-compatibility-quiz": {
    title: "ทดสอบ: Type Compatibility",
    instructions: "`const o = { x: 1, y: 2 }; const p: { x: number } = o;` และ `const q: { x: number } = { x: 1, y: 2 };` บรรทัดไหน error",
    explanation: "structural typing โดยทั่วไปยอมให้มีพร็อพเพอร์ตีเกิน แต่ลิเทอรัลที่เขียนตรง ๆ ในการ assign จะถูกตรวจพร็อพเพอร์ตีที่ไม่รู้จัก เพื่อจับการพิมพ์ผิด",
    options: ["ไม่มีบรรทัดไหน", "เฉพาะบรรทัดแรก", "เฉพาะบรรทัดที่สอง เพราะออบเจ็กต์ลิเทอรัลสดใหม่ถูกตรวจ excess property", "ทั้งสองบรรทัด"],
  },
  "ts-22-covariance-contravariance-quiz": {
    title: "ทดสอบ: Covariance และ Contravariance",
    instructions: "เมื่อเปิด `strictFunctionTypes` การ assign แบบใดอนุญาต (`Dog extends Animal`)",
    explanation: "พารามิเตอร์เป็น contravariant ฟังก์ชันที่รับ Animal ใดก็ได้ปลอดภัยในที่ที่คาดหวังฟังก์ชันที่รับเฉพาะ Dog ส่วนทางกลับกันอาจได้ Cat",
    options: ["`const f: (d: Dog) => void = ...` assign ให้ตัวแปรชนิด `(a: Animal) => void`", "`const f: (a: Animal) => void = ...` assign ให้ตัวแปรชนิด `(d: Dog) => void`", "ได้ทั้งสองทิศทาง", "ไม่ได้ทั้งสองทิศทาง"],
  },
  "ts-23-enums-const-assertions-quiz": {
    title: "ทดสอบ: Enum และ Const Assertion",
    instructions: "ทำไมหลายทีมจึงชอบ `const Status = { ... } as const` ร่วมกับ union type มากกว่า `enum` ของ TypeScript",
    explanation: "ออบเจ็กต์ const เป็น JavaScript ธรรมดา ขณะที่ enum สร้างโค้ดเพิ่มตอน runtime และ (enum ตัวเลข) รับตัวเลขอะไรก็ได้ (`as const` มีผลตอนคอมไพล์เท่านั้น ไม่ได้ freeze อะไร)",
    options: ["enum เก็บสตริงไม่ได้", "ไม่สร้างกลไกของ enum ค่าเป็นสตริงธรรมดา และใช้ได้เมื่อชนิดถูกตัดออกเฉย ๆ", "enum ถูกเลิกใช้และถูกลบแล้ว", "`as const` สร้างออบเจ็กต์ตอน runtime ที่ถูก freeze"],
  },
  "ts-23-enums-const-assertions-predict": {
    title: "ทาย: Enum และ Const Assertion",
    instructions: PREDICT,
    explanation: "enum ตัวเลขคอมไพล์เป็นออบเจ็กต์ที่แมปได้สองทาง คือชื่อไปตัวเลข และตัวเลขกลับไปชื่อ จึงทำให้ Object.keys แสดงคีย์ตัวเลขก่อน แล้วจึงเป็นชื่อ",
  },
  "ts-23-enums-const-assertions-lab": {
    title: "ค่า Status และ guard",
    instructions: "ใช้ออบเจ็กต์ const `Status` (ให้มาแล้ว) เขียน `isStatus(x: unknown): x is Status` ที่คืน true เฉพาะสตริงสถานะทั้งสามค่า และ `parseStatus(x: unknown): Status` ที่คืนค่านั้นเมื่อถูกต้อง หรือ throw `Error('Invalid status: ' + String(x))` ในกรณีอื่น",
    hint: "`Object.values(Status)` ให้รายการสตริงที่อนุญาต ใช้ `.includes(x)` สำหรับ guard และ throw เมื่อ guard เป็น false",
  },
  "ts-24-abstract-classes-quiz": {
    title: "ทดสอบ: Abstract Classes",
    instructions: "จะเกิดอะไรขึ้นถ้าซับคลาสที่ไม่ใช่ abstract ของ abstract class ไม่ implement เมธอด abstract",
    explanation: "สมาชิก abstract คือข้อผูกมัด คอมไพเลอร์บังคับกับทุกซับคลาสที่ไม่ใช่ abstract",
    options: ["สืบทอด implementation ว่างมา", "TypeScript รายงาน compile error ที่ซับคลาส", "throw เฉพาะตอนเรียกเมธอดนั้น", "abstract class กลายเป็น concrete"],
  },
  "ts-24-abstract-classes-lab": {
    title: "Template method กับ Shape",
    instructions: "เขียน `abstract class Shape` ที่มีเมธอด abstract `area(): number` และเมธอดปกติ `describe(): string` ที่คืน `` `${this.constructor.name} with area ${this.area().toFixed(2)}` `` จากนั้นเขียน `class Circle extends Shape` (constructor รับ `radius`) และ `class Rect extends Shape` (constructor รับ `width` และ `height`)",
    hint: "ประกาศ `abstract area(): number;` ใน `Shape` ในแต่ละซับคลาสให้เรียก `super()` ใน constructor และ implement `area()`",
  },
  "ts-25-interface-vs-abstract-class-quiz": {
    title: "ทดสอบ: Interface เทียบกับ Abstract Class",
    instructions: "คุณต้องการ `if (value instanceof Contract)` ตอน runtime `Contract` ใช้อะไรได้",
    explanation: "interface ถูกลบทิ้งตอนคอมไพล์ จึงไม่มีอะไรให้เทียบ ส่วน class (abstract หรือไม่ก็ตาม) เป็นค่าตอน runtime",
    options: ["`interface` เพราะ interface เป็นออบเจ็กต์จริง", "abstract class เพราะมีอยู่ตอน runtime", "ใช้ได้ทั้งสองแบบ", "ไม่ได้ทั้งคู่ `instanceof` ใช้ได้เฉพาะกับของที่มีมาในภาษา"],
  },
  "ts-25-interface-vs-abstract-class-predict": {
    title: "ทาย: Interface เทียบกับ Abstract Class",
    instructions: PREDICT,
    explanation: "Base เป็นคลาสจริง instanceof จึงใช้ได้ ส่วน interface ไม่เหลือร่องรอยหลังคอมไพล์ ตอน runtime จึงไม่มีสิ่งใดชื่อ Greeter",
  },
  "ts-26-access-modifiers-quiz": {
    title: "ทดสอบ: Access Modifiers",
    instructions: "ข้อใดเกี่ยวกับ `private` และ `#` ถูกต้อง",
    explanation: "หลังคอมไพล์ พร็อพเพอร์ตี `private` ของ TypeScript เป็นพร็อพเพอร์ตีธรรมดา ส่วนฟิลด์ `#` ของ JavaScript เข้าถึงจากนอกคลาสไม่ได้แม้ใช้การ cast",
    options: ["ทั้งสองบังคับตอน runtime", "เฉพาะ `#` ที่ TypeScript ตรวจ", "`private` เป็นการตรวจตอนคอมไพล์เท่านั้น ส่วน `#name` ถูกบังคับโดย runtime ของ JavaScript", "`private` ซ่อนฟิลด์จาก `JSON.stringify`"],
  },
  "ts-26-access-modifiers-predict": {
    title: "ทาย: Access Modifiers",
    instructions: PREDICT,
    explanation: "ฟิลด์ private ของ TypeScript เป็นพร็อพเพอร์ตีธรรมดา จึงอ่านได้และอยู่ในรายการของ Object.keys ส่วนฟิลด์ # ถูกซ่อนโดย runtime เอง และไม่ใช่พร็อพเพอร์ตีเลย",
  },
  "ts-26-access-modifiers-lab": {
    title: "ตัวนับที่ private จริง ๆ",
    instructions: "เขียน `class Counter` ที่เก็บค่านับใน **ฟิลด์ private `#count`** (เริ่มที่ 0) พร้อม: `increment(by = 1)` ที่บวกแล้วคืน `this` (เพื่อให้เรียกต่อกันได้) getter `value` และ `reset()` ค่านับต้องไม่ปรากฏเป็น own property ของอินสแตนซ์",
    hint: "ประกาศ `#count = 0;` ในตัวคลาส ใช้ `this.#count` ภายในเมธอด และคืน `this` จาก `increment`",
  },
  "ts-27-decorators-quiz": {
    title: "ทดสอบ: Decorators",
    instructions: "โค้ดของ method decorator ทำงานครั้งแรกเมื่อไร",
    explanation: "decorator ถูกใช้เมื่อประเมินการประกาศคลาส โดยปกติมันคืนฟังก์ชันมาแทนที่ และตัวที่มาแทนที่นั้นคือตัวที่ทำงานทุกครั้งที่เรียก",
    options: ["ทุกครั้งที่เรียกเมธอด", "ตอนนิยามคลาส เพื่อห่อหรือแทนที่เมธอด หลังจากนั้นตัวห่อจะทำงานทุกครั้งที่เรียก", "ตอนสร้างอินสแตนซ์แรก", "ตอนคอมไพล์เท่านั้น"],
  },
  "ts-27-decorators-predict": {
    title: "ทาย: Decorators",
    instructions: PREDICT,
    explanation: "decorator แทนที่ `hi` ด้วยตัวห่อ เมื่อเรียกจะพิมพ์บรรทัด log ก่อน แล้วส่งต่อไปยังเมธอดเดิม ซึ่งค่าที่คืนจะถูกพิมพ์",
  },
  "ts-27-decorators-lab": {
    title: "ตัวห่อแบบ decorator: once",
    instructions: "decorator คือฟังก์ชันลำดับสูงในคราบอื่น เขียน `once<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R` ที่คืนตัวห่อซึ่งเรียก `fn` เฉพาะ **ครั้งแรก** และหลังจากนั้นคืน **ผลเดิม** โดยไม่เรียก `fn` อีก (แม้อาร์กิวเมนต์จะต่างไป)",
    hint: "เก็บ `called` และ `result` ใน closure ครั้งแรกให้เก็บ `fn(...args)` ลงใน `result` แล้วคืน `result` เสมอ",
  },
  "ts-28-declaration-files-d-ts-quiz": {
    title: "ทดสอบ: Declaration Files (.d.ts)",
    instructions: "ข้อใดเกี่ยวกับไฟล์ `.d.ts` ถูกต้อง",
    explanation: "declaration file อธิบายชนิดของโค้ดที่อยู่ที่อื่น มันถูกลบทิ้งและไม่เคยถูกรัน",
    options: ["คอมไพล์เป็น JavaScript และรันตอนเริ่มต้น", "มีแต่การประกาศชนิดและไม่สร้าง JavaScript", "ต้อง import ตอน runtime", "มีตัวฟังก์ชันได้"],
  },
  "ts-29-module-resolution-quiz": {
    title: "ทดสอบ: Module Resolution",
    instructions: "คุณเพิ่ม `\"paths\": { \"@/*\": [\"src/*\"] }` และ import แบบ `@/db` ผ่านการตรวจชนิด แต่แอปพังตอน runtime ด้วย \"cannot find module '@/db'\" เพราะอะไร",
    explanation: "TypeScript ไม่เขียน import specifier ใหม่ ต้องตั้งค่า bundler, runtime loader หรือตัวเขียนใหม่หลัง build เพื่อ resolve alias",
    options: ["`paths` ใช้กับไฟล์ `.d.ts` เท่านั้น", "`paths` มีผลแค่ตอนตรวจชนิด โค้ดที่ปล่อยออกมายังเขียน `@/db` อยู่ runtime หรือ bundler จึงต้องตั้ง alias เดียวกัน", "ต้องตั้ง `baseUrl` เป็น `/`", "TypeScript ไม่รองรับ alias"],
  },
  "ts-30-namespaces-modules-quiz": {
    title: "ทดสอบ: Namespaces และ Modules",
    instructions: "สำหรับโค้ดแอปพลิเคชันใหม่ โดยทั่วไปควรใช้อะไรจัดระเบียบและแชร์โค้ด",
    explanation: "ES modules เป็นมาตรฐานของภาษา รองรับโดยทุก runtime และ bundler และเป็นมิตรกับ tree shaking และเครื่องมือ",
    options: ["บล็อก `namespace` ในไฟล์ใหญ่ไฟล์เดียว", "ES modules ด้วย `import` และ `export`", "คำสั่ง triple-slash `/// <reference>`", "ตัวแปร global ที่ประกาศในไฟล์ `.d.ts`"],
  },
  "ts-31-strict-type-checking-quiz": {
    title: "ทดสอบ: Strict Type Checking",
    instructions: "เมื่อเปิด `noUncheckedIndexedAccess` ชนิดของ `items[0]` คืออะไรเมื่อ `items: string[]`",
    explanation: "ดัชนีอาจเกินช่วง ตัวตรวจจึงเพิ่ม `undefined` ให้ ต้องจัดการกรณีนั้นก่อนจะถือว่าค่าเป็นสตริง",
    options: ["`string`", "`string | undefined`", "`string | null`", "`never`"],
  },
  "ts-32-type-safe-apis-quiz": {
    title: "ทดสอบ: API ที่ปลอดภัยด้านชนิด",
    instructions: "อะไรให้ความปลอดภัยด้านชนิดดีที่สุดสำหรับ `const user = await response.json()`",
    explanation: "ชนิดตอนคอมไพล์ตรวจข้อมูลที่มาถึงตอน runtime ไม่ได้ ขั้นตอนการตรวจสอบเปลี่ยน `unknown` ให้เป็น `User` ที่เชื่อถือได้ หรือล้มด้วยข้อผิดพลาดที่ชัดเจน",
    options: ["`as User` เพื่อให้คอมไพเลอร์พอใจ", "ประกาศเป็น `any`", "ระบุเป็น `unknown` แล้วตรวจสอบด้วย schema หรือ guard ที่ derive ชนิด `User` ได้ด้วย", "ปิด `strict`"],
  },
  "ts-32-type-safe-apis-lab": {
    title: "parse JSON อย่างปลอดภัย",
    instructions: "เขียน `parseJson<T>(text: string, guard: (x: unknown) => x is T): T` ให้ parse `text` เป็น JSON และคืนค่านั้นเมื่อ `guard` ยอมรับ ถ้าข้อความไม่ใช่ JSON ที่ถูกต้องให้ throw `Error('Invalid JSON')` ถ้าถูกต้องแต่ `guard` ปฏิเสธให้ throw `Error('Unexpected shape')`",
    hint: "ครอบ `JSON.parse` ด้วย try/catch แล้ว throw ข้อความของคุณเอง หลัง parse ให้เรียก `guard(data)` และ throw ถ้าเป็น false",
  },
  "ts-33-advanced-type-manipulation-quiz": {
    title: "ทดสอบ: Advanced Type Manipulation",
    instructions: "branded type เช่น `type UserId = string & { readonly __brand: 'UserId' }` มีไว้เพื่ออะไร",
    explanation: "structural typing มองสตริงทุกตัวเหมือนกัน brand ปลอมทำให้ชนิดเข้ากันไม่ได้ตอนคอมไพล์โดยไม่มีต้นทุนตอน runtime เพราะพร็อพเพอร์ตีนั้นไม่เคยมีอยู่บนค่าจริง",
    options: ["ทำให้สตริงเร็วขึ้น", "กันไม่ให้ส่ง `string` ธรรมดาหรือ `OrderId` ในที่ที่ต้องการ `UserId` ทั้งที่ตอน runtime ทั้งคู่เป็นสตริง", "เพิ่มพร็อพเพอร์ตี `__brand` จริงให้ค่า", "เข้ารหัส id"],
  },
  "ts-34-typescript-design-patterns-quiz": {
    title: "ทดสอบ: Design Patterns ใน TypeScript",
    instructions: "ทำไมจึงคืน `Result<T, E>` แทนการ throw สำหรับความล้มเหลวที่คาดไว้ เช่น \"ไม่พบผู้ใช้\"",
    explanation: "error ที่ถูก throw มองไม่เห็นใน signature ของฟังก์ชัน Result ใส่กรณีล้มเหลวไว้ในชนิดที่คืน และการ narrow ด้วย `ok` ทำให้ละเลยมันไม่ได้",
    options: ["TypeScript ไม่มี exception", "ความล้มเหลวกลายเป็นส่วนหนึ่งของชนิดฟังก์ชัน ผู้เรียกจึงถูกคอมไพเลอร์บังคับให้จัดการ", "Result เร็วกว่า exception ในทุกกรณี", "`try/catch` จับ error จากฟังก์ชัน async ไม่ได้"],
  },
  "ts-34-typescript-design-patterns-lab": {
    title: "สร้างชนิด Result",
    instructions: "ใช้ชนิด `Result<T, E>` (ให้มาแล้ว) เขียน `ok(value)` ที่คืน `{ ok: true, value }`, `err(error)` ที่คืน `{ ok: false, error }`, `map(result, fn)` ที่ใช้ `fn` กับค่าของ result ที่สำเร็จ และคืน result ที่ล้มเหลวโดยไม่เปลี่ยนแปลงในกรณีอื่น และ `unwrapOr(result, fallback)` ที่คืนค่าหรือ fallback",
    hint: "ตรวจ `result.ok` เพื่อ narrow ถ้าสำเร็จเรียก `ok(fn(result.value))` ถ้าล้มเหลวคืน `result` ตัวเดิม `unwrapOr` คืน `result.value` หรือ fallback",
  },
};
