import type { LabTh } from "../seeders/types";

const PREDICT = "โปรแกรมนี้พิมพ์อะไร เขียนแต่ละบรรทัดที่พิมพ์ในบรรทัดของตัวเอง แล้วเทียบกับสิ่งที่ Node จริงพิมพ์ออกมา";

// Thai lab text, keyed by lab id. Code spans stay as written.
export const part1: Record<string, LabTh> = {
  "ts-01-type-inference-quiz": {
    title: "ทดสอบ: การอนุมานชนิด (Type Inference)",
    instructions: "TypeScript อนุมานชนิดของ `o.k` ใน `const o = { k: 'a' };` เป็นอะไร",
    explanation: "พร็อพเพอร์ตีของออบเจ็กต์แก้ไขได้ ลิเทอรัล `'a'` จึงถูกขยายเป็น `string` ใช้ `{ k: 'a' } as const` เพื่อคงชนิดลิเทอรัลไว้และทำให้พร็อพเพอร์ตีเป็น `readonly`",
  },
  "ts-02-type-annotations-quiz": {
    title: "ทดสอบ: การระบุชนิด (Type Annotations)",
    instructions: "คุณ parse JSON จากคำขอและยังไม่รู้โครงสร้างของมัน ควรกำหนดชนิดใดให้ผลลัพธ์จึงจะปลอดภัยที่สุด",
    explanation: "`unknown` รับค่าอะไรก็ได้ แต่ห้ามใช้จนกว่าจะตรวจสอบก่อน ข้อผิดพลาดจึงกลายเป็น compile error ส่วน `any` ให้ทำอะไรก็ได้และซ่อนบั๊กไว้",
    options: ["`any`", "`unknown` แล้วค่อย narrow หรือตรวจสอบก่อนใช้", "`object`", "`never`"],
  },
  "ts-03-primitive-non-primitive-types-quiz": {
    title: "ทดสอบ: ชนิด Primitive และ Non-Primitive",
    instructions: "`const user = { name: 'Ann' }; const copy = user; copy.name = 'Bo';` ค่า `user.name` คืออะไร",
    explanation: "ออบเจ็กต์ถูกกำหนดค่าแบบอ้างอิง และ `const` กันแค่การผูกตัวแปรใหม่เท่านั้น ถ้าต้องการออบเจ็กต์ที่แยกอิสระให้คัดลอกด้วย `{ ...user }`",
    options: ["`'Ann'` เพราะ `const` ทำให้แก้ไขไม่ได้", "`'Bo'` เพราะทั้งสองตัวแปรอ้างอิงออบเจ็กต์เดียวกัน", "`undefined`", "TypeScript error"],
  },
  "ts-03-primitive-non-primitive-types-predict": {
    title: "ทาย: ชนิด Primitive และ Non-Primitive",
    instructions: PREDICT,
    explanation: "สตริงเป็น primitive ดังนั้น s2 เป็นสำเนาที่แยกอิสระ ส่วนออบเจ็กต์เป็นการอ้างอิง การแก้ o2 จึงเปลี่ยน o1 ด้วย และ typeof รายงาน bigint, symbol, undefined และ object",
  },
  "ts-04-interfaces-type-aliases-quiz": {
    title: "ทดสอบ: Interface และ Type Alias",
    instructions: "ข้อใดถูกต้อง",
    explanation: "Declaration merging มีเฉพาะใน interface ส่วน type alias ประกาศซ้ำไม่ได้ แต่แสดง union และรูปแบบอื่นที่ interface ทำไม่ได้",
    options: ["`type` alias ประกาศสองครั้งได้และจะรวมกัน", "`interface` สองตัวที่ชื่อเดียวกันจะรวมเป็นหนึ่งเดียว", "`interface` อธิบาย union type ได้", "`interface` กับ `type` เหมือนกันทุกประการ"],
  },
  "ts-05-union-intersection-types-quiz": {
    title: "ทดสอบ: Union และ Intersection Type",
    instructions: "`(string | number) & string` คือชนิดอะไร",
    explanation: "Intersection กระจายเข้าไปเป็น `(string & string) | (number & string)` ส่วนแรกคือ `string` ส่วนที่สองคือ `never` (ซึ่งหายไป) ผลลัพธ์จึงเป็น `string`",
    options: ["`string | number`", "`string`", "`number`", "`never`"],
  },
  "ts-06-type-narrowing-quiz": {
    title: "ทดสอบ: Type Narrowing",
    instructions: "ทำไม `if (typeof value === 'object') value.length` ยัง error เมื่อ `value` เป็น `string[] | null`",
    explanation: "ชนิดในบล็อกนั้นยังเป็น `string[] | null` ให้ตรวจ `value !== null` (หรือใช้ `Array.isArray(value)`) เพื่อตัด `null` ออก",
    options: ["`typeof` ใช้กับอาร์เรย์ไม่ได้", "`typeof null` คือ `'object'` บล็อกนั้นจึงยังรวม `null` อยู่", "อาร์เรย์ไม่มีพร็อพเพอร์ตี `length`", "Narrowing ไม่เคยใช้ได้กับ union"],
  },
  "ts-06-type-narrowing-predict": {
    title: "ทาย: Type Narrowing",
    instructions: PREDICT,
    explanation: "Narrowing ทำงานเป็น JavaScript ธรรมดา ข้อสังเกตคือ typeof null และ typeof [] ต่างก็เป็น 'object' จึงต้องมี Array.isArray และการตรวจ null อย่างชัดเจน",
  },
  "ts-07-type-guards-quiz": {
    title: "ทดสอบ: Type Guard",
    instructions: "guard `function isUser(x: unknown): x is User { return true; }` ถูกใช้กับข้อมูลจาก API ผลที่ตามมาคืออะไร",
    explanation: "type predicate คือคำยืนยันของผู้เขียน คอมไพเลอร์ตรวจไม่ได้ว่าเนื้อหาตรงกับที่อ้างไว้ guard ที่ผิดจึงทำลายความปลอดภัยของชนิดแบบเงียบ ๆ",
    options: ["compile error เพราะคืน true เสมอ", "TypeScript มองทุกค่าเป็น `User` ข้อมูลที่ผิดจึงไหลผ่านไปโดยไม่มีคำเตือน", "เกิด runtime error โดยอัตโนมัติ", "ค่ากลายเป็น `never`"],
  },
  "ts-07-type-guards-lab": {
    title: "เขียน Type Guard",
    instructions: "เขียน `isUser(x: unknown): x is User` สำหรับ `interface User { id: number; name: string }` ให้คืน `true` เฉพาะออบเจ็กต์ที่ไม่ใช่ null ซึ่ง `id` เป็นตัวเลขและ `name` เป็นสตริง และห้าม throw ไม่ว่าจะได้รับอะไรมา",
    hint: "ตรวจ `typeof x === 'object' && x !== null` ก่อน แล้วอ่าน `id` และ `name` ผ่านการ cast เป็น `{ id?: unknown; name?: unknown }` และทดสอบ `typeof` ของทั้งสอง",
  },
  "ts-08-type-assertions-quiz": {
    title: "ทดสอบ: Type Assertion",
    instructions: "`const user = JSON.parse(body) as User;` `as User` ทำอะไรตอน runtime",
    explanation: "Type assertion ถูกลบทิ้งตอนคอมไพล์ ให้ตรวจข้อมูลที่ไว้ใจไม่ได้ด้วยการตรวจตอน runtime หรือใช้ schema แทน",
    options: ["ตรวจว่า `body` ตรงกับ `User`", "แปลงฟิลด์ที่ขาดเป็นค่าเริ่มต้น", "ไม่ทำอะไรเลย: เปลี่ยนแค่ชนิดตอนคอมไพล์", "throw ถ้าขาดพร็อพเพอร์ตีใดพร็อพเพอร์ตีหนึ่ง"],
  },
  "ts-08-type-assertions-predict": {
    title: "ทาย: Type Assertion",
    instructions: PREDICT,
    explanation: "assertion อ้างว่า n เป็นตัวเลข แต่ตอน runtime ยังเป็นสตริง '5' การบวก 1 จึงเป็นการต่อสตริง คอมไพเลอร์ถูกบอกสิ่งที่ข้อมูลไม่ได้รับประกัน",
  },
  "ts-09-generics-quiz": {
    title: "ทดสอบ: Generics",
    instructions: "ทำไม `function wrap<T>(x: T): T[]` ดีกว่า `function wrap(x: any): any[]`",
    explanation: "type parameter เชื่อมอินพุตกับเอาต์พุต ผู้เรียกจึงได้ข้อมูลชนิดครบ ส่วน `any` ตัดการเชื่อมนั้น",
    options: ["ทำงานเร็วกว่า", "ชนิดผลลัพธ์ตามอินพุต: `wrap('a')` เป็น `string[]` ไม่ใช่ `any[]`", "กันไม่ให้เรียกฟังก์ชันด้วยตัวเลข", "อาร์เรย์ต้องใช้ generics"],
  },
  "ts-09-generics-lab": {
    title: "เขียน groupBy แบบ generic",
    instructions: "เขียน `groupBy<T, K extends PropertyKey>(items: T[], key: (item: T) => K): Record<K, T[]>` ให้คืนออบเจ็กต์ที่แมปแต่ละคีย์ (ผลของ `key(item)`) ไปยังอาร์เรย์ของรายการที่มีคีย์นั้น เรียงตามลำดับเดิม และคีย์เรียงตามลำดับที่ปรากฏครั้งแรก",
    hint: "เริ่มจากออบเจ็กต์ว่าง วนแต่ละรายการแล้วคำนวณ `k = key(item)` สร้างอาร์เรย์ถ้ายังไม่มี (`out[k] ??= []`) แล้ว push รายการนั้น",
  },
  "ts-10-generic-constraints-quiz": {
    title: "ทดสอบ: Generic Constraints",
    instructions: "`K extends keyof T` รับประกันอะไรใน `getProp<T, K extends keyof T>(obj: T, key: K): T[K]`",
    explanation: "`keyof T` คือ union ของชื่อพร็อพเพอร์ตีของ T การจำกัด K ไว้แบบนี้ทำให้พิมพ์ผิดแล้ว error และ `T[K]` ให้ชนิดผลลัพธ์ที่แม่นยำ",
    options: ["`key` เป็นสตริงอะไรก็ได้", "`key` ต้องเป็นชื่อพร็อพเพอร์ตีที่มีอยู่จริงของ `obj` และชนิดที่คืนคือชนิดที่แน่นอนของพร็อพเพอร์ตีนั้น", "`T` ต้องเป็นอาร์เรย์", "เรียกฟังก์ชันได้เฉพาะกับลิเทอรัล"],
  },
  "ts-10-generic-constraints-lab": {
    title: "pluck และ sortBy แบบมีชนิด",
    instructions: "เขียนตัวช่วย generic สองตัว:\n\n- `pluck<T, K extends keyof T>(items: T[], key: K): T[K][]` คืนค่าของ `key` จากแต่ละรายการ\n- `sortBy<T, K extends keyof T>(items: T[], key: K): T[]` คืนอาร์เรย์ **ใหม่** ที่เรียงจากน้อยไปมากตาม `items[i][key]` (เทียบด้วย `<` และ `>`) และต้องไม่แก้อินพุต",
    hint: "`pluck` คือ `map` ที่คืน `item[key]` ส่วน `sortBy` ให้คัดลอกอาร์เรย์ก่อน (`[...items]`) แล้ว `sort` ด้วยตัวเปรียบเทียบที่คืน -1, 1 หรือ 0",
  },
  "ts-11-conditional-types-quiz": {
    title: "ทดสอบ: Conditional Types",
    instructions: "กำหนด `type ToArray<T> = T extends unknown ? T[] : never;` แล้ว `ToArray<string | number>` คืออะไร",
    explanation: "`T` เป็น naked type parameter conditional จึงกระจายไปตามสมาชิกแต่ละตัวของ union: `string[]` สำหรับ string และ `number[]` สำหรับ number แล้วรวมผลลัพธ์เป็น union",
    options: ["`(string | number)[]`", "`string[] | number[]`", "`never`", "`unknown[]`"],
  },
  "ts-12-mapped-types-quiz": {
    title: "ทดสอบ: Mapped Types",
    instructions: "ตัวปรับ `-?` ทำอะไรใน `{ [K in keyof T]-?: T[K] }`",
    explanation: "`-?` ลบความเป็น optional (และ `undefined` ที่ตามมา) ออก ซึ่งเป็นวิธีที่ `Required<T>` ถูกนิยาม",
    options: ["ทำให้ทุกพร็อพเพอร์ตีเป็น optional", "ลบตัวปรับ optional ออก ทำให้ทุกพร็อพเพอร์ตีเป็นบังคับ", "ลบคีย์ออกจากชนิด", "ทำให้ทุกพร็อพเพอร์ตีเป็น read-only"],
  },
  "ts-13-utility-types-quiz": {
    title: "ทดสอบ: Utility Types",
    instructions: "คุณต้องการชนิดของ payload สำหรับอัปเดต: ทุกฟิลด์ของ `User` ยกเว้น `id` และแต่ละฟิลด์เป็น optional ข้อใดถูก",
    explanation: "ตัด `id` ออกก่อนด้วย `Omit` แล้วทำให้พร็อพเพอร์ตีที่เหลือเป็น optional ด้วย `Partial` (`Omit<Partial<User>, 'id'>` ให้ผลเหมือนกันในกรณีนี้ แต่ลำดับที่ชัดเจนสื่อเจตนาได้ดีกว่า)",
    options: ["`Omit<Partial<User>, 'id'>` เท่านั้น เพราะลำดับสำคัญ", "`Partial<Omit<User, 'id'>>`", "`Pick<User, 'id'>`", "`Required<User>`"],
  },
  "ts-14-keyof-typeof-in-quiz": {
    title: "ทดสอบ: keyof, typeof และ in",
    instructions: "กำหนด `const ROLES = { admin: 1, user: 2 } as const;` จะได้ union `'admin' | 'user'` ได้อย่างไร",
    explanation: "`typeof ROLES` เปลี่ยนค่าให้เป็นชนิดก่อน แล้ว `keyof` ดึงชื่อพร็อพเพอร์ตีของชนิดนั้นออกมา",
    options: ["`typeof keyof ROLES`", "`keyof typeof ROLES`", "`ROLES[keyof]`", "`in ROLES`"],
  },
  "ts-14-keyof-typeof-in-lab": {
    title: "เขียน pick แบบมีชนิด",
    instructions: "เขียน `pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K>` ให้คืนออบเจ็กต์ **ใหม่** ที่มีเฉพาะคีย์ที่ระบุซึ่งมีอยู่บน `obj` (ของตัวเองหรือสืบทอดมา ใช้ตัวดำเนินการ `in`) คีย์ที่ไม่มีให้ข้าม และต้องไม่แก้ออบเจ็กต์อินพุต",
    hint: "สร้างออบเจ็กต์ว่าง วนผ่าน `keys` แล้วคัดลอก `obj[key]` เมื่อ `key in obj`",
  },
  "ts-15-the-infer-keyword-quiz": {
    title: "ทดสอบ: คีย์เวิร์ด infer",
    instructions: "กำหนด `type Elem<T> = T extends (infer U)[] ? U : never;` แล้ว `Elem<number[][]>` คืออะไร",
    explanation: "การจับคู่ `number[][]` กับ `U[]` ได้หนึ่งชั้น `U` จึงเป็น `number[]` เรียก `Elem` อีกครั้งจึงจะได้ `number`",
    options: ["`number`", "`number[]`", "`never`", "`number[][]`"],
  },
  "ts-16-template-literal-types-quiz": {
    title: "ทดสอบ: Template Literal Types",
    instructions: "ชนิด `on${Capitalize<'click' | 'focus'>}` (template literal type) คืออะไร",
    explanation: "`Capitalize` ทำตัวอักษรแรกของสมาชิก union แต่ละตัวเป็นพิมพ์ใหญ่ และ template literal กระจายไปตาม union ได้ชนิดสตริงหนึ่งชนิดต่อสมาชิก",
    options: ["`'onclick' | 'onfocus'`", "`'onClick' | 'onFocus'`", "`string`", "`'on' | 'Click' | 'Focus'`"],
  },
  "ts-17-recursive-types-quiz": {
    title: "ทดสอบ: Recursive Types",
    instructions: "สาเหตุที่พบบ่อยที่สุดที่ recursive conditional type รายงาน \"Type instantiation is excessively deep\" คืออะไร",
    explanation: "การเรียกซ้ำแต่ละขั้นทำให้คอมไพเลอร์ต้อง instantiate หนึ่งครั้ง และความลึกมีเพดาน การขาด base case หรืออินพุตที่ใหญ่มากจึงชนเพดานนั้น",
    options: ["ชนิดนั้นใช้ `infer`", "การเรียกซ้ำไม่มี base case หรือลึกเกินขีดจำกัดของคอมไพเลอร์", "ใน interface ใช้ recursive type ไม่ได้", "ชนิดถูกประกาศด้วย `type` แทน `interface`"],
  },
  "ts-17-recursive-types-lab": {
    title: "เขียน deepFreeze",
    instructions: "เขียน `deepFreeze<T>(value: T): DeepReadonly<T>` (ชนิด `DeepReadonly` ให้มาแล้ว) ให้ freeze `value` และออบเจ็กต์กับอาร์เรย์ที่ซ้อนอยู่ทุกชั้นด้วย `Object.freeze` และคืนการอ้างอิงเดิม ค่า primitive คืนตามเดิม และต้องไม่วนไม่รู้จบเมื่อเจอการอ้างอิงแบบวงกลม",
    hint: "freeze ออบเจ็กต์ก่อน แล้ววนผ่าน `Object.values(...)` และเรียกซ้ำ การข้ามออบเจ็กต์ที่ถูก freeze แล้วทั้งลดงานซ้ำและหยุดการเรียกซ้ำไม่รู้จบเมื่อมีวงกลม",
  },
  "ts-18-discriminated-unions-quiz": {
    title: "ทดสอบ: Discriminated Unions",
    instructions: "`default: return assertNever(s)` ใน switch เหนือ discriminated union มีไว้ทำอะไร",
    explanation: "เมื่อจัดการครบทุก case แล้ว `s` มีชนิด `never` ใน `default` ถ้าลืมสมาชิกตัวใด ชนิดจริงที่เหลืออยู่จะ assign ให้ `never` ไม่ได้ จึงเกิด compile error",
    options: ["จัดการค่า runtime ที่ไม่รู้จักโดยคืนศูนย์", "ทำให้คอมไพเลอร์ error ถ้าเพิ่มสมาชิกใหม่ใน union แต่ไม่มี case รองรับ", "ทำให้ switch เร็วขึ้น", "ภาษากำหนดให้ต้องมี"],
  },
  "ts-18-discriminated-unions-lab": {
    title: "area() แบบครบทุกกรณี",
    instructions: "เขียน `area(shape: Shape): number` (union `Shape` และ `assertNever` ให้มาแล้ว) Circle: `Math.PI * r ** 2` ปัดเป็นทศนิยม 2 ตำแหน่ง (`Math.round(x * 100) / 100`) Rect: `w * h` Square: `side ** 2` ใช้ `switch` ที่ครบทุกกรณีโดย `default` เรียก `assertNever` เพื่อให้ kind ที่ไม่รู้จักตอน runtime ทำให้ throw",
    hint: "`switch (shape.kind)` โดยมีหนึ่ง case ต่อสมาชิก ในสาขา `default` เรียก `return assertNever(shape)`",
  },
  "ts-19-function-overloading-quiz": {
    title: "ทดสอบ: Function Overloading",
    instructions: "ฟังก์ชันมี overload `(x: string): number` และ `(x: number): string` พร้อม implementation `(x: string | number)` ผู้เรียกเรียกด้วย `string | number` ได้หรือไม่",
    explanation: "signature ของ implementation ไม่เป็นส่วนของชนิดสาธารณะ ถ้าผู้เรียกต้องการก็เพิ่ม overload ที่สามที่รับ union",
    options: ["ได้ เพราะ implementation รับ", "ไม่ได้ เห็นเฉพาะ signature ของ overload และไม่มีตัวใดรับ union", "ได้ แต่ผลลัพธ์เป็น `any`", "เฉพาะในไฟล์เดียวกัน"],
  },
};
