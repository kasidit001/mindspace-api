import type { LabTh } from "../seeders/types";

// Thai lab text, keyed by lab id. Quoted step names match the (English) lesson step titles.
const th: Record<string, LabTh> = {
  "index-basics-lab": {
    title: "ลองทำ: ดัชนีทำงานอย่างไร",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Why it stays fast” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers`, `customers_email_idx` ลองเทียบขั้น “Why it stays fast” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "btrees-lab": {
    title: "ลองทำ: B-tree",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Sorted for free” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `orders` ลองเทียบขั้น “Sorted for free” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "composite-index-lab": {
    title: "ลองทำ: ดัชนีหลายคอลัมน์",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “The second column alone can’t use it” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `products` ลองเทียบขั้น “The second column alone can’t use it” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "index-cost-lab": {
    title: "ลองทำ: ต้นทุนของดัชนี",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Few rows match: use it” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `products_name_idx`, `products`, `products_price_idx` ลองเทียบขั้น “Few rows match: use it” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "query-plan-lab": {
    title: "ลองทำ: การอ่านแผนการทำงานของคิวรี",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “A slow page” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers`, `orders` ลองเทียบขั้น “A slow page” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "n-plus-one-lab": {
    title: "ลองทำ: คิวรีแบบ N+1",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “One query with a JOIN” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers`, `orders` ลองเทียบขั้น “One query with a JOIN” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "pagination-lab": {
    title: "ลองทำ: การแบ่งหน้าที่ใช้ได้จริง",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Keyset: carry on after the last row” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `products` ลองเทียบขั้น “Keyset: carry on after the last row” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "two-users-lab": {
    title: "ลองทำ: ผู้ใช้สองคนพร้อมกัน",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Two shoppers, one lamp left” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `products`, `orders` ลองเทียบขั้น “Two shoppers, one lamp left” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "normalization-lab": {
    title: "ลองทำ: Normalization",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “One table for everything” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `orders_wide`, `customers`, `orders` ลองเทียบขั้น “One table for everything” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "many-to-many-lab": {
    title: "ลองทำ: หนึ่งต่อหลายและหลายต่อหลาย",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “One-to-many: a key on the many side” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `students`, `enrolments`, `courses` ลองเทียบขั้น “One-to-many: a key on the many side” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "choosing-keys-lab": {
    title: "ลองทำ: การเลือกคีย์",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Customers keyed by email” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers`, `orders` ลองเทียบขั้น “Customers keyed by email” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "data-types-lab": {
    title: "ลองทำ: ชนิดข้อมูล",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Money in floating point” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `orders`, `cart` ลองเทียบขั้น “Money in floating point” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "denormalize-lab": {
    title: "ลองทำ: เมื่อไรควร denormalize",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “A report built from joins” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers`, `orders`, `products`, `sales_report` ลองเทียบขั้น “A report built from joins” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
};

export default th;
