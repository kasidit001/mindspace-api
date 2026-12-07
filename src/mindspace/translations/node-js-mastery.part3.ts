import type { LabTh } from "../seeders/types";

const PREDICT = "โปรแกรมนี้พิมพ์อะไร เขียนแต่ละบรรทัดที่พิมพ์ในบรรทัดของตัวเอง แล้วเทียบกับสิ่งที่ Node จริงพิมพ์ออกมา";

export const part3: Record<string, LabTh> = {
  "node-30-input-validation-lab": {
    title: "ตรวจสอบ body ของการสมัครสมาชิก",
    instructions: "เขียน `validateSignup(input)` ที่คืน `{ ok: true, value }` หรือ `{ ok: false, errors }` โดย `errors` แมปชื่อฟิลด์ไปยังข้อความสตริง\n\n- `email`: ต้องเป็นสตริงที่ตรงกับ `^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$` หลังตัดช่องว่างหัวท้าย ค่าที่เก็บเป็นแบบตัดช่องว่างและเป็นตัวพิมพ์เล็ก\n- `password`: ต้องเป็นสตริงยาวอย่างน้อย 8 ตัวอักษร\n- `age` (ไม่บังคับ): ถ้ามีต้องเป็นจำนวนเต็มตั้งแต่ 13 ถึง 120 สตริงตัวเลขอย่าง `\"30\"` ยอมรับและแปลงเป็นตัวเลข\n- ฟิลด์อื่นใดถูกทิ้งจาก `value` รวบรวม error **ทั้งหมด** ไม่ใช่แค่ตัวแรก",
    hint: "สร้างออบเจ็กต์ `value` และ `errors` ทีละฟิลด์ สำหรับ age ให้แปลงสตริงตัวเลขด้วย `Number(...)` ก่อนตรวจ `Number.isInteger` และช่วงค่า คืน `ok: false` เมื่อ `errors` มีคีย์ใด ๆ",
  },
  "node-31-caching-with-redis-quiz": {
    title: "ทดสอบ: Caching ด้วย Redis",
    instructions: "ในแพตเทิร์น cache-aside เกิดอะไรขึ้นเมื่อ cache miss",
    explanation: "ใน cache-aside แอปเป็นเจ้าของตรรกะ: ตรวจแคช ถ้าไม่พบก็ไปที่แหล่งข้อมูลจริง แล้วเติมแคชไว้สำหรับครั้งถัดไป",
    options: ["คำขอล้มเหลวด้วย 404", "แอปอ่านจากฐานข้อมูล เก็บผลในแคชพร้อม TTL แล้วจึงคืนค่า", "แคชดึงข้อมูลเองและแอปไม่เคยคุยกับฐานข้อมูล", "แอปล้างแคชทั้งหมด"],
  },
  "node-31-caching-with-redis-lab": {
    title: "สร้าง LRU cache",
    instructions: "เขียนคลาส `LRUCache` ที่มี `constructor(capacity)`, `get(key)` และ `set(key, value)` เมื่อเก็บคีย์เกิน `capacity` ให้ลบตัวที่ **ใช้นานที่สุดแล้ว** ทั้ง `get` (กับคีย์ที่มีอยู่) และ `set` นับเป็นการใช้ `get` คืน `undefined` เมื่อไม่มีคีย์ คำใบ้: `Map` จำลำดับการแทรก",
    hint: "ทุกครั้งที่ `get` และ `set` ให้ลบคีย์แล้วแทรกใหม่เพื่อให้ไปอยู่ท้าย Map เมื่อขนาดเกินความจุ ให้ลบคีย์แรกจาก `map.keys()`",
  },
  "node-32-connection-pooling-quiz": {
    title: "ทดสอบ: Connection Pooling",
    instructions: "คำขอเริ่มค้างหลังผ่านไปหลายชั่วโมง ขณะที่ฐานข้อมูลมีความจุว่างเหลือเฟือ สาเหตุที่น่าจะเป็นในแอปคืออะไร",
    explanation: "client ที่รั่วไม่เคยถูกคืน การเชื่อมต่อทั้งหมดของ pool จึงอยู่ในสถานะ \"ใช้งานอยู่\" คำขอใหม่รอแล้วหมดเวลา ควร release ใน `finally` เสมอ",
    options: ["ฐานข้อมูลดิสก์เต็ม", "เส้นทาง error ลืม `client.release()` pool จึงค่อย ๆ หมดการเชื่อมต่อ", "ขนาด pool เล็กเกินไปสำหรับ TLS", "event loop ของ Node หยุด"],
  },
  "node-32-connection-pooling-lab": {
    title: "เขียน connection pool",
    instructions: "เขียน `createPool({ max, create })` โดย `create()` สร้าง resource ใหม่ (เป็นฟังก์ชันธรรมดาได้) คืนออบเจ็กต์ที่มี:\n\n- `acquire()` (async): ใช้ resource ที่ว่างซ้ำถ้ามี ไม่เช่นนั้นสร้างใหม่ตราบที่ยังมีน้อยกว่า `max` ไม่เช่นนั้นรอจนผู้เรียกอื่น release\n- `release(resource)`: ส่ง resource ให้ผู้เรียกที่รอนานที่สุด หรือคืนเข้ารายการว่าง\n- `stats()` คืน `{ total, idle, waiting }`",
    hint: "เก็บอาร์เรย์ `idle` อาร์เรย์ `waiters` ของฟังก์ชัน `resolve` ของ promise และตัวนับ `total` ใน `acquire` ตรวจ idle ก่อน แล้ว `total < max` มิฉะนั้นคืน promise ที่ `resolve` ของมันถูก push เข้า `waiters`",
  },
  "node-33-database-transactions-quiz": {
    title: "ทดสอบ: Database Transactions",
    instructions: "ในการโอนเงิน การตัดบัญชีสำเร็จแต่การเข้าบัญชีโยน error โค้ดควรทำอย่างไร",
    explanation: "atomicity หมายความว่าสองการอัปเดตสำเร็จด้วยกันหรือไม่สำเร็จเลย การ rollback คืนสถานะก่อน BEGIN",
    options: ["commit ไปก่อนแล้วแก้ด้วยมือทีหลัง", "rollback transaction เพื่อยกเลิกการตัดบัญชี แล้ว throw error ซ้ำ", "ลองเฉพาะการเข้าบัญชีซ้ำโดยไม่ rollback", "ไม่สนใจ error เพราะการตัดบัญชีถูกบันทึกแล้ว"],
  },
  "node-33-database-transactions-lab": {
    title: "เขียน withTransaction",
    instructions: "เขียน `async withTransaction(db, fn)` ให้ขอ transaction ด้วย `const tx = await db.begin()` รัน `await fn(tx)` แล้ว `await tx.commit()` และคืนสิ่งที่ `fn` คืน ถ้า `fn` หรือ commit โยน error ให้เรียก `await tx.rollback()` และ throw error เดิมซ้ำ ไม่ว่ากรณีใดให้เรียก `tx.release()` ตอนท้าย",
    hint: "ใช้ try / catch / finally: commit ตอนท้ายของ `try` rollback แล้ว throw ซ้ำใน `catch` และ release ใน `finally`",
  },
  "node-34-background-jobs-quiz": {
    title: "ทดสอบ: Background Jobs",
    instructions: "งานที่ตัดบัตรถูกลองใหม่หลัง worker ล้มกลางคัน อะไรปกป้องลูกค้าจากการตัดเงินซ้ำ",
    explanation: "การลองซ้ำสำคัญต่อความน่าเชื่อถือ งานจึงต้องทนต่อการรันมากกว่าหนึ่งครั้ง idempotency key ทำให้การรันครั้งที่สองไม่ทำอะไร",
    options: ["ไม่ลองงานจ่ายเงินซ้ำเลย", "ทำให้งานเป็น idempotent เช่นมี idempotency key ที่ทั้งผู้ให้บริการจ่ายเงินและฐานข้อมูลของคุณตรวจ", "ตั้งใจรันงานสองครั้ง", "เพิ่มระยะหน่วงการลองซ้ำ"],
  },
  "node-34-background-jobs-lab": {
    title: "ลองซ้ำพร้อม backoff",
    instructions: "เขียน `async retry(fn, { retries, baseMs }, sleep)` ที่เรียก `fn(attempt)` โดย `attempt` เริ่มที่ 0 ถ้าสำเร็จคืนผลลัพธ์ ถ้า throw และใช้การลองซ้ำไปน้อยกว่า `retries` ครั้ง ให้รอ `baseMs * 2 ** attempt` ด้วย `await sleep(ms)` แล้วลองใหม่ หากการลองซ้ำครั้งสุดท้ายที่อนุญาตล้มเหลว ให้ throw error ล่าสุดซ้ำ (`sleep` ถูกส่งเข้ามาเพื่อให้การทดสอบไม่ต้องรอจริง)",
    hint: "วนลูปไม่รู้จบด้วย try/catch ใน catch ให้ throw ซ้ำเมื่อ `attempt >= retries` มิฉะนั้น `await sleep(baseMs * 2 ** attempt)` และเพิ่ม `attempt`",
  },
  "node-35-message-queues-quiz": {
    title: "ทดสอบ: Message Queues",
    instructions: "consumer ประมวลผลข้อความแล้วล้มก่อนส่ง ack พอดี เกิดอะไรขึ้นบนคิวแบบ at-least-once",
    explanation: "ถ้าไม่มี ack โบรกเกอร์ถือว่างานล้มเหลวและส่งซ้ำหลัง visibility timeout นี่คือสิ่งที่ให้การส่งแบบ at-least-once และเป็นเหตุผลที่รายการซ้ำต้องไม่เป็นอันตราย",
    options: ["ข้อความหายไป", "ข้อความกลับมามองเห็นได้อีกและถูกส่งครั้งที่สอง consumer จึงต้องเป็น idempotent", "โบรกเกอร์ commit งานแทน consumer", "คิวหยุดรับข้อความใหม่"],
  },
  "node-35-message-queues-lab": {
    title: "คิวที่มี visibility timeout",
    instructions: "เขียนคลาส `Queue` ที่มี `constructor({ visibilityMs })`, `send(body)`, `receive(now)` และ `ack(id)`\n\n- `send` ต่อข้อความท้ายคิวพร้อม id ตัวเลขที่ไม่ซ้ำ (1, 2, 3, …)\n- `receive(now)` คืน `{ id, body }` ของข้อความเก่าที่สุดที่มองเห็นได้ในขณะนั้น และซ่อนมันไว้จนถึง `now + visibilityMs` คืน `null` ถ้าไม่มีข้อความที่มองเห็นได้\n- `ack(id)` ลบข้อความถาวร ข้อความที่ยังไม่ ack จะกลับมามองเห็นได้อีกหลังหมด timeout",
    hint: "เก็บแต่ละข้อความเป็น `{ id, body, visibleAt }` `receive` เลือกตัวแรกที่ `visibleAt <= now` และเลื่อน `visibleAt` ไปข้างหน้า `ack` ลบมันออกจากอาร์เรย์",
  },
  "node-36-websockets-quiz": {
    title: "ทดสอบ: WebSockets",
    instructions: "คุณรันเซิร์ฟเวอร์สองอินสแตนซ์ ผู้ใช้ที่เชื่อมต่ออินสแตนซ์ A ส่งข้อความแชต แต่ผู้ใช้ที่เชื่อมต่ออินสแตนซ์ B ไม่เห็น เพราะอะไร และแก้อย่างไร",
    explanation: "สถานะการเชื่อมต่ออยู่ในหน่วยความจำของโปรเซสเดียว การกระจายข้ามอินสแตนซ์ต้องมี message bus ที่ใช้ร่วมกัน",
    options: ["WebSocket ทำงานกับเซิร์ฟเวอร์เดียวเท่านั้น ให้เปลี่ยนไปใช้ polling", "แต่ละอินสแตนซ์รู้จักเฉพาะการเชื่อมต่อของตัวเอง ให้เผยแพร่ข้อความผ่านช่องทางร่วม เช่น Redis pub/sub เพื่อให้ทุกอินสแตนซ์ส่งต่อได้", "เบราว์เซอร์ต้องเชื่อมต่อทั้งสองอินสแตนซ์พร้อมกัน", "load balancer ควรตัดการเชื่อมต่อหลังทุกข้อความ"],
  },
  "node-36-websockets-lab": {
    title: "broadcast ของห้องแชต",
    instructions: "เขียน `createRoom()` ที่คืน `{ join(id, send), leave(id), broadcast(fromId, message), size() }` `join` ลงทะเบียนสมาชิกพร้อมฟังก์ชัน `send(message)` `broadcast` เรียก `send(message)` ของ **ทุกสมาชิกยกเว้น** `fromId` `leave` ลบสมาชิก `size()` คืนจำนวนสมาชิก การเรียก `leave` กับ id ที่ไม่รู้จักต้องไม่ throw",
    hint: "เก็บสมาชิกใน Map จาก id ไปยัง `send` ใน `broadcast` วนลูป Map และข้ามรายการที่ id เท่ากับ `fromId`",
  },
  "node-37-socket-io-quiz": {
    title: "ทดสอบ: Socket.IO",
    instructions: "เบราว์เซอร์ที่ใช้ `new WebSocket(url)` แบบ native เชื่อมต่อกับเซิร์ฟเวอร์ Socket.IO ได้หรือไม่",
    explanation: "Socket.IO ห่อข้อความด้วย framing และ handshake ของตัวเอง ไคลเอนต์ WebSocket แบบ native ไม่พูดโปรโตคอลนั้น",
    options: ["ได้ เพราะใช้โปรโตคอลเดียวกัน", "ได้ แต่เฉพาะเมื่อปิด long-polling", "ไม่ได้โดยตรง เพราะ Socket.IO มีโปรโตคอลของตัวเองซ้อนบน transport ให้ใช้ไคลเอนต์ Socket.IO", "ได้เฉพาะผ่าน Redis adapter"],
  },
  "node-38-logging-monitoring-quiz": {
    title: "ทดสอบ: Logging และ Monitoring",
    instructions: "ทำไมจึงรายงาน latency เป็น p95/p99 แทนค่าเฉลี่ย",
    explanation: "การกระจายของ latency มีหางยาว ค่าเฉลี่ยซ่อนค่าผิดปกติ ขณะที่ p95/p99 แสดงว่าคำขอที่ช้าแย่แค่ไหนจริง ๆ",
    options: ["ค่าเฉลี่ยคำนวณแพง", "คำขอที่ช้ามากไม่กี่รายการหายไปในค่าเฉลี่ย แต่คือสิ่งที่ผู้ใช้รู้สึกที่ปลายหาง", "HTTP กำหนดให้ใช้เปอร์เซนไทล์", "ค่าเฉลี่ยต่ำกว่าค่าต่ำสุดเสมอ"],
  },
  "node-38-logging-monitoring-lab": {
    title: "ปกปิดความลับจาก log",
    instructions: "เขียน `redact(value)` ที่คืน **สำเนา** ของค่าแบบ JSON ใด ๆ โดยค่าของทุกคีย์ออบเจ็กต์ที่ชื่อ `password`, `token`, `authorization` หรือ `secret` (ไม่สนตัวพิมพ์เล็กใหญ่) ถูกแทนด้วยสตริง `'[REDACTED]'` ต้องทำงานกับออบเจ็กต์และอาร์เรย์ที่ซ้อนกัน ค่า primitive คืนตามเดิม และต้องไม่แก้อินพุต",
    hint: "เรียกซ้ำ: map บนอาร์เรย์ และสำหรับออบเจ็กต์ให้สร้างออบเจ็กต์ใหม่ด้วย `Object.entries` แทนค่าที่คีย์ตัวพิมพ์เล็กอยู่ในเซตข้อมูลอ่อนไหว",
  },
  "node-39-memory-leaks-quiz": {
    title: "ทดสอบ: Memory Leaks",
    instructions: "`const seen = new Map()` ระดับโมดูลเก็บ request id ทุกตัวตลอดไป ปัญหาคืออะไร",
    explanation: "ทุกสิ่งที่เข้าถึงได้จากตัวแปรที่ยังมีชีวิตจะไม่ถูกเก็บกวาด แคชหรือบันทึก id ต้องมีขีดจำกัดขนาดหรือเวลา",
    options: ["Map เก็บสตริงไม่ได้", "Map ทำให้ทุกรายการยังเข้าถึงได้ หน่วยความจำจึงโตไม่มีที่สิ้นสุด: นี่คือ leak", "garbage collector เก็บ Map ตอนรีสตาร์ทเท่านั้น", "ไม่มีปัญหา เพราะ V8 บีบอัด Map"],
  },
  "node-39-memory-leaks-predict": {
    title: "ทาย: Memory Leaks",
    instructions: PREDICT,
    explanation: "Map เก็บทั้ง 1000 รายการไว้ตราบเท่าที่มันยังอยู่ ส่วน WeakMap ถือคีย์แบบอ่อนและตอบเฉพาะออบเจ็กต์เดิมเป๊ะ ดังนั้น `{}` ใหม่จึงไม่พบ",
  },
  "node-40-performance-optimization-quiz": {
    title: "ทดสอบ: การปรับประสิทธิภาพ",
    instructions: "หน้าหนึ่งแสดงออเดอร์ 50 รายการ แล้วรันหนึ่งคิวรีต่อออเดอร์เพื่อดึงลูกค้า: รวม 51 คิวรี สิ่งนี้เรียกว่าอะไร และแก้อย่างไร",
    explanation: "หนึ่งคิวรีสำหรับรายการบวก N สำหรับแถวที่เกี่ยวข้องคือ N+1 การรวมการค้นหาที่เกี่ยวข้องเป็นคิวรี `IN (...)` เดียวหรือ join ช่วยลดการไปกลับที่เกินมา",
    options: ["cache stampede ให้เพิ่ม lock", "ปัญหาคิวรี N+1 ให้ดึงลูกค้าด้วยคิวรีแบบ batch เดียว (หรือ join)", "deadlock ให้ทำ transaction สั้นลง", "event-loop starvation ให้เพิ่มเธรด"],
  },
  "node-40-performance-optimization-lab": {
    title: "Batch loader (แก้ N+1)",
    instructions: "เขียน `createLoader(batchFn)` ที่คืน `{ load(key) }` `load` คืน Promise ของค่าของ key นั้น แต่ **การเรียก `load` ทั้งหมดใน tick เดียวกันต้องใช้การเรียก `batchFn(keys)` ครั้งเดียวร่วมกัน** `batchFn` รับอาร์เรย์ของ key และคืน Promise ของอาร์เรย์ค่า **ในลำดับเดียวกัน** ถ้า `batchFn` reject ทุก `load` ที่รออยู่ reject ด้วย error นั้น คำใบ้: `queueMicrotask`",
    hint: "รวบรวมรายการ `{ key, resolve, reject }` ในคิว และกำหนด `queueMicrotask` หนึ่งครั้งเมื่อ `load` ถูกเรียกครั้งแรกใน tick เมื่อมันรัน ให้เอาคิวมา เรียก `batchFn` ครั้งเดียวด้วยทุก key และ resolve แต่ละรายการตามดัชนี",
  },
  "node-41-graceful-shutdown-quiz": {
    title: "ทดสอบ: Graceful Shutdown",
    instructions: "บริการควรทำอะไรก่อนเมื่อได้รับ SIGTERM",
    explanation: "เป้าหมายคือไม่ทิ้งคำขอที่รับมาแล้ว ให้หยุดรับงานใหม่ ระบายงาน ปล่อยการเชื่อมต่อ แล้วออก โดยมี deadline ตายตัวเป็นตาข่ายนิรภัย",
    options: ["เรียก `process.exit(0)` ทันที", "เพิกเฉยจนกว่า SIGKILL จะมา", "หยุดรับงานใหม่ (ทำให้ readiness ล้มเหลว ปิดเซิร์ฟเวอร์) ทำงานที่ค้างอยู่ให้เสร็จ แล้วปิดทรัพยากรและออก", "รีสตาร์ทตัวเองในที่เดิม"],
  },
  "node-41-graceful-shutdown-lab": {
    title: "shutdown ที่เรียงลำดับและ idempotent",
    instructions: "เขียน `createShutdown(steps)` โดย `steps` เป็นอาร์เรย์ของ `{ name, close }` เรียงตามลำดับที่ **เปิด** และ `close` เป็นฟังก์ชัน async คืนฟังก์ชัน `shutdown()` ที่ปิดแต่ละ step ใน **ลำดับย้อนกลับ** ทีละตัว และทำต่อแม้ step หนึ่งโยน error มัน resolve ด้วย `{ closed, failed }`: อาร์เรย์ชื่อ step ที่สำเร็จและล้มเหลว ตามลำดับที่พยายามทำ การเรียก `shutdown()` อีกครั้งต้องคืน **promise เดิม** โดยไม่ปิดอะไรซ้ำ",
    hint: "แคช promise ไว้ในตัวแปรและคืนมันเมื่อเรียกครั้งถัดไป ภายในให้วนลูป `[...steps].reverse()` ทำ `await close()` ใน try/catch และ push ชื่อเข้า `closed` หรือ `failed`",
  },
  "node-42-unit-integration-tests-quiz": {
    title: "ทดสอบ: Unit และ Integration Tests",
    instructions: "ฟังก์ชันหนึ่งเรียก `Date.now()` ตรง ๆ และเทสต์ของมันไม่เสถียรช่วงเที่ยงคืน วิธีแก้ที่ดีที่สุดคืออะไร",
    explanation: "อินพุตที่ซ่อนอยู่อย่างนาฬิกาทำให้พฤติกรรมไม่กำหนดแน่นอน การ inject มันทำให้ฟังก์ชันบริสุทธิ์ในเทสต์และไม่เปลี่ยนใน production",
    options: ["ลองเทสต์ซ้ำสามครั้ง", "รันเทสต์เฉพาะตอนกลางวัน", "ส่งเวลาปัจจุบันเข้ามาเป็นพารามิเตอร์ หรือ inject นาฬิกา เพื่อให้เทสต์ควบคุมได้", "ลบเทสต์"],
  },
  "node-42-unit-integration-tests-lab": {
    title: "เขียน test runner ขนาดเล็ก",
    instructions: "เขียน `createTestRunner()` ที่คืน `{ test(name, fn), run() }` `test` ลงทะเบียนเทสต์ (ฟังก์ชัน sync หรือ async) `run()` เป็น async: รันเทสต์ **ทีละตัวตามลำดับที่ลงทะเบียน** และ resolve ด้วยอาร์เรย์ของ `{ name, ok: true }` สำหรับเทสต์ที่ผ่าน และ `{ name, ok: false, error: message }` สำหรับเทสต์ที่ throw หรือ reject เทสต์ที่ล้มเหลวหนึ่งตัวต้องไม่หยุดตัวที่เหลือ",
    hint: "เก็บคู่ `{ name, fn }` ใน `run` วนด้วย `for...of` ห่อ `await t.fn()` ด้วย try/catch และ push `ok: true` หรือ `ok: false` พร้อม `err.message`",
  },
  "node-43-scalability-load-balancing-quiz": {
    title: "ทดสอบ: Scalability และ Load Balancing",
    instructions: "ทำไมแอปต้องไม่มีสถานะ (stateless) เพื่อขยายแนวนอนหลัง load balancer แบบ round-robin",
    explanation: "round robin กระจายคำขอไปยังหลายอินสแตนซ์ สถานะที่ใช้ร่วมกัน (session, แคช, ไฟล์อัปโหลด) ต้องอยู่นอกโปรเซสใดโปรเซสหนึ่ง ไม่เช่นนั้นคำขอถัดไปจะไปตกที่อินสแตนซ์ที่ไม่เคยเห็นมัน",
    options: ["แอป stateless ใช้ CPU น้อยกว่า", "คำขอต่อเนื่องจากผู้ใช้คนเดียวอาจไปถึงอินสแตนซ์ต่างกัน สถานะใด ๆ ที่เก็บในหน่วยความจำของโปรเซสเดียวจึงหายไปที่นั่น", "load balancer ปฏิเสธแอปที่มีสถานะ", "HTTP เป็นโปรโตคอลไร้สถานะและส่งคุกกี้ไม่ได้"],
  },
  "node-43-scalability-load-balancing-lab": {
    title: "balancer แบบ round-robin พร้อมสถานะสุขภาพ",
    instructions: "เขียน `createBalancer(servers)` โดย `servers` เป็นอาร์เรย์ของชื่อ คืน `{ pick(), markDown(name), markUp(name) }` `pick()` คืนเซิร์ฟเวอร์ **ที่สุขภาพดีตัวถัดไป** ตามลำดับ round-robin โดยข้ามตัวที่ถูกทำเครื่องหมายว่าล่ม และเริ่มต่อจากตัวถัดจากที่เพิ่งคืน ถ้าทุกเซิร์ฟเวอร์ล่ม `pick()` โยน Error ด้วยข้อความ `no healthy servers`",
    hint: "จำตำแหน่งที่การค้นหาครั้งถัดไปควรเริ่ม วนไม่เกิน `servers.length` ครั้งจากตำแหน่งนั้น (ด้วย `% length`) คืนเซิร์ฟเวอร์แรกที่ไม่ล่ม และเลื่อนจุดเริ่มไปหลังมันพอดี",
  },
};
