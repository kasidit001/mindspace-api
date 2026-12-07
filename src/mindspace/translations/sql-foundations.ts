import type { LabTh } from "../seeders/types";

// Thai lab text, keyed by lab id. Quoted step names match the (English) lesson step titles.
const th: Record<string, LabTh> = {
  "app-db-lab": {
    title: "ลองทำ: แอปคุยกับฐานข้อมูลอย่างไร",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Refresh asks again” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `products` ลองเทียบขั้น “Refresh asks again” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "tables-lab": {
    title: "ลองทำ: ตาราง แถว และคอลัมน์",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “A query copies rows out” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `products` ลองเทียบขั้น “A query copies rows out” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "select-lab": {
    title: "ลองทำ: SELECT",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Cast before you divide” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `cart_items` ลองเทียบขั้น “Cast before you divide” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "where-lab": {
    title: "ลองทำ: การกรองด้วย WHERE",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “LIKE: matching text” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `products` ลองเทียบขั้น “LIKE: matching text” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "order-limit-lab": {
    title: "ลองทำ: ORDER BY และ LIMIT",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “OFFSET skips ahead” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `products` ลองเทียบขั้น “OFFSET skips ahead” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "distinct-lab": {
    title: "ลองทำ: DISTINCT",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “One chip per category, in order” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `products` ลองเทียบขั้น “One chip per category, in order” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "null-lab": {
    title: "ลองทำ: NULL",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “COALESCE fills the gaps” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers` ลองเทียบขั้น “COALESCE fills the gaps” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "case-lab": {
    title: "ลองทำ: CASE",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “No match and no ELSE” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `products` ลองเทียบขั้น “No match and no ELSE” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "keys-lab": {
    title: "ลองทำ: คีย์และความสัมพันธ์",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Follow the key to the name” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers`, `orders` ลองเทียบขั้น “Follow the key to the name” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "inner-join-lab": {
    title: "ลองทำ: INNER JOIN",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Join on the key” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers`, `orders` ลองเทียบขั้น “Join on the key” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "left-join-lab": {
    title: "ลองทำ: LEFT JOIN",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “LEFT JOIN keeps every left row” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers`, `orders` ลองเทียบขั้น “LEFT JOIN keeps every left row” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "right-full-join-lab": {
    title: "ลองทำ: RIGHT และ FULL OUTER JOIN",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Only the leftovers” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers`, `orders` ลองเทียบขั้น “Only the leftovers” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "cross-join-lab": {
    title: "ลองทำ: CROSS JOIN",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “CROSS JOIN pairs everything” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `sizes`, `colours` ลองเทียบขั้น “CROSS JOIN pairs everything” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "self-join-lab": {
    title: "ลองทำ: Self join",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Noah’s team” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `employees` ลองเทียบขั้น “Noah’s team” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "left-join-where-lab": {
    title: "ลองทำ: WHERE ที่ทำให้ LEFT JOIN ไร้ผล",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Which filter goes where” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers`, `orders` ลองเทียบขั้น “Which filter goes where” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "exists-lab": {
    title: "ลองทำ: EXISTS และ NOT EXISTS",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Keep NULLs out of the list” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers`, `orders` ลองเทียบขั้น “Keep NULLs out of the list” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "aggregates-lab": {
    title: "ลองทำ: COUNT, SUM, AVG, MIN, MAX",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “COALESCE fills the gap” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `orders` ลองเทียบขั้น “COALESCE fills the gap” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "dates-lab": {
    title: "ลองทำ: การทำงานกับวันที่",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Count days where the shop is” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `orders` ลองเทียบขั้น “Count days where the shop is” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "group-by-lab": {
    title: "ลองทำ: GROUP BY",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Two columns, smaller buckets” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers`, `orders` ลองเทียบขั้น “Two columns, smaller buckets” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "row-explosion-lab": {
    title: "ลองทำ: แถวระเบิด (Row explosion)",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Total each side first” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `orders`, `customers`, `payments` ลองเทียบขั้น “Total each side first” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "where-having-lab": {
    title: "ลองทำ: WHERE เทียบกับ HAVING",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Both, each in its place” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers`, `orders` ลองเทียบขั้น “Both, each in its place” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "count-null-lab": {
    title: "ลองทำ: COUNT(*) เทียบกับ COUNT(column)",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “A hand-made average” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `reviews` ลองเทียบขั้น “A hand-made average” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "pivot-lab": {
    title: "ลองทำ: การ Pivot",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Fill the holes, add a total” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `sales` ลองเทียบขั้น “Fill the holes, add a total” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
  "query-order-lab": {
    title: "ลองทำ: ลำดับที่คิวรีทำงาน",
    instructions: "เขียนคิวรีที่คืนตารางผลลัพธ์ทางขวาให้ตรงทุกประการ โดยต่อยอดจากขั้น “Written top to bottom, run in another order” ด้านบน แต่ให้เขียนเอง แล้วกด รันโค้ด หรือ ส่งคำตอบ เพื่อเทียบ",
    hint: "คิวรีนี้อ่านจาก `customers`, `orders` ลองเทียบขั้น “Written top to bottom, run in another order” ด้านบนกับคอลัมน์ที่คาดหวัง",
  },
};

export default th;
