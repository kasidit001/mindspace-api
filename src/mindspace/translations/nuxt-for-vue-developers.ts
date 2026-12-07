import type { LabTh } from "../seeders/types";

// Thai lab text, keyed by lab id. Code spans stay as written.
const th: Record<string, LabTh> = {
  "page-path-to-route": {
    title: "แปลงพาธไฟล์เป็นเส้นทาง",
    instructions: "เติม `pagePathToRoute` ให้ทำงานตามกฎ file-based routing ของ Nuxt เอง ดูตัวอย่างในโค้ด",
    hint: "ตัด `.vue` ออก แยกด้วย `/` แล้วจัดการกรณี `index` และ `[param]`",
  },
  "counter-composable": {
    title: "สร้าง Composable ตัวนับ",
    instructions: "เติม `useCounter` ให้คืนออบเจ็กต์ที่มี `value` ที่นับอยู่ พร้อมเมธอด `increment` และ `decrement`",
    hint: "`increment()` และ `decrement()` ใช้ `this.value++` และ `this.value--` ได้เลย",
  },
  "toggle-composable": {
    title: "สร้าง Composable สลับค่า",
    instructions: "เติม `useToggle` ให้ `toggle()` สลับ `value` ระหว่าง `true` กับ `false`",
    hint: "`toggle()` ควรทำ `this.value = !this.value`",
  },
  "dispatch-by-method": {
    title: "ส่งต่อตาม HTTP Method",
    instructions: "เติม `dispatch` ให้หา handler ที่ตรงกับ `method` แล้วเรียกใช้ หรือคืน `\"404\"` ถ้าไม่มีตัวที่ตรง",
    hint: "ใช้ `.find()` หา handler ที่มี `method` ตรงกัน",
  },
  "bookmark-handlers": {
    title: "เขียน Handler ของบุ๊กมาร์ก",
    instructions: "เติม `addBookmark` (ตรวจอินพุตก่อน แล้วต่อท้ายแบบไม่แก้ของเดิม) และ `removeBookmark` (กรองรายการที่ id ตรงกันออก) ซึ่งเป็นตรรกะเดียวกับเส้นทาง server/api/bookmarks* ในบทเรียน",
    hint: "addBookmark ควร throw ก่อนทำอย่างอื่นถ้าขาดฟิลด์ใดฟิลด์หนึ่ง และทั้งสองฟังก์ชันควรคืนอาร์เรย์ใหม่ ลองใช้ `.filter()` และ `[...bookmarks, newOne]`",
  },
  "can-submit": {
    title: "ตรวจก่อนส่งฟอร์ม",
    instructions: "เติม `canSubmit` ให้อนุญาตให้ส่งได้ก็ต่อเมื่อทั้ง `title` และ `url` มีเนื้อหาจริง (ไม่ใช่แค่ช่องว่าง)",
    hint: "ใช้ `.trim().length > 0` กับทั้ง `title` และ `url`",
  },
};

export default th;
