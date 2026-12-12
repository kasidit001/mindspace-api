import type { LabTh } from "../seeders/types";

// Thai lab text, keyed by lab id. Quoted step names match the (English) lesson step titles.
const th: Record<string, LabTh> = {
  "subquery-lab": {
    title: "ลองทำ: ซับคิวรี",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “The inner query runs first” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `products` ลองเทียบขั้น “The inner query runs first” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "correlated-lab": {
    title: "ลองทำ: ซับคิวรีแบบ correlated",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Rewrite it as a join” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers`, `orders` ลองเทียบขั้น “Rewrite it as a join” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "cte-lab": {
    title: "ลองทำ: CTE",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Use a step twice” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers`, `orders` ลองเทียบขั้น “Use a step twice” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "recursive-lab": {
    title: "ลองทำ: CTE แบบเรียกซ้ำ",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Start anywhere” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `employees` ลองเทียบขั้น “Start anywhere” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "views-lab": {
    title: "ลองทำ: วิว (View)",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “A filter every page repeats” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `products` ลองเทียบขั้น “A filter every page repeats” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "union-lab": {
    title: "ลองทำ: UNION และ UNION ALL",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Whole rows, matched by position” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers`, `suppliers` ลองเทียบขั้น “Whole rows, matched by position” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "intersect-except-lab": {
    title: "ลองทำ: INTERSECT และ EXCEPT",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Order matters for EXCEPT” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `wishlist`, `purchases` ลองเทียบขั้น “Order matters for EXCEPT” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "window-vs-group-lab": {
    title: "ลองทำ: Window เทียบกับ GROUP BY",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “One window per customer” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers`, `orders` ลองเทียบขั้น “One window per customer” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "partition-by-lab": {
    title: "ลองทำ: PARTITION BY",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Partition by something else” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers`, `orders` ลองเทียบขั้น “Partition by something else” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "ranking-lab": {
    title: "ลองทำ: ROW_NUMBER, RANK, DENSE_RANK",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Break the tie on purpose” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `players` ลองเทียบขั้น “Break the tie on purpose” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "top-n-lab": {
    title: "ลองทำ: Top N ต่อกลุ่ม",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Just the winner of each band” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `products` ลองเทียบขั้น “Just the winner of each band” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "running-totals-lab": {
    title: "ลองทำ: ยอดสะสมและค่าเฉลี่ยเคลื่อนที่",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Restart each quarter” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `revenue` ลองเทียบขั้น “Restart each quarter” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "lag-lead-lab": {
    title: "ลองทำ: LAG และ LEAD",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “The row before, not the month before” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `revenue` ลองเทียบขั้น “The row before, not the month before” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "changing-data-lab": {
    title: "ลองทำ: INSERT, UPDATE, DELETE",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “The cart is a table” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `cart_items`, `order_items` ลองเทียบขั้น “The cart is a table” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "foreign-keys-lab": {
    title: "ลองทำ: Foreign key และ cascade",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Orders are tied to a customer” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers`, `orders` ลองเทียบขั้น “Orders are tied to a customer” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "upsert-lab": {
    title: "ลองทำ: Upsert",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Add something that’s already there” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `cart_items` ลองเทียบขั้น “Add something that’s already there” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
};

export default th;
