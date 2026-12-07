import type { LabTh } from "../seeders/types";

const PREDICT = "โปรแกรมนี้พิมพ์อะไร เขียนแต่ละบรรทัดที่พิมพ์ในบรรทัดของตัวเอง แล้วเทียบกับสิ่งที่ Node จริงพิมพ์ออกมา";

export const part1: Record<string, LabTh> = {
  "node-01-node-js-architecture-quiz": {
    title: "ทดสอบ: สถาปัตยกรรมของ Node.js",
    instructions: "ส่วนใดของ Node.js รับผิดชอบ I/O แบบอะซิงโครนัสของไฟล์และเครือข่ายกับระบบปฏิบัติการ",
    explanation: "libuv ให้ event loop, thread pool และ I/O primitive ที่ใช้ได้ข้ามแพลตฟอร์ม ส่วน V8 แค่รัน JavaScript ส่วน Express และ npm เป็นไลบรารีที่อยู่ด้านบน",
    options: ["V8", "libuv", "npm registry", "เฟรมเวิร์ก Express"],
  },
  "node-02-v8-engine-quiz": {
    title: "ทดสอบ: V8 Engine",
    instructions: "ฟังก์ชันหนึ่งรับออบเจ็กต์ที่สร้างเป็น `{a, b}` จากที่หนึ่ง และ `{b, a}` จากอีกที่หนึ่ง V8 น่าจะเกิดผลอะไร",
    explanation: "V8 สร้าง hidden class จากลำดับที่เพิ่มพร็อพเพอร์ตี ลำดับต่างกันจึงได้ shape ต่างกัน ซึ่งทำให้ inline caching ใช้ไม่ได้ผลในโค้ดที่เห็นทั้งสองแบบ นี่เป็นเรื่องประสิทธิภาพ ไม่ใช่ความถูกต้อง",
    options: ["ไม่มีผลอะไร ลำดับคีย์ไม่เคยสำคัญในเอนจิน JavaScript", "ออบเจ็กต์ได้ hidden class ต่างกัน การเข้าถึงพร็อพเพอร์ตีในฟังก์ชันนั้นจึงอาจช้าลง", "V8 throw TypeError ตอน runtime", "garbage collector ทำงานบ่อยขึ้น แต่ความเร็วการเข้าถึงไม่เปลี่ยน"],
  },
  "node-03-libuv-quiz": {
    title: "ทดสอบ: Libuv",
    instructions: "ทำไมโปรเซส Node.js เดียวจึงรับการเชื่อมต่อเครือข่ายที่ว่างอยู่นับพันได้โดยไม่ต้องมีเธรดต่อการเชื่อมต่อละตัว",
    explanation: "ระบบปฏิบัติการบอก libuv ว่าซ็อกเก็ตไหนพร้อม (epoll/kqueue/IOCP) จากนั้นเธรดของ event loop เดียวจึงรัน callback ที่ตรงกัน thread pool ใช้กับงานอย่างการเรียก file system และ crypto ไม่ใช่ I/O ของซ็อกเก็ตทั่วไป",
    options: ["Node สร้าง worker thread ต่อการเชื่อมต่อ แต่เบามาก", "ซ็อกเก็ตใช้การแจ้งเหตุการณ์แบบ non-blocking ของระบบปฏิบัติการ และ event loop ของ libuv ตอบสนองเมื่อซ็อกเก็ตพร้อม", "V8 ทำให้ JavaScript ขนานกันข้ามคอร์ CPU โดยอัตโนมัติ", "การเชื่อมต่อเข้าคิวและ thread pool จัดการทีละตัว"],
  },
  "node-04-event-loop-quiz": {
    title: "ทดสอบ: Event Loop",
    instructions: "`setTimeout(fn, 0)` รับประกันอะไร",
    explanation: "timer ทำให้ callback ถึงคิวที่รันได้เท่านั้น มันยังต้องรอให้ call stack ปัจจุบันว่าง และให้ loop ไปถึงเฟส timers",
    options: ["fn รันทันที ก่อนโค้ดบรรทัดถัดไป", "fn รันทีหลัง หลังจากโค้ดซิงโครนัสปัจจุบันและ microtask ที่อยู่ในคิวทำงานเสร็จ", "fn รันบนอีกเธรดแบบขนาน", "fn รันหลังการเรียก 0 มิลลิวินาทีพอดี"],
  },
  "node-04-event-loop-predict": {
    title: "ทาย: Event Loop",
    instructions: PREDICT,
    explanation: "โค้ดซิงโครนัสพิมพ์ A และ E ก่อน จากนั้น microtask ทำงาน: process.nextTick (D) ก่อน promise callback (C) timer (B) ต้องรอเฟส timers ของ loop ซึ่งมาหลัง microtask",
  },
  "node-05-event-loop-phases-quiz": {
    title: "ทดสอบ: เฟสของ Event Loop",
    instructions: "ภายใน callback ของการอ่านไฟล์ คุณตั้งทั้ง `setTimeout(f, 0)` และ `setImmediate(g)` อันไหนรันก่อน",
    explanation: "callback ของการอ่านรันในเฟส poll เฟสถัดไปคือ check ซึ่งรัน callback ของ setImmediate เฟส timers จะมาถึงในรอบ loop ถัดไป",
    options: ["f เพราะ timer มาก่อนทุกอย่าง", "g เพราะเฟส check ตามหลังเฟส poll ที่ callback รันอยู่", "สุ่มทุกครั้งที่รัน", "ไม่มีอันไหนรันจนกว่าไฟล์จะถูกปิด"],
  },
  "node-05-event-loop-phases-predict": {
    title: "ทาย: เฟสของ Event Loop",
    instructions: PREDICT,
    explanation: "callback รันในเฟส poll nextTick รันทันทีหลังมันจบ จากนั้น loop ไปเฟส check จึงพิมพ์ immediate ก่อน timeout ซึ่งต้องรอรอบถัดไป",
  },
  "node-06-single-threaded-model-quiz": {
    title: "ทดสอบ: โมเดลเธรดเดียว",
    instructions: "endpoint หนึ่งรันลูปซิงโครนัส 3 วินาที ระหว่าง 3 วินาทีนั้นคำขออื่นเป็นอย่างไร",
    explanation: "callback JavaScript ทั้งหมดใช้เธรดเดียวร่วมกัน ขณะที่ติดอยู่ในลูปซิงโครนัส event loop รัน callback อื่นไม่ได้ ทุกการเชื่อมต่อจึงค้าง",
    options: ["เธรดอื่นจัดการตามปกติ", "รอ เพราะเธรด JavaScript เดียวไม่ว่าง", "Node ย้ายลูปไป thread pool โดยอัตโนมัติ", "เฉพาะคำขอที่ไป endpoint เดียวกันที่รอ"],
  },
  "node-06-single-threaded-model-predict": {
    title: "ทาย: โมเดลเธรดเดียว",
    instructions: PREDICT,
    explanation: "timer 10 มิลลิวินาทีพร้อมนานก่อนลูปจบ แต่ callback ของมันรันไม่ได้จนกว่าโค้ดซิงโครนัสจะเสร็จ จึงพิมพ์ \"loop finished\" ก่อน และ timer รายงานว่าช้ากว่ากำหนด",
  },
  "node-07-worker-threads-quiz": {
    title: "ทดสอบ: Worker Threads",
    instructions: "งานแบบไหนได้ประโยชน์จาก worker thread มากที่สุด",
    explanation: "worker thread ช่วยกับ JavaScript ที่ใช้ CPU หนักซึ่งจะบล็อก event loop การรอ I/O ไม่บล็อกอยู่แล้ว worker จึงเพิ่มต้นทุนโดยไม่ได้ประโยชน์",
    options: ["รอผลคิวรีฐานข้อมูล", "พร็อกซี websocket ที่ว่างอยู่นับพัน", "คำนวณแฮชของ buffer 500 MB ด้วย JavaScript", "อ่านไฟล์ config ขนาดเล็กตอนเริ่มต้น"],
  },
  "node-08-cluster-module-quiz": {
    title: "ทดสอบ: Cluster Module",
    instructions: "cluster มี worker 4 ตัว คุณเก็บตัวนับคำขอไว้ในตัวแปร JavaScript ธรรมดา คุณสังเกตเห็นอะไร",
    explanation: "worker ของ cluster เป็นโปรเซสแยกกัน ตัวแปรไม่ถูกแชร์ สถานะที่ต้องใช้ร่วมกันจึงต้องอยู่ในที่เก็บภายนอก เช่น Redis หรือฐานข้อมูล",
    options: ["ตัวนับเดียวที่ใช้ร่วมกัน เพราะฟังพอร์ตเดียวกัน", "ตัวนับแยกกัน 4 ตัว เพราะแต่ละ worker เป็นโปรเซสที่มีหน่วยความจำของตัวเอง", "ตัวนับรีเซ็ตเฉพาะเมื่อ primary รีสตาร์ท", "race condition ภายในตัวนับที่ใช้ร่วมกัน"],
  },
  "node-09-child-processes-quiz": {
    title: "ทดสอบ: Child Processes",
    instructions: "คุณต้องรัน `ffmpeg` กับชื่อไฟล์ที่ผู้ใช้ส่งมา วิธีที่ปลอดภัยที่สุดคืออะไร",
    explanation: "อาร์เรย์ของอาร์กิวเมนต์ข้ามการ parse ของเชลล์ ตัวอักษรพิเศษในชื่อจึงเป็นแค่ข้อมูล `exec` รันเชลล์ และการต่อสตริงเป็นคำสั่งคือที่มาของ injection",
    options: ["`exec(\"ffmpeg -i \" + name)` เพราะ exec จัดการ quoting ให้", "`spawn(\"ffmpeg\", [\"-i\", name])` ที่ส่งอาร์กิวเมนต์โดยไม่ผ่านเชลล์", "`exec` หลังลบช่องว่างออกจากชื่อ", "`fork(\"ffmpeg\")`"],
  },
  "node-10-async-programming-quiz": {
    title: "ทดสอบ: Async Programming",
    instructions: "คุณต้องเรียก API ที่ช้า 3 ครั้งสำหรับ id ที่เป็นอิสระต่อกัน และอยากให้เวลารวมใกล้เคียงการเรียกครั้งเดียว ควรทำอย่างไร",
    explanation: "Promise.all เริ่มทุกการเรียกทันทีและรอพร้อมกัน เวลารอจึงซ้อนกัน ลูป for-await รอแต่ละการเรียกให้จบก่อนเริ่มครั้งถัดไป",
    options: ["`for (const id of ids) await call(id)`", "`await Promise.all(ids.map(call))`", "ห่อแต่ละการเรียกด้วย `setTimeout(..., 0)`", "ใช้ `await` เฉพาะการเรียกสุดท้าย"],
  },
  "node-10-async-programming-predict": {
    title: "ทาย: Async Programming",
    instructions: PREDICT,
    explanation: "การ await a แล้ว b ทำให้รันตามลำดับ ใน Promise.all ทั้งสองเริ่มทันที c และ d จึงเริ่มพร้อมกัน และตัวที่สั้นกว่า (d) จบก่อน",
  },
  "node-11-callbacks-promises-async-await-quiz": {
    title: "ทดสอบ: Callbacks, Promises และ Async/Await",
    instructions: "ฟังก์ชัน `async` คืนอะไรเมื่อตัวฟังก์ชัน throw error",
    explanation: "ฟังก์ชัน async ไม่เคย throw แบบซิงโครนัส สิ่งที่ถูก throw ข้างในกลายเป็นการ reject ของ promise ที่คืน ผู้เรียกจึงต้อง `await` ใน try/catch หรือเพิ่ม `.catch`",
    options: ["throw error แบบซิงโครนัสไปยังผู้เรียก", "promise ที่ถูก reject ด้วย error นั้น", "`undefined`", "promise ที่ไม่มีวันเสร็จสิ้น"],
  },
  "node-11-callbacks-promises-async-await-lab": {
    title: "เขียน promisify",
    instructions: "เขียน `promisify(fn)` โดย `fn` รับอาร์กิวเมนต์ใด ๆ ตามด้วย callback แบบ error-first `(err, value)` `promisify(fn)` ต้องคืนฟังก์ชันใหม่ที่รับอาร์กิวเมนต์เดียวกัน (ไม่มี callback) และคืน Promise ที่ resolve ด้วย `value` หรือ reject ด้วย `err`",
    hint: "คืนฟังก์ชันแบบ arrow ที่ใช้ rest args สร้าง `new Promise` แล้วเรียก `fn(...args, callback)` โดย callback เรียก `reject` หรือ `resolve`",
  },
  "node-12-streams-buffers-quiz": {
    title: "ทดสอบ: Streams และ Buffers",
    instructions: "เซิร์ฟเวอร์ต้องส่งไฟล์ 4 GB ให้ไคลเอนต์ วิธีที่ถูกต้องคืออะไร",
    explanation: "การสตรีมทำให้หน่วยความจำคงที่และเคารพ backpressure จากไคลเอนต์ที่ช้า การอ่านทั้งไฟล์ต้องใช้หน่วยความจำ 4 GB ต่อหนึ่งคำขอ",
    options: ["`fs.readFileSync` แล้ว `res.end(data)`", "`await fs.promises.readFile` แล้ว `res.send(data)`", "`pipeline(fs.createReadStream(path), res, cb)`", "แบ่งไฟล์เป็น 4 ชิ้นแล้วส่งด้วย `setTimeout`"],
  },
  "node-12-streams-buffers-predict": {
    title: "ทาย: Streams และ Buffers",
    instructions: PREDICT,
    explanation: "'é' ใช้สองไบต์ใน UTF-8 (c3 a9) Buffer จึงมี 6 ไบต์ ขณะที่สตริงมี 5 ตัวอักษร Concat ต่อลำดับไบต์เข้าด้วยกัน",
  },
  "node-13-readable-writable-duplex-streams-quiz": {
    title: "ทดสอบ: Readable, Writable และ Duplex Streams",
    instructions: "สตรีมชนิดไหนเหมาะกับ \"รับไบต์ CSV ที่อัปโหลดเข้ามา แล้วส่งแถวที่ parse แล้วออกไป\"",
    explanation: "Transform คือ Duplex stream ที่ฝั่งอ่านได้มาจากสิ่งที่เขียนเข้าฝั่งเขียน ซึ่งตรงกับการ parse ไปพร้อมกันพอดี",
    options: ["Readable", "Writable", "Transform", "Buffer ธรรมดา"],
  },
  "node-13-readable-writable-duplex-streams-lab": {
    title: "แบ่งชังก์เป็นบรรทัด",
    instructions: "ชังก์ของสตรีมข้อความอาจจบกลางบรรทัด เขียน `createLineSplitter()` ที่คืนออบเจ็กต์ซึ่งมี:\n\n- `push(chunk)` คืนอาร์เรย์ของบรรทัด **ที่สมบูรณ์** ที่พบจนถึงตอนนี้ (ไม่รวมอักขระขึ้นบรรทัดใหม่) และจำส่วนท้ายที่ยังไม่จบไว้\n- `end()` คืน `[]` หรือ `[tail]` ถ้ายังเหลือบรรทัดสุดท้ายที่ไม่จบ",
    hint: "เก็บสตริง `rest` ไว้ ตอน push ให้ใช้ `(rest + chunk).split('\\n')` โดยสมาชิกตัวสุดท้ายคือ `rest` ใหม่ และทุกตัวก่อนหน้าคือบรรทัดที่สมบูรณ์",
  },
  "node-14-eventemitter-quiz": {
    title: "ทดสอบ: EventEmitter",
    instructions: "เรียก `emitter.emit('error', new Error('x'))` โดยไม่มีใครฟัง `'error'` เกิดอะไรขึ้น",
    explanation: "`error` เป็นกรณีพิเศษ ถ้าไม่มี listener EventEmitter จะ throw error เพราะการทิ้งความล้มเหลวเงียบ ๆ จะซ่อนบั๊ก",
    options: ["ไม่เกิดอะไร event ถูกละไว้", "error ถูก log และการทำงานดำเนินต่อ", "error ถูก throw และถ้าไม่มีใครจับก็ทำให้โปรเซสล้ม", "error ถูกเก็บในคิวจนกว่าจะมี listener"],
  },
  "node-14-eventemitter-predict": {
    title: "ทาย: EventEmitter",
    instructions: PREDICT,
    explanation: "emit รัน listener แบบซิงโครนัส ผลลัพธ์จึงอยู่ระหว่าง \"before\" และ \"after\" emit ครั้งที่สองพบเพียง listener ถาวร เพราะ listener แบบ once ลบตัวเองออกไปแล้ว",
  },
  "node-14-eventemitter-lab": {
    title: "สร้าง EventEmitter ขนาดเล็ก",
    instructions: "implement คลาส `Emitter` ที่มี `on(name, fn)`, `once(name, fn)`, `off(name, fn)` และ `emit(name, ...args)` โดย `on`, `once` และ `off` คืน `this` ส่วน `emit` เรียก listener ตามลำดับที่เพิ่ม และคืน `true` ถ้ามี listener รันอย่างน้อยหนึ่งตัว มิฉะนั้นคืน `false` listener แบบ `once` รันได้อย่างมากหนึ่งครั้ง",
    hint: "เก็บ listener ใน Map จากชื่อไปยังอาร์เรย์ สำหรับ `once` ให้ลงทะเบียน wrapper ที่เรียก `off` กับตัวมันเองก่อน แล้วค่อยเรียกฟังก์ชันของคุณ และใน `emit` ให้วนซ้ำบนสำเนาของอาร์เรย์",
  },
  "node-15-node-js-modules-quiz": {
    title: "ทดสอบ: Node.js Modules",
    instructions: "ในไฟล์ CommonJS คุณเขียน `exports = { add }` และอีกไฟล์ทำ `require('./that')` ได้อะไรกลับมา",
    explanation: "`exports` เป็นตัวแปรโลคัลที่เริ่มต้นเป็นการอ้างอิงถึง `module.exports` การกำหนดค่าใหม่ทำให้ลิงก์นั้นขาด ให้ใช้ `module.exports = ...` หรือเพิ่มพร็อพเพอร์ตีด้วย `exports.add = ...`",
    options: ["ออบเจ็กต์ที่มี `add`", "ออบเจ็กต์ว่าง เพราะ `require` คืน `module.exports` ซึ่ง `exports =` ไม่ได้เปลี่ยน", "`undefined`", "เกิด SyntaxError"],
  },
  "node-15-node-js-modules-predict": {
    title: "ทาย: Node.js Modules",
    instructions: PREDICT,
    explanation: "ตอนแรก exports และ module.exports เป็นออบเจ็กต์เดียวกัน การตั้ง exports.a จึงเปลี่ยนมัน จากนั้น module.exports ถูกแทนที่ด้วยออบเจ็กต์ใหม่ module.exports.a จึงเป็น undefined ส่วนออบเจ็กต์ exports เดิมยังมี a",
  },
  "node-16-commonjs-vs-es-modules-quiz": {
    title: "ทดสอบ: CommonJS เทียบกับ ES Modules",
    instructions: "ในไฟล์ ES module คุณใช้ `__dirname` แล้วได้ ReferenceError วิธีแก้สมัยใหม่คืออะไร",
    explanation: "ES module ไม่ได้ตัวแปรที่ห่อมาจาก CommonJS `import.meta.dirname` มีใน Node รุ่นปัจจุบัน และ `fileURLToPath(import.meta.url)` ใช้ได้ทุกที่",
    options: ["เพิ่ม `const __dirname = require('path')`", "ใช้ `import.meta.dirname` (หรือหาจาก `import.meta.url`)", "เปลี่ยนชื่อไฟล์เป็น `.cjs` และคง `import` แบบ ES ไว้", "ห่อไฟล์ด้วยฟังก์ชัน"],
  },
};
