import type { LabTh } from "../seeders/types";

const PREDICT = "โปรแกรมนี้พิมพ์อะไร เขียนแต่ละบรรทัดที่พิมพ์ในบรรทัดของตัวเอง แล้วเทียบกับสิ่งที่ Node จริงพิมพ์ออกมา";

export const part2: Record<string, LabTh> = {
  "node-17-middleware-architecture-quiz": {
    title: "ทดสอบ: สถาปัตยกรรม Middleware",
    instructions: "middleware ตัวหนึ่งไม่เรียก `next()` และไม่ส่ง response ไคลเอนต์เห็นอะไร",
    explanation: "Express รอให้คุณตอบกลับหรือส่งต่อการควบคุม ถ้าไม่ทำอย่างใดอย่างหนึ่ง การเชื่อมต่อจะค้างเปิดอยู่",
    options: ["error 500", "middleware ตัวถัดไปรันอยู่ดี", "คำขอค้างจนหมดเวลา", "404"],
  },
  "node-17-middleware-architecture-lab": {
    title: "ประกอบ middleware",
    instructions: "เขียน `compose(middlewares)` ที่คืน `run(ctx)` ซึ่งรัน `async (ctx, next) => {}` แต่ละตัวตามลำดับ การเรียก `next()` รัน middleware ตัวถัดไป และ `await next()` จะกลับมาทำต่อเมื่อทุกอย่างหลังมันเสร็จแล้ว (แบบ \"หัวหอม\") `run` คืน Promise ถ้า middleware เรียก `next()` สองครั้ง promise ต้อง reject ด้วยข้อความ `next() called twice`",
    hint: "เขียน `dispatch(i)` แบบเรียกซ้ำที่เรียก `middlewares[i](ctx, () => dispatch(i + 1))` จำดัชนีสูงสุดที่เรียกไปแล้วเพื่อตรวจจับ `next()` ครั้งที่สอง",
  },
  "node-18-express-js-architecture-quiz": {
    title: "ทดสอบ: สถาปัตยกรรม Express.js",
    instructions: "Express รู้ได้อย่างไรว่าฟังก์ชันหนึ่งเป็น middleware จัดการ error",
    explanation: "Express ตรวจ arity ของฟังก์ชัน สี่พารามิเตอร์หมายถึง error handler ดังนั้นการลบพารามิเตอร์ `next` ที่ไม่ได้ใช้จะเปลี่ยนมันเป็น middleware ธรรมดาโดยไม่มีเสียงเตือน",
    options: ["ต้องลงทะเบียนด้วย `app.error()`", "ชื่อต้องลงท้ายด้วย `Handler`", "ประกาศสี่พารามิเตอร์: `(err, req, res, next)`", "ต้องเป็น middleware ตัวแรกที่ลงทะเบียน"],
  },
  "node-19-rest-api-design-quiz": {
    title: "ทดสอบ: การออกแบบ REST API",
    instructions: "การออกแบบแบบไหนเป็น RESTful ที่สุดสำหรับการยกเลิกออเดอร์ 42",
    explanation: "resource เป็นคำนาม การยกเลิกจึงเป็น sub-resource หรือการเปลี่ยนสถานะของออเดอร์ GET ต้องปลอดภัย จึงไม่ควรยกเลิกอะไรเลย",
    options: ["`GET /cancelOrder?id=42`", "`POST /orders/cancel/42`", "`POST /orders/42/cancellation` หรือ `PATCH /orders/42` พร้อม `{ \"status\": \"cancelled\" }`", "`DELETE /orders` โดยใส่ id ใน body"],
  },
  "node-19-rest-api-design-lab": {
    title: "จับคู่รูปแบบ route",
    instructions: "เขียน `matchRoute(pattern, path)` โดย pattern ประกอบด้วยเซกเมนต์ตรงตัวและพารามิเตอร์ `:name` เช่น `/users/:id/posts/:postId` คืนออบเจ็กต์ของพารามิเตอร์ (ถอดรหัส URL แล้ว) เมื่อ path ตรง หรือคืน `null` เมื่อไม่ตรง จำนวนเซกเมนต์ต้องเท่ากัน ละเว้นเครื่องหมาย slash นำหน้าและตามหลัง",
    hint: "แยกทั้งสองสตริงด้วย `/` แล้วตัดส่วนที่ว่าง เทียบความยาว จากนั้นเดินตามเซกเมนต์: ส่วนที่ขึ้นต้นด้วย `:` คือจับค่า ส่วนอื่นต้องเท่ากัน",
  },
  "node-20-http-methods-status-codes-quiz": {
    title: "ทดสอบ: HTTP Methods และ Status Codes",
    instructions: "ผู้ใช้ที่ล็อกอินแล้วแต่ไม่มีสิทธิ์แอดมินเรียก endpoint เฉพาะแอดมิน status ไหนเหมาะที่สุด",
    explanation: "เซิร์ฟเวอร์รู้ว่าเขาคือใคร (จึงยืนยันตัวตนแล้ว) แต่ปฏิเสธการกระทำ: 403 ส่วน 401 ใช้กับข้อมูลรับรองที่ขาดหรือไม่ถูกต้อง (บาง API ตั้งใจคืน 404 เพื่อซ่อนว่า resource มีอยู่)",
    options: ["401 Unauthorized", "403 Forbidden", "404 Not Found", "400 Bad Request"],
  },
  "node-20-http-methods-status-codes-lab": {
    title: "เลือก status ของความสำเร็จ",
    instructions: "เขียน `successStatus(method, { created, hasBody })` สำหรับคำขอที่สำเร็จ คืน `201` เมื่อ method เป็น `POST` และ `created` เป็น true คืน `204` เมื่อไม่มี body ให้ส่งกลับ (`hasBody` เป็น false) สำหรับ `DELETE`, `PUT` หรือ `PATCH` กรณีอื่นทั้งหมดคืน `200` ชื่อ method เป็นตัวพิมพ์ใหญ่",
    hint: "ตรวจกรณี POST ที่สร้างก่อน จากนั้นกรณีไม่มี body ของ DELETE/PUT/PATCH แล้วจึงคืน 200",
  },
  "node-21-authentication-authorization-quiz": {
    title: "ทดสอบ: Authentication และ Authorization",
    instructions: "ทำไมจึงคืนข้อความ error เดียวกันสำหรับ \"ไม่รู้จักอีเมล\" และ \"รหัสผ่านผิด\" ตอนล็อกอิน",
    explanation: "ข้อความที่ต่างกันทำให้ผู้โจมตีทดสอบได้ว่าอีเมลนั้นมีอยู่หรือไม่ คำตอบที่เหมือนกัน (และเวลาใกล้เคียงกัน) ไม่เปิดเผยอะไร",
    options: ["implement ได้เร็วกว่า", "เบราว์เซอร์บังคับให้ข้อความเหมือนกัน", "เพื่อเลี่ยง account-enumeration oracle ที่บอกผู้โจมตีว่าอีเมลไหนลงทะเบียนไว้", "เพราะ HTTP อนุญาตรหัส error ของการล็อกอินเพียงรหัสเดียว"],
  },
  "node-21-authentication-authorization-lab": {
    title: "เขียนการตรวจสิทธิ์",
    instructions: "เขียน `can(user, action, resource)` โดย `user` คือ `{ id, role }` หรือ `null`, `action` คือ `'read'`, `'update'` หรือ `'delete'` และ `resource` คือ `{ ownerId }`\n\n- ผู้ใช้นิรนาม (`null`) ทำอะไรไม่ได้เลย\n- `admin` ทำได้ทุกอย่าง\n- ทุกคนที่ล็อกอินแล้ว `read` ได้\n- `editor` `update` resource ใดก็ได้เพิ่มเติม\n- ผู้ใช้ที่ล็อกอินคนอื่น `update` หรือ `delete` ได้เฉพาะ resource ที่ตนเป็นเจ้าของ (`resource.ownerId === user.id`)",
    hint: "จัดการกรณีพิเศษก่อน (ไม่มีผู้ใช้, admin, read) จากนั้น editor update และสุดท้ายตรวจความเป็นเจ้าของที่จำกัดเฉพาะ update/delete",
  },
  "node-22-jwt-refresh-tokens-quiz": {
    title: "ทดสอบ: JWT และ Refresh Tokens",
    instructions: "แบ็กเอนด์ถอดรหัส payload ของ JWT แล้วเชื่อ `role: \"admin\"` โดยไม่ตรวจลายเซ็น ข้อบกพร่องคืออะไร",
    explanation: "payload เป็นแค่ base64 ถ้าไม่ตรวจลายเซ็นด้วย secret หรือ public key ผู้โจมตีปลอมโทเคนที่อ้างว่าเป็นแอดมินได้",
    options: ["payload ถูกเข้ารหัส จึงอ่านบทบาทไม่ได้", "ใครก็สร้างโทเคนที่มี payload อะไรก็ได้ เพราะมีเพียงลายเซ็นที่พิสูจน์ว่าไม่ถูกแก้ไข", "JWT ใส่บทบาทไม่ได้", "เบราว์เซอร์จะปฏิเสธโทเคน"],
  },
  "node-22-jwt-refresh-tokens-lab": {
    title: "อ่าน payload ของ JWT",
    instructions: "เขียน `decodePayload(token)` ที่คืน payload JSON ที่ parse แล้วของ JWT (เป็น base64url จึงใช้ `-` และ `_` แทน `+` และ `/` และอาจไม่มี `=` padding) จากนั้นเขียน `isExpired(token, nowSeconds)` ที่คืน `true` เมื่อ `exp` ของ payload หายไปหรือไม่เกิน `nowSeconds` (นี่เป็นแค่การอ่านโทเคน โค้ดจริงต้องตรวจลายเซ็นก่อน) ใช้ `atob` และ `TextDecoder` ได้",
    hint: "เอาส่วนกลางของ `token.split('.')` แปลง `-`→`+` และ `_`→`/` เติม `=` ให้ความยาวเป็นพหุคูณของ 4 แล้ว `atob` แปลงตัวอักษรเป็นไบต์ ถอดรหัสเป็น UTF-8 และ `JSON.parse`",
  },
  "node-23-session-management-quiz": {
    title: "ทดสอบ: การจัดการ Session",
    instructions: "ทำไมเซิร์ฟเวอร์ควรออก session id ใหม่เมื่อผู้ใช้ล็อกอิน",
    explanation: "ถ้าเก็บ id ก่อนล็อกอินไว้ ผู้โจมตีที่รู้ id นั้นจะกลายเป็นผู้ที่ยืนยันตัวตนทันทีที่เหยื่อล็อกอิน id ใหม่หลังยืนยันตัวตนทำลายการโจมตีนี้",
    options: ["ให้คุกกี้สั้นลง", "เพื่อป้องกัน session fixation ที่ผู้โจมตีฝัง session id ที่รู้ไว้ก่อนผู้ใช้ล็อกอิน", "เพราะ id หมดอายุตอนเที่ยงคืน", "เพื่อให้ล็อกอินหลายครั้งด้วยรหัสผ่านเดียวกันได้"],
  },
  "node-23-session-management-lab": {
    title: "Session store ที่มีสอง timeout",
    instructions: "เขียนคลาส `SessionStore` ที่ constructor รับ `{ idleMs, absoluteMs }`\n\n- `create(userId, now)` เก็บ session และคืนสตริง id ที่เดาได้ยาก ในโค้ดจริงให้ใช้ `crypto.randomUUID()`\n- `get(id, now)` คืน `userId` หรือ `null` ถ้าไม่รู้จัก session ว่างเกิน `idleMs` ขึ้นไปนับจากการใช้ครั้งล่าสุด หรืออายุเกิน `absoluteMs` ขึ้นไป `get` ที่สำเร็จนับเป็นกิจกรรมและรีเฟรชตัวจับเวลา idle\n- `destroy(id)` ลบ session\n\nเวลาส่งเข้ามาเป็น `now` (มิลลิวินาที) เพื่อให้ทดสอบง่าย",
    hint: "เก็บ `{ userId, created, lastSeen }` ใน Map ใน `get` เทียบ `now - lastSeen` กับ `idleMs` และ `now - created` กับ `absoluteMs` ลบเมื่อถึงขีดจำกัดอย่างใดอย่างหนึ่ง มิฉะนั้นอัปเดต `lastSeen`",
  },
  "node-24-error-handling-quiz": {
    title: "ทดสอบ: การจัดการ Error",
    instructions: "error ไหนควรแสดงให้ไคลเอนต์ API เห็นพร้อมข้อความของมันเอง",
    explanation: "operational error ที่ตั้งใจให้เกิดมีข้อความที่ปลอดภัยและตั้งใจไว้ ส่วน error ของโปรแกรมเมอร์และโครงสร้างพื้นฐานอาจเปิดเผยภายใน ไคลเอนต์จึงเห็นแค่ 500 ทั่วไป ขณะที่คุณบันทึกรายละเอียดไว้",
    options: ["`TypeError: Cannot read properties of undefined (reading 'id')`", "`NotFoundError('Order 42')` ที่ use case ตั้งใจ throw", "error ดิบจากฐานข้อมูลที่มีคำสั่ง SQL อยู่", "stack trace เพื่อช่วยไคลเอนต์ดีบัก"],
  },
  "node-24-error-handling-predict": {
    title: "ทาย: การจัดการ Error",
    instructions: PREDICT,
    explanation: "`fail()` คืน promise ที่ถูก reject แทนการ throw และไม่มีใคร await มัน บล็อก try จึงจบตามปกติและ catch ไม่เคยรัน การ reject ถูกรายงานทีหลังว่าเป็น unhandled ถ้าเป็น `await fail()` ก็จะถูกจับได้",
  },
  "node-24-error-handling-lab": {
    title: "response ของ error ที่ปลอดภัย",
    instructions: "เขียนคลาส `AppError(message, status = 500, code = 'internal')` (extends `Error`) และ `NotFoundError(what)` (extends `AppError` ข้อความ `\"<what> not found\"` status 404 code `'not_found'`) จากนั้นเขียน `toResponse(err)` ที่คืน `{ status, body: { error: { code, message } } }` `AppError` ใช้ค่าของตัวเอง **error อื่นใดก็ตาม** ต้องกลายเป็น status 500, code `'internal'`, ข้อความ `'Internal Server Error'` เพื่อไม่ให้ภายในรั่วไหล",
    hint: "เรียก `super(message)` ใน constructor และเก็บ `status` กับ `code` ใน `toResponse` แยกสาขาด้วย `err instanceof AppError` กรณีสำรองต้องไม่อ่าน `err.message`",
  },
  "node-25-global-exception-handling-quiz": {
    title: "ทดสอบ: การจัดการ Exception ระดับ Global",
    instructions: "ตัวจัดการ `uncaughtException` ระดับ global บันทึก error แล้ว ใน production ควรทำอะไรต่อ",
    explanation: "สถานะของโปรแกรมหลัง uncaught exception ไว้ใจไม่ได้ การออกด้วยรหัสไม่ใช่ศูนย์บอกว่าล้มเหลว และ supervisor จะให้โปรเซสที่สะอาดกับคุณ",
    options: ["ไม่ทำอะไร ให้บริการคำขอต่อเหมือนเดิม", "ลองเรียกฟังก์ชันที่ล้มเหลวซ้ำในลูป", "เริ่ม graceful shutdown และออกด้วยรหัสไม่ใช่ศูนย์เพื่อให้ supervisor รีสตาร์ทโปรเซส", "เรียก `process.exit(0)` ทันทีโดยไม่บันทึก"],
  },
  "node-26-file-upload-streaming-quiz": {
    title: "ทดสอบ: การอัปโหลดไฟล์และสตรีมมิง",
    instructions: "ผู้ใช้อัปโหลด `invoice.pdf` ที่ไบต์แรกคือ `89 50 4E 47` เซิร์ฟเวอร์ควรสรุปว่าอะไร",
    explanation: "ไบต์เหล่านั้นคือลายเซ็นของ PNG นามสกุลและ header ปลอมได้ ดังนั้นเนื้อหาเป็นตัวตัดสิน",
    options: ["เป็น PDF ที่ถูกต้อง เพราะนามสกุลบอกอย่างนั้น", "จริง ๆ เป็นรูป PNG ที่ตั้งชื่อให้เข้าใจผิด จึงควรปฏิเสธหรือจัดการเป็น PNG", "ไฟล์เสียหายและควรซ่อม", "ต้องให้ header Content-Type ถูกต้อง"],
  },
  "node-26-file-upload-streaming-lab": {
    title: "ตรวจสอบไฟล์อัปโหลด",
    instructions: "เขียน `validateUpload(file, { maxBytes })` โดย `file` คือ `{ name, size, bytes }` (`bytes` เป็นอาร์เรย์ของไบต์แรกของไฟล์) ตรวจตามลำดับนี้และคืนความล้มเหลวแรกที่พบ:\n\n1. `size` มากกว่า `maxBytes` → `{ ok: false, reason: 'too_large' }`\n2. magic bytes ไม่ตรงกับ PNG `[0x89,0x50,0x4e,0x47]` (นามสกุล `png`), JPEG `[0xff,0xd8,0xff]` (นามสกุล `jpg` หรือ `jpeg`), PDF `[0x25,0x50,0x44,0x46]` (นามสกุล `pdf`) ชนิดใดเลย → `{ ok: false, reason: 'unsupported_type' }`\n3. นามสกุลไฟล์ (หลังจุดสุดท้าย ไม่สนตัวพิมพ์เล็กใหญ่) ไม่ใช่ของชนิดที่ตรวจพบ → `{ ok: false, reason: 'extension_mismatch' }`\n\nมิฉะนั้นคืน `{ ok: true, type }` โดย `type` เป็นหนึ่งใน `'png'`, `'jpeg'`, `'pdf'`",
    hint: "ใช้ `Array.prototype.every` เทียบแต่ละไบต์ของลายเซ็นกับ `file.bytes[i]` จากนั้นเทียบ `file.name.split('.').pop().toLowerCase()` กับรายการนามสกุลของชนิดที่ตรงกัน",
  },
  "node-27-rate-limiting-quiz": {
    title: "ทดสอบ: Rate Limiting",
    instructions: "token bucket มีข้อดีอะไรเหนือตัวนับแบบ fixed window",
    explanation: "โทเคนสะสมได้จนถึงความจุของ bucket ไคลเอนต์ที่เงียบจึงยิงรัวได้ แต่การรับส่งต่อเนื่องถูกจำกัดที่อัตราการเติม fixed window รีเซ็ตกะทันหันและยอมให้ได้ 2 เท่าของขีดจำกัดตรงรอยต่อ",
    options: ["ไม่ต้องใช้ที่เก็บข้อมูลเลย", "ยอมให้ยิงรัวช่วงสั้น ๆ ขณะที่บังคับอัตราเฉลี่ย และเลี่ยงการยิงรัวซ้อนสองครั้งที่ขอบของ window", "เลี่ยงไม่ได้ด้วยการเปลี่ยน IP address", "ทำงานได้โดยไม่ต้องมีแหล่งเวลา"],
  },
  "node-27-rate-limiting-lab": {
    title: "Token bucket limiter",
    instructions: "เขียน `createLimiter({ capacity, refillPerSec })` ที่คืน `{ allow(key, nowMs) }` แต่ละ key มี bucket ของตัวเองที่เริ่มเต็ม ทุกครั้งที่เรียกให้เพิ่ม `elapsedSeconds * refillPerSec` โทเคนก่อน (ไม่เกิน `capacity`) แล้วถ้ามีโทเคนอย่างน้อย 1 ให้ใช้ 1 และคืน `true` มิฉะนั้นคืน `false` โดยไม่ใช้โทเคน",
    hint: "เก็บ `{ tokens, last }` ต่อ key ทุกครั้งที่เรียกให้บวก `(now - last) / 1000 * refillPerSec` จำกัดด้วย `Math.min(capacity, ...)` อัปเดต `last` แล้วจึงใช้โทเคนเมื่อมีอย่างน้อยหนึ่ง",
  },
  "node-28-cors-quiz": {
    title: "ทดสอบ: CORS",
    instructions: "CORS ป้องกันคนที่เรียก API ของคุณด้วย curl และคุกกี้ที่ขโมยมาหรือไม่",
    explanation: "ไคลเอนต์ที่ไม่ใช่เบราว์เซอร์ไม่สนใจ CORS เลย ให้ปกป้อง API ด้วย authentication, authorization และ rate limiting",
    options: ["ใช่ เซิร์ฟเวอร์ปฏิเสธคำขอจากต่าง origin", "ใช่ แต่เฉพาะเมื่อ `Access-Control-Allow-Origin` เป็น `*`", "ไม่ CORS บังคับโดยเบราว์เซอร์ มันควบคุมว่าเว็บเพจอ่าน response ได้หรือไม่ ไม่ได้ควบคุมว่าใครส่งคำขอได้", "ไม่ แต่จะบล็อกเมื่อ `Access-Control-Allow-Credentials` เป็น true"],
  },
  "node-28-cors-lab": {
    title: "header CORS แบบ allow-list",
    instructions: "เขียน `corsHeaders(origin, { allowed, credentials })` ถ้า `origin` อยู่ในอาร์เรย์ `allowed` ให้คืนออบเจ็กต์ที่ `'Access-Control-Allow-Origin'` เป็น origin นั้นตรง ๆ, `'Vary'` เป็น `'Origin'` และเฉพาะเมื่อ `credentials` เป็น true ให้ `'Access-Control-Allow-Credentials'` เป็น `'true'` ถ้าไม่มี origin หรือไม่ได้รับอนุญาต ให้คืนออบเจ็กต์ว่าง `{}` ห้ามคืน `*`",
    hint: "คืน `{}` ทันทีเมื่อไม่มี origin หรือไม่อยู่ใน `allowed` จากนั้นสร้างออบเจ็กต์ header และเพิ่ม header ของ credentials เฉพาะเมื่อ flag เป็น true",
  },
  "node-29-security-best-practices-quiz": {
    title: "ทดสอบ: แนวปฏิบัติด้านความปลอดภัย",
    instructions: "อะไรป้องกัน SQL injection ได้จริง",
    explanation: "ด้วย parameterized query ตัวข้อความ SQL และค่าเดินทางแยกกัน อินพุตจึงเปลี่ยนโครงสร้างคำสั่งไม่ได้ blacklist และการ escape ด้วยมือมักพลาดบางกรณี",
    options: ["ลบอักขระเครื่องหมายคำพูดออกจากอินพุตของผู้ใช้", "ซ่อนข้อความ error ของฐานข้อมูล", "ส่งค่าของผู้ใช้เป็นพารามิเตอร์ เพื่อไม่ให้ถูก parse เป็น SQL", "ทำอินพุตให้เป็นตัวพิมพ์ใหญ่"],
  },
  "node-29-security-best-practices-lab": {
    title: "Escape HTML",
    instructions: "เขียน `escapeHtml(text)` ที่ทำให้ข้อความที่ไว้ใจไม่ได้ปลอดภัยพอจะใส่ใน HTML แทน `&` ด้วย `&amp;`, `<` ด้วย `&lt;`, `>` ด้วย `&gt;`, `\"` ด้วย `&quot;` และ `'` ด้วย `&#39;` ระวังลำดับ (`&` ก่อน) ไม่เช่นนั้นคุณจะ escape สิ่งที่เพิ่งแทนเอง",
    hint: "ต่อ `.replace` ด้วย regular expression แบบ global และทำการแทน `&` ก่อน เพื่อไม่ให้ entity ที่เพิ่มเข้าไปถูก escape ซ้ำ",
  },
  "node-30-input-validation-quiz": {
    title: "ทดสอบ: Input Validation",
    instructions: "ไคลเอนต์ส่ง `{ \"email\": \"a@b.co\", \"password\": \"longenough\", \"isAdmin\": true }` ไปยัง endpoint สมัครสมาชิก การตรวจสอบควรทำอย่างไร",
    explanation: "การคัดลอกทุกอย่างที่ไคลเอนต์ส่งเข้าโมเดลคือ mass assignment ซึ่งเป็นบั๊กยกระดับสิทธิ์ที่พบบ่อย ควรใช้เฉพาะฟิลด์ที่ประกาศและตรวจสอบแล้ว",
    options: ["ส่ง `isAdmin` ต่อไป เพราะไคลเอนต์ส่งมา", "ทิ้ง (หรือปฏิเสธ) ฟิลด์ที่ไม่รู้จัก เพื่อให้เฉพาะฟิลด์ที่ประกาศไปถึงฐานข้อมูล", "แปลง `isAdmin` เป็นสตริง", "ข้ามการตรวจสอบและพึ่งค่าเริ่มต้นของฐานข้อมูล"],
  },
};
