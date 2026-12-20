// Thai translation of the inno-skills v3.6.3 API + UI rule templates, shown as a reference page
// by the "code-rules-api-ui" lesson in seeders/secinsight-api-layers.ts. Rule text is kept as written in the source.
export const codeRulesHtml = `<span class="rp-badge">✿ SecInsight · inno-skills v3.6.3 ✿</span>
<p class="rp-title">กฎโค้ดฝั่ง API และ UI</p>
<p class="rp-lead">แล็บนี้รวมกฎโค้ดที่ hub ส่งให้ repo ฝั่ง API (backend: Express + Sequelize) และฝั่ง UI (frontend: Nuxt 3 + Vue 3) ในเวอร์ชัน v3.6.3 รวม 25 ไฟล์ แปลเป็นภาษาไทยทีละข้อ ส่วนชื่อในโค้ด ชื่อไฟล์ และคำสั่งยังเป็นภาษาอังกฤษตามต้นฉบับ ชุดใช้ร่วม 6 ไฟล์และไฟล์ Nitro 1 ไฟล์ของชุดเดียวกันยังไม่รวมในหน้านี้</p>
<div class="rp-chips">
<span class="rp-chip">12 ไฟล์ · API</span><span class="rp-chip">13 ไฟล์ · UI</span><span class="rp-chip">v3.6.3</span>
</div>
<nav class="rp-jump" aria-label="ไปที่หัวข้อ"><a href="#g-api">กฎฝั่ง API</a><a href="#g-ui">กฎฝั่ง UI</a></nav>
<div class="rp-head"><span class="rp-num">!</span><h2 id="before">ควรรู้ก่อนอ่าน</h2></div>
<ul>
<li><b>นี่คือต้นแบบ (template) ไม่ใช่ไฟล์ใน repo จริง</b> — <code>/inno-skills:project-setup</code> copy ไฟล์เหล่านี้เข้า <code>&lt;repo&gt;/.claude/rules/</code> ครั้งเดียว แล้ว repo เป็นเจ้าของสำเนานั้น release ถัดไปไม่เขียนทับ ไฟล์ใน repo ของคุณจึงอาจต่างจากหน้านี้</li>
<li><b>repo ฝั่ง API ได้</b> ชุด API + ชุดใช้ร่วม · <b>repo ฝั่ง UI ได้</b> ชุด UI + ชุดใช้ร่วม</li>
<li><b>repo Nuxt ที่ตั้ง <code>serverTier: "nitro-layered"</code> ได้</b> ชุดของ stack ตัวเอง + ชุด API (ยกเว้น <code>controller-pattern</code> และ <code>middleware-pattern</code>) + ไฟล์ Nitro + ชุดใช้ร่วม</li>
<li><b>บรรทัด "เขียนสำหรับ"</b> บอกเวอร์ชันที่กฎอ้างอิงกับเดือนที่เขียน (2026-12) ส่วน "ตรวจเทียบกับ" บอกเอกสารทางการที่ใช้ตรวจ เมื่ออัปเกรดเวอร์ชัน หรือเอกสารทางการขัดกับกฎ ให้ยกเรื่องขึ้นมาและแก้ไฟล์กฎ ห้ามทำตามฝั่งใดฝั่งหนึ่งเงียบ ๆ</li>
<li><span class="rp-tag rp-doc">ทีมเลือก</span> คือจุดที่ทีมตั้งใจทำต่างจากคำแนะนำทางการ · <span class="rp-tag rp-warn">ต้องเติมเอง</span> คือช่องที่แต่ละ repo ต้องกรอกข้อมูลของตัวเอง</li>
</ul>
<p class="rp-foot">ที่มา: <code>secplayground/inno-system-doc</code> tag <code>v3.6.3</code> (commit <code>6d5d698</code>) โฟลเดอร์ <code>plugins/inno-skills/templates/rules/</code> · อ่านเมื่อ 18 ธ.ค. 2026</p>
<div class="rp-head"><span class="rp-num">A</span><h2 id="g-api">กฎฝั่ง API</h2><span class="rp-tag rp-doc">API · BACKEND</span><span class="rp-tag rp-ok">12 ไฟล์</span></div>
<p>12 ไฟล์ในชุด <code>backend</code> สำหรับ repo ที่เป็น Express + Sequelize + MySQL เรียงตามทางไหลของ request: Routes → Controller → UseCase → Service → Repository → Model แล้วตามด้วยเรื่องที่ใช้ข้ามชั้น</p>
<details class="rp-card" id="api-patterns">
<summary><b>รูปแบบ API</b> <code>backend/api-patterns-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>src/**</code> <code>server/**</code></p>
<p class="rp-cap">เขียนสำหรับ Express 5.2 · 2026-12</p>
<h4>Response ที่ส่งกลับ</h4>
<ul>
<li>ทุก response ที่สำเร็จมีรูป <code>{ status: 'success', result: { data } }</code> และส่งผ่าน <code>sendSuccess</code></li>
<li>status code ต้องตรงกับผลลัพธ์ตามความหมายของ HTTP (ใช้ค่าคงที่ <code>HTTP_STATUS</code>) กฎนี้ไม่ได้กำหนดตารางจับคู่ตายตัว</li>
<li>ผลลัพธ์ว่างคืน 200 พร้อม rows ว่าง ห้ามคืน 404</li>
<li><code>createdAt</code> / <code>updatedAt</code> ใส่หรือไม่ก็ได้ ใส่เมื่อ response ต้องใช้</li>
<li>ห้ามมี id ภายในอยู่ในข้อความ error</li>
<li>pagination อยู่ที่ <code>result.data.pagination</code> เป็น <code>IPaginationResult</code>: <code>{ totalItems, itemsPerPage, totalPages, currentPage }</code> ใช้ <code>itemsPerPage</code> ไม่ใช่ <code>limit</code> และใช้ <code>currentPage</code> ไม่ใช่ <code>page</code></li>
<li>option <code>pagination</code> ของ <code>sendSuccess</code> เป็นของเก่า ห้ามใช้ในโค้ดใหม่</li>
<li>list แบบ keyset (เลื่อนดูต่อไปเรื่อย ๆ) คืน <code>result.data = { rows, nextCursor }</code> และ <code>nextCursor</code> เป็น <code>null</code> ที่หน้าสุดท้าย</li>
</ul>
<h4>Route</h4>
<ul>
<li>ทุก route mount ใต้ <code>/api/v1/&lt;prefix&gt;</code> จะอยู่นอก <code>/api</code> แบบไม่มีเวอร์ชันได้เฉพาะเมื่อตัดสินใจเป็นสัญญาสาธารณะโดยเจตนา และต้องอยู่ในตาราง mount ของ repo</li>
<li>prefix สาธารณะ: ไม่มี auth middleware</li>
<li>prefix ที่ต้อง login: ใส่ <code>authMiddleware</code> ที่จุด mount ของ router ไม่ใส่ทีละ route</li>
<li>prefix ที่จำกัด role: ใส่ <code>authMiddleware</code> + <code>requireRole(...)</code> ที่จุด mount ของ router</li>
<li>prefix ที่เครื่องเป็นผู้เรียก (API key, cron): ไม่มี middleware ที่จุด mount และติด guard ทีละ route</li>
<li>ชื่อ role มาจากค่าคงที่ role ของ repo ห้ามเขียนเป็น string ตรง ๆ</li>
<li>หนึ่ง controller ต่อหนึ่ง prefix ถ้ามี prefix ใหม่ต้องมี controller ใหม่</li>
<li>ไฟล์ route ชื่อ <code>&lt;domain&gt;.routes.ts</code> และ param ใช้ <code>:&lt;entity&gt;Id</code> ห้ามใช้ <code>:id</code></li>
<li>route ที่ไม่มีเวอร์ชันยังต้องมีการป้องกัน: rate limit ระดับแอปยังทำงาน</li>
<li>ห้ามเดาว่ามี <code>/api/v1/health</code> ให้อ่านตาราง mount</li>
<li>Tier 1: ต้องมี health-check endpoint ที่ไม่ต้อง login มี rate limit และคืนแค่สถานะ (ไม่มีเวอร์ชัน stack trace หรือรายละเอียด dependency)</li>
</ul>
<h4>รูปแบบ endpoint</h4>
<ul>
<li>Options: <code>GET /api/v1/commons/&lt;entity&gt;-options</code> → <code>CommonController</code> → <code>Get&lt;Entity&gt;OptionsUseCase</code> → <code>{ rows: [{ id, name }] }</code> ไม่แบ่งหน้า</li>
<li>List แบบแบ่งหน้า: <code>GET /api/v1/&lt;entity&gt;</code> → <code>&lt;Entity&gt;Controller</code> → <code>GetAll&lt;Entity&gt;UseCase</code> → query สองจังหวะใน repository (ids + count แล้วค่อย rows) และ query param ใช้ <code>z.coerce</code></li>
<li>Admin: <code>/api/v1/admin/&lt;entity&gt;[/:&lt;entity&gt;Id]</code> → <code>AdminController</code> โดยใส่ <code>authMiddleware</code> + <code>requireRole(ADMIN)</code> ที่จุด mount</li>
</ul>
<p class="rp-cap"><span class="rp-tag rp-warn">ต้องเติมเอง</span> ตาราง "This repo's mounts" ของ repo: Prefix · Guard · Controller · Roles</p>
</details>
<details class="rp-card" id="controller-pattern">
<summary><b>ชั้น Controller</b> <code>backend/controller-pattern-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>src/**</code></p>
<p class="rp-cap">เขียนสำหรับ Express 5.2 · 2026-12</p>
<h4>ลำดับใน method (ห้ามเขียน comment บอกขั้นตอนในโค้ด)</h4>
<ol>
<li>อ่านข้อมูล auth จาก <code>req.user</code> (<code>actorId</code> ...)</li>
<li>destructure <code>req.body</code> / <code>req.query</code> / <code>req.params</code> ห้ามส่ง object ดิบเข้า Zod</li>
<li><code>S&lt;Action&gt;&lt;Entity&gt;Request.safeParse({ named fields })</code></li>
<li>parse ไม่ผ่าน → throw <code>ValidationError</code> พร้อมเหตุผลของ issue แรก</li>
<li><code>new UseCase(services)</code></li>
<li><code>await useCase.execute(payload.data)</code></li>
<li><code>sendSuccess()</code> / <code>sendNoContent()</code> พร้อม status code ที่ตรงกับผลลัพธ์</li>
</ol>
<h4>กฎ</h4>
<ul>
<li>ไม่มี business logic</li>
<li>method เป็น arrow function บน class property</li>
<li>ทุก method และ property ประกาศ <code>public</code> หรือ <code>private</code> เสมอ ห้ามปล่อยเป็นค่า default (<code>protected</code> ใช้ได้เฉพาะใน <code>src/abstracts/*</code>)</li>
<li>error ต้องไปถึง <code>errorHandler</code>: Express 5 → throw ไม่ต้อง try/catch · Express 4 → try/catch แล้ว <code>next(error)</code> โดย <code>errorHandler</code> เป็นคนจัดรูป response</li>
<li>ไม่ log ตอนสำเร็จ (UseCase เป็นคน log)</li>
<li>มี docblock ทุก method: <code>@route</code> <code>@param</code> <code>@returns</code> <code>@throws</code></li>
<li>ไฟล์ route อยู่ที่ <code>src/routes/v1/&lt;domain&gt;.routes.ts</code></li>
<li>route param ใช้ <code>:&lt;entity&gt;Id</code> ห้ามใช้ <code>:id</code></li>
<li>หนึ่ง controller ต่อหนึ่ง route prefix</li>
<li>UseCase คืน <code>I&lt;Action&gt;&lt;Entity&gt;Response</code> จาก <code>src/interfaces/&lt;domain&gt;/</code> (ผ่าน barrel)</li>
<li>type ของ payload ห้ามอยู่ใน <code>src/interfaces/</code> ให้อยู่ใน <code>src/schema/payloads/</code></li>
</ul>
</details>
<details class="rp-card" id="usecase-pattern">
<summary><b>ชั้น UseCase</b> <code>backend/usecase-pattern-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>src/**</code> <code>server/**</code></p>
<h4>ลำดับใน execute(request) (ห้ามเขียน comment บอกขั้นตอนในโค้ด)</h4>
<ol>
<li>destructure request แล้วตัดฟิลด์ actor ที่มีออก (<code>actorId</code>, <code>actorOrganizationId</code>, <code>actorTeamId</code>, <code>actorRoleId</code>) ก่อนสร้าง service payload</li>
<li>ดึง actor จากฐานข้อมูลใหม่ (<code>existsActor</code>)</li>
<li>ตรวจรหัสผ่าน: เฉพาะงานที่ทำลายข้อมูล</li>
<li>ดึงเป้าหมายจากฐานข้อมูลใหม่ (<code>exists*</code>) แล้วเช็กในบรรทัดถัดไป</li>
<li>ตรวจสิทธิ์จากค่าในฐานข้อมูลเท่านั้น ห้ามเชื่อ JWT claim</li>
<li>งานหลัก: เรียกแต่ละ Service ที่ flow ต้องใช้ (external กับ internal แยกกัน) แล้วประมวลผลที่นี่ ใช้ <code>runTransaction</code> เมื่อการเขียนฐานข้อมูลต้องสำเร็จพร้อมกัน (ห้ามเรียกภายนอกข้างใน)</li>
<li>ผลข้างเคียงภายนอก (email, webhook) ทำหลังเขียนฐานข้อมูลสำเร็จ</li>
<li><code>this.logger.info</code> log ความสำเร็จ โดยใส่ <code>actorId</code> ใน metadata</li>
<li>คืน type <code>I*Response</code></li>
</ol>
<h4>ขั้นที่ใช้ตามประเภทงาน</h4>
<div class="rp-scroll">
<table>
<thead><tr><th>ขั้น</th><th>อ่านแบบสาธารณะ</th><th>อ่านแบบ login</th><th>สร้าง</th><th>แก้ไข</th><th>ทำลาย</th></tr></thead>
<tbody>
<tr><td>1 ตัดฟิลด์ actor</td><td>เมื่อมี</td><td>เมื่อมี</td><td>เมื่อมี</td><td>เมื่อมี</td><td>เมื่อมี</td></tr>
<tr><td>2 ดึง actor</td><td>—</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr>
<tr><td>3 รหัสผ่าน</td><td>—</td><td>—</td><td>—</td><td>—</td><td>✓</td></tr>
<tr><td>4 ดึงเป้าหมาย</td><td>ตามต้องการ</td><td>ตามต้องการ</td><td>✓ (FK)</td><td>✓</td><td>✓</td></tr>
<tr><td>5 ตรวจสิทธิ์</td><td>—</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr>
<tr><td>7 ผลข้างเคียงภายนอก</td><td>—</td><td>—</td><td>ตามต้องการ</td><td>ตามต้องการ</td><td>ตามต้องการ</td></tr>
<tr><td>6, 8, 9</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr>
</tbody>
</table>
</div>
<ul>
<li>อ่านแบบสาธารณะ = route สาธารณะที่ไม่มี auth จึงไม่มี actor และไม่ใช้ขั้น 2 กับ 5</li>
<li>อ่านแบบ login = การอ่านใด ๆ ที่อยู่หลัง auth แม้ทุกคนที่ login จะได้คำตอบเหมือนกัน ต้องดึง actor ใหม่ (ต้องมีอยู่ และองค์กรต้องตรง) และตรวจสิทธิ์จากค่าในฐานข้อมูล</li>
</ul>
<h4>ด่านรหัสผ่าน (ขั้น 3)</h4>
<ul>
<li>ใช้กับ: ลบ entity ใด ๆ · รีเซ็ตรหัสผ่านหรือ MFA ของผู้ใช้อื่น · เปลี่ยนรหัสผ่านของตัวเอง</li>
<li>ห้ามใช้กับการอ่าน</li>
</ul>
<h4>กฎ</h4>
<ul>
<li>เรียก Service เท่านั้น ห้ามเรียก Repository</li>
<li>business logic ส่วนใหญ่อยู่ที่นี่ flow ที่ต้องใช้ทั้ง API ภายนอกและฐานข้อมูล ให้เรียก external Service แล้วเรียก internal Service แล้วค่อยประมวลผล ห้ามมี Service method เดียวที่ทำทั้งสองอย่าง</li>
<li>การประสานงานข้ามหลาย Service อยู่ที่นี่</li>
<li>UseCase เท่านั้นที่เปิด transaction (<code>runTransaction</code>) ดู <code>transactions-project.md</code></li>
<li>หนึ่ง UseCase ต่อหนึ่ง endpoint ไม่มีโค้ด UseCase ที่ใช้ร่วมกัน</li>
<li>logic ของ domain เดียวกันที่ซ้ำใน UseCase ตัวที่ 3 ให้ย้ายเข้า Service ของ domain นั้นเป็น method เดียว แล้วให้ UseCase เรียกใช้ (กฎข้อสาม)</li>
<li>payload ที่มีมากกว่า 2 ฟิลด์ ให้ตั้งเป็น const ที่มีชื่อก่อนเรียก</li>
<li>ปล่อย error ไหลขึ้นไป ห้าม try/catch เพื่อแปลง error</li>
<li>endpoint แบบ options เรียก <code>get&lt;Entity&gt;Options</code> ห้ามเรียก method แบบแบ่งหน้า</li>
<li>มี docblock ทุก method รวมถึง method ที่ส่งต่อแค่บรรทัดเดียว</li>
<li>ทุก method และ property ประกาศ <code>public</code> หรือ <code>private</code> เสมอ (<code>protected</code> ใช้ได้เฉพาะใน <code>src/abstracts/*</code>)</li>
</ul>
</details>
<details class="rp-card" id="service-pattern">
<summary><b>ชั้น Service</b> <code>backend/service-pattern-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>src/**</code> <code>server/**</code></p>
<p class="rp-cap">เขียนสำหรับ axios 1.18 · 2026-12</p>
<h4>Service สองแบบ ห้ามปนกันใน class เดียว</h4>
<ul>
<li>Internal Service: เรียก Repository เท่านั้น ห้ามใช้ ORM ตรง</li>
<li>External Service: เรียก API ภายนอกหนึ่งตัวผ่าน axios client class ใน <code>src/helper/external/</code> (ห้ามใช้ <code>fetch</code>) เก็บแค่ path ของ endpoint ไม่มี Repository และไม่มี try/catch</li>
<li>ห้ามมี Service method เดียวที่เรียกทั้ง API ภายนอกและ Repository ให้ UseCase เรียกแต่ละ Service แล้วประมวลผลเอง</li>
</ul>
<h4>กฎ</h4>
<ul>
<li>ค่าเริ่มต้นคือ Service ไม่มี business logic ทำแค่อ่าน เขียน หรือเรียก การตัดสินใจและการประมวลผลอยู่ใน UseCase</li>
<li>กฎข้อสาม: เมื่อ UseCase ตัวที่ 3 ทำ logic เดียวกันบน entity ของ Service นี้ ให้ย้ายเข้ามาเป็น method เดียวที่ตั้งชื่อตามงานธุรกิจ โดยใช้ได้แค่ Repository ของ Service นี้: ไม่เรียก Service อื่น ไม่เรียกภายนอก ไม่ตรวจสิทธิ์ ไม่มีฟิลด์ actor</li>
<li>ไม่เปิด transaction เอง method ที่เขียนรับ <code>transaction?</code> แล้วส่งต่อ ส่วน method ที่เขียนหลายแถวรับ <code>transaction: Transaction</code> แบบบังคับ</li>
<li>constructor รับ constructor ของ Repository + <code>runTransaction</code> + config ห้ามรับ Service อื่น (การประสานอยู่ใน UseCase)</li>
<li>property repository แบบ private ตั้งชื่อเป็น PascalCase (<code>this.UserRepository</code>)</li>
<li>payload type <code>T*Payload</code> มาจาก <code>src/schema/payloads/services/</code> และไม่มีฟิลด์ actor</li>
<li>payload ที่มีมากกว่า 2 ฟิลด์ ให้ตั้งเป็น const ที่มีชื่อก่อนเรียก Repository</li>
<li>ห้ามเรียกภายนอกใน transaction</li>
<li>อ่าน env ได้เฉพาะใน <code>src/config/&lt;provider&gt;.ts</code> ห้ามใช้ <code>process.env</code> ที่นี่</li>
<li>ปล่อย error ไหลขึ้นไป ห้าม catch แล้ว throw ใหม่</li>
<li>ชื่อ method และค่าที่คืน: ตาม <code>naming-core-project.md</code></li>
<li>ทุก method และ property ประกาศ <code>public</code> หรือ <code>private</code> เสมอ (<code>protected</code> ใช้ได้เฉพาะใน <code>src/abstracts/*</code>)</li>
</ul>
<h4>ก่อนเพิ่ม method ใหม่</h4>
<ol>
<li>ไล่ดู method ที่มีอยู่ของ entity นั้น (Service ก่อน แล้วค่อย Repository)</li>
<li>เช็กแต่ละตัว: signature, ฟิลด์ใน payload, รูปของค่าที่คืน</li>
<li>เสนอใช้ของเดิมก่อน สร้างใหม่เป็นทางสุดท้าย</li>
<li>ใช้ของเดิมได้เฉพาะเมื่อไม่ต้องส่งค่าหลอกและไม่ทิ้งฟิลด์ที่คืนมา ไม่อย่างนั้นให้เพิ่ม method เฉพาะ</li>
</ol>
<ul>
<li>ห้ามขยาย payload ด้วยฟิลด์ optional ของผู้เรียกรายเดียว ให้แยก method</li>
<li>ห้ามทำ method ยักษ์ที่ทำทุกอย่าง SQL ที่ใช้ร่วมให้เป็น private helper ใน repository</li>
</ul>
</details>
<details class="rp-card" id="repository-pattern">
<summary><b>ชั้น Repository</b> <code>backend/repository-pattern-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>src/**</code> <code>server/**</code></p>
<p class="rp-cap">เขียนสำหรับ Sequelize 6.37 · 2026-12</p>
<h4>กฎ</h4>
<ul>
<li>เป็นชั้นเดียวที่แตะฐานข้อมูล (Sequelize)</li>
<li>model มาจาก registry (<code>src/models/index.ts</code>)</li>
<li>payload type <code>T*Payload</code> มาจาก <code>src/schema/payloads/repositories/</code></li>
<li>type ที่คืนคือ schema interface ของ model (<code>src/schema/models/&lt;X&gt;Schema.ts</code>) ห้ามคืน model class ผู้เรียกเห็นแค่ฟิลด์ ไม่เห็น <code>.save()</code> / <code>.update()</code> / <code>.destroy()</code></li>
<li>ไม่มี business logic ทำแค่เข้าถึงข้อมูลและสร้าง query</li>
<li>ทุก method ประกาศ <code>public</code> หรือ <code>private</code> เสมอ</li>
<li><code>transaction?: Transaction</code> เป็นพารามิเตอร์ตัวสุดท้ายของทุก method ที่เขียน</li>
<li>Logger: <code>private readonly logger = Logger.child({ component: '&lt;X&gt;Repository' })</code> ห้ามเป็น const ระดับ module และใช้ <code>logger.debug</code> เท่านั้น</li>
<li>แบ่งหน้าด้วย <code>paginateRaw</code> / <code>getAllAndCountPaginate</code> (<code>~/utils/Pagination</code>)</li>
<li>query แบบ parameterized เท่านั้น (ผ่าน ORM หรือ <code>:replacements</code>) ห้ามต่อ input เข้า SQL</li>
<li>ค่าที่คืน: <code>find&lt;X&gt;By&lt;Key&gt;</code> → <code>X | null</code> · <code>getAll*</code> / <code>get*Options</code> → ไม่เป็น null คืน <code>[]</code> เมื่อว่าง · create → record · update / delete → จำนวนแถวที่โดน</li>
</ul>
<h4>SQL ที่ใช้ร่วม</h4>
<ul>
<li>ใช้ใน repository นี้ที่เดียว → private method ใน class นี้</li>
<li>ชิ้น query ทั่วไป (where ช่วงวันที่, pagination) → <code>src/utils/</code></li>
<li>ชิ้น query ของ domain ที่หลาย repository ใช้ → <code>src/helper/internal/</code></li>
<li>utils และ helper แค่สร้างชิ้น query มีแค่ repository ที่รัน query</li>
</ul>
<h4>ห้ามอยู่ใน repository (UseCase เป็นเจ้าของ)</h4>
<ul>
<li>short-circuit เมื่อ input ว่าง (<code>if (keys.length === 0) return []</code>)</li>
<li>เช็กว่ามีข้อมูลอยู่ก่อน update / delete</li>
<li>ตรวจสิทธิ์ ความเป็นเจ้าของ หรือ tenancy</li>
<li>เติมค่า default ให้ฟิลด์ payload ที่ขาด (request schema เป็นคนเติม)</li>
<li>ให้เขียนสัญญากับผู้เรียกไว้ใน docblock แทน</li>
</ul>
</details>
<details class="rp-card" id="model-pattern">
<summary><b>ชั้น Model, migration และ seed</b> <code>backend/model-pattern-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>src/**</code> <code>server/**</code></p>
<p class="rp-cap">เขียนสำหรับ Sequelize 6.37, sequelize-cli 6.6, MySQL (mysql2 3.15) · 2026-12</p>
<h4>กฎ</h4>
<ul>
<li>นิยาม schema อย่างเดียว ไม่มี business logic</li>
<li>ไฟล์ <code>src/models/&lt;Entity&gt;Model.ts</code>, class <code>&lt;Entity&gt;Model</code>, key ใน registry <code>&lt;Entity&gt;Model</code></li>
<li><code>initModel</code> ส่ง <code>modelName: '&lt;Entity&gt;'</code> เพื่อให้ชื่อ default ของ Sequelize (foreign key, alias ของ include) ไม่เปลี่ยนตาม suffix</li>
<li>extends <code>Model</code> และ implements <code>&lt;Entity&gt;Schema</code> จาก <code>src/schema/models/</code></li>
<li>ฟิลด์ใช้ <code>declare</code> เท่านั้น ห้ามเป็น class field หรือมีค่าเริ่มต้น (จะบัง getter ของ Sequelize)</li>
<li>static method <code>initModel(sequelize)</code> และ <code>associateModel(models)</code> ประกาศเป็น <code>public</code></li>
<li>ทุก column map <code>field: 'snake_case'</code></li>
<li>ตั้งค่าตาราง: <code>tableName</code>, <code>timestamps: true</code>, <code>underscored: true</code></li>
<li>ลงทะเบียนใน <code>src/models/index.ts</code> ตอนเริ่มระบบรัน <code>initModel</code> ทุก model ก่อน แล้วจึงรัน <code>associateModel</code> ทุก model</li>
<li>model associate ได้เฉพาะกับ model ในชุดเดียวกัน ถ้าไม่มีเป้าหมายต้อง throw ตอนเริ่มระบบ ห้ามข้ามเงียบ ๆ (ห้ามใช้ <code>if (models.X)</code>)</li>
<li>repo ที่มีหลาย connection: ลงทะเบียนในชุดของ connection นั้น และ repository import จาก registry ที่ตรงกัน</li>
</ul>
<h4>Model ของตารางในฐานข้อมูลที่แอปอื่นเป็นเจ้าของ (ข้อยกเว้นแคบ)</h4>
<ul>
<li><code>timestamps: false</code> ไม่ใส่ <code>underscored</code> และทุก column มี <code>field</code> ระบุชัด</li>
<li>ยกเว้นแค่การตั้งค่าตาราง กฎอื่นยังใช้ทั้งหมด</li>
<li>ตารางที่ repo นี้เป็นเจ้าของห้ามใช้ข้อยกเว้นนี้</li>
<li>repo นี้ไม่เขียน migration หรือ seeder ให้ตารางในฐานข้อมูลของแอปอื่น</li>
</ul>
<p class="rp-cap"><span class="rp-tag rp-warn">ต้องเติมเอง</span> รายชื่อ model ของฐานข้อมูลแอปอื่นใน repo นี้ (หรือเขียน "none")</p>
<h4>Migration (<code>src/sequelize/migrations/</code> ใช้ <code>.cjs</code> เท่านั้น ห้าม <code>.ts</code> หรือ ESM)</h4>
<ul>
<li>สร้างด้วย script <code>db:migrate:create</code> (<code>--name &lt;kebab-name&gt;</code>)</li>
<li>มีทั้ง <code>up()</code> และ <code>down()</code> ถ้า <code>down()</code> ทำข้อมูลหายต้องเขียน comment บอก</li>
<li>ต้องเข้ากันได้ย้อนหลังหนึ่ง release: expand → migrate → contract ห้าม rename หรือ drop column ที่ release ที่กำลังรันยังอ่านอยู่</li>
<li>PR ต้องระบุวิธี rollback ในหัวข้อ Rollback plan</li>
<li>backfill ต้องรันซ้ำได้ผลเดิม: กันด้วย <code>WHERE col IS NULL</code></li>
<li>DDL ของ MySQL commit ทันที ถ้า migration ล้มต้องเก็บ schema ที่ค้างครึ่งทางด้วยมือก่อนลองใหม่ ห้ามรันซ้ำเฉย ๆ</li>
<li>column เป็น snake_case</li>
<li>repo ที่มีหลายฐานข้อมูล: แยกโฟลเดอร์ต่อ connection <code>src/sequelize/&lt;db&gt;/{migrations,seeders}</code> และมี script <code>db:&lt;db&gt;:*</code> มาพร้อมโฟลเดอร์</li>
</ul>
<h4>Seed (<code>src/sequelize/seeders/</code> ใช้ <code>.cjs</code>)</h4>
<ul>
<li>รันซ้ำได้ปลอดภัย: เช็กก่อน insert รันรอบสองต้องไม่เปลี่ยนอะไร</li>
<li>ทุกตารางมี seed data migration ของตารางใหม่มาพร้อม seeder</li>
<li>key ตายตัว: id คงที่หรือรหัสที่ไม่ซ้ำ</li>
<li>seeder สำหรับ local เท่านั้นต้องปฏิเสธ host ฐานข้อมูลที่ไม่ใช่ local</li>
<li>Staging ถูก seed ใหม่หลังทุก deploy และไม่มี test ไหนเปลี่ยนข้อมูล Staging</li>
</ul>
<h4>Model ใหม่ ทำตามลำดับ</h4>
<ol>
<li><code>src/models/&lt;Entity&gt;Model.ts</code></li>
<li><code>src/schema/models/&lt;Entity&gt;Schema.ts</code></li>
<li><code>initModel</code></li>
<li><code>associateModel</code></li>
<li>ลงทะเบียนใน <code>src/models/index.ts</code></li>
<li>Migration</li>
<li>Seeder ใน change เดียวกัน</li>
<li>Repository import จาก registry ที่ตรงกัน</li>
</ol>
</details>
<details class="rp-card" id="transactions">
<summary><b>Transaction</b> <code>backend/transactions-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>src/**</code> <code>server/**</code></p>
<p class="rp-cap">เขียนสำหรับ Sequelize 6.37 · 2026-12</p>
<h4>ใช้เมื่อไร</h4>
<ul>
<li>ใช้เมื่อการเขียนฐานข้อมูลหลายครั้งต้องสำเร็จหรือล้มพร้อมกัน</li>
<li>ห้ามใช้กับงานฐานข้อมูลครั้งเดียว หรืองานที่อ่านอย่างเดียว</li>
</ul>
<h4>ใครเป็นเจ้าของ</h4>
<ul>
<li>UseCase เท่านั้นที่เปิด transaction (<code>runTransaction</code>)</li>
<li>Service ไม่เปิดเอง รับ <code>transaction?</code> แล้วส่งต่อ</li>
<li>method ที่เขียนหลายครั้งและหลาย UseCase ใช้ซ้ำ ให้เป็น Service method เดียวที่รับ <code>transaction: Transaction</code> แบบบังคับ (ไม่ optional)</li>
</ul>
<h4>กฎ</h4>
<ul>
<li>ห้าม import หรือสร้าง Sequelize transaction เอง <code>runTransaction</code> มาทาง constructor ผ่าน services registry</li>
<li>Repository และ Service รับ transaction ไม่สร้างเอง และพารามิเตอร์ transaction อยู่ท้ายสุดเสมอ</li>
<li>ใน callback: เขียนฐานข้อมูลอย่างเดียว ส่วนการอ่าน ประมวลผล เรียกภายนอก และ log ทำก่อนหรือหลัง callback</li>
<li>เช็กผลการเขียนทุกครั้ง ห้ามเดาว่าสำเร็จ: UPDATE แถวเดียว → <code>affectedCount === 1</code> · CREATE แถวเดียว → <code>!record</code> · UPDATE / DELETE หลายแถว → <code>!affectedCount</code></li>
<li>เช็กไม่ผ่านให้ throw <code>ConflictError</code> ด้วยข้อความกลาง ๆ และเก็บรายละเอียดไว้ใน metadata</li>
</ul>
</details>
<details class="rp-card" id="input-validation">
<summary><b>ตรวจ input และ type ของ schema</b> <code>backend/input-validation-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>src/**</code> <code>server/**</code></p>
<p class="rp-cap">เขียนสำหรับ Zod 4.1 · 2026-12</p>
<h4>ใช้ Zod หรือ type ธรรมดา</h4>
<ul>
<li>ใช้ Zod เฉพาะข้อมูลที่มาทาง HTTPS และต้องตรวจ: request ขาเข้า (<code>src/schema/requests/</code>) และ response จาก API ภายนอก (<code>src/schema/external/</code>)</li>
<li>ของภายในทั้งหมดเป็น type ธรรมดา: payload ระหว่างชั้น และ params กับ body ที่เราส่งออกไป</li>
</ul>
<h4>เหตุผลของ error</h4>
<ul>
<li>ทุก check ของ Zod มีเหตุผล: type ของฟิลด์ (<code>z.string(...)</code>) และทุก min, max, length, format, regex, refine ต้องส่งข้อความ error ที่ไม่ว่าง เป็น string หรือ <code>{ error }</code> ห้ามใช้ข้อความ default ของ Zod ห้าม string ว่าง ห้ามใช้ param <code>message</code> ที่เลิกใช้แล้ว</li>
<li>ใน request schema เหตุผลคือสิ่งที่ client เห็นใน 400 จึงต้องบอกชื่อฟิลด์และบอกว่าผิดอย่างไร</li>
</ul>
<h4>Normalise (เฉพาะ request schema)</h4>
<ul>
<li>request schema (<code>src/schema/requests/**</code>) เท่านั้นที่ normalise ชั้นที่อยู่ล่างกว่าห้ามทำซ้ำ</li>
<li><code>.trim()</code> ทุกฟิลด์ string ขาเข้า ไม่มีข้อยกเว้น</li>
<li><code>.toLowerCase()</code> เฉพาะฟิลด์ที่สะกดสองแบบแล้วหมายถึงค่าเดียวกัน (email, code, slug, lookup key)</li>
<li>ห้าม <code>.toLowerCase()</code> รหัสผ่าน ชื่อที่แสดง หรือฟิลด์ที่คนอ่านกลับ</li>
<li>รหัสผ่านถูก trim ในทุก schema ที่มีมัน (set, login, actorPassword)</li>
<li><code>trim()</code> / <code>toLowerCase()</code> ที่อยู่ใต้ชั้น boundary ถือเป็น finding ตอน review</li>
<li>SQL <code>LOWER()</code> บน column ที่ normalise แล้วให้ลบออก เก็บไว้เฉพาะ column ตัวพิมพ์ผสมหรือ binary collation พร้อม comment บอกเหตุผล</li>
<li>เปลี่ยนการ normalise ของฟิลด์ใด ต้องมี migration backfill มาใน change เดียวกัน</li>
</ul>
<h4>Type ของแต่ละชั้น</h4>
<ul>
<li>Controller → UseCase: <code>T*Request</code> ที่ infer จาก Zod <code>S*Request</code></li>
<li>UseCase → Service และ Service → Repository: <code>T*Payload</code> ธรรมดา ชั้นละหนึ่งตัว</li>
<li>UseCase → Controller: <code>I*Response</code></li>
<li>ห้ามส่ง type ของชั้นหนึ่งเข้าอีกชั้น และ <code>I*</code> ไม่ใช่ type ของ payload</li>
</ul>
<h4>ตำแหน่งไฟล์</h4>
<div class="rp-scroll">
<table>
<thead><tr><th>อะไร</th><th>ไฟล์</th><th>ชนิด</th></tr></thead>
<tbody>
<tr><td>Request schema</td><td><code>src/schema/requests/&lt;domain&gt;/S&lt;Action&gt;&lt;Entity&gt;Request.ts</code></td><td>Zod</td></tr>
<tr><td>Service payload</td><td><code>src/schema/payloads/services/S&lt;Entity&gt;ServicePayload.ts</code></td><td>type</td></tr>
<tr><td>Repository payload</td><td><code>src/schema/payloads/repositories/S&lt;Entity&gt;RepositoryPayload.ts</code></td><td>type</td></tr>
<tr><td>เรียกภายนอก</td><td><code>src/schema/external/S&lt;Provider&gt;.ts</code></td><td>params, body: type · response: Zod</td></tr>
</tbody>
</table>
</div>
<h4>ไฟล์ payload (<code>src/schema/payloads/</code>)</h4>
<ul>
<li>เป็น type ภายในที่ชั้นหนึ่งส่งให้ชั้นถัดไปหลังตรวจแล้ว หนึ่งไฟล์ต่อ entity มีได้หลาย <code>T*Payload</code></li>
<li>เป็น type alias ธรรมดาเท่านั้น: ไม่มี Zod ไม่ import <code>z.*</code> ไม่มี <code>.infer</code> ไม่ใช้ keyword <code>interface</code></li>
<li>ตั้งชื่อทุก shape ที่ซ้อนอยู่หรือเป็นสมาชิก array ไว้ในไฟล์เดียวกัน ห้ามเขียน <code>Array&lt;{ ... }&gt;</code> แบบ inline</li>
<li>sub-type ที่ใช้แค่ในไฟล์เป็น <code>type</code> ไม่ใช่ <code>export type</code></li>
<li>ใช้ <code>&amp;</code> เมื่อ shape หนึ่งครอบอีก shape ทั้งหมด</li>
</ul>
<h4>Type ของการเรียกภายนอก (<code>src/schema/external/</code>)</h4>
<ul>
<li>หนึ่งไฟล์ต่อผู้ให้บริการภายนอก (VirusTotal, Recaptcha ...)</li>
<li>สิ่งที่ส่งไป: <code>T&lt;Provider&gt;&lt;Action&gt;Params</code> และ type ของ request body</li>
<li>สิ่งที่ได้กลับ: Zod <code>S&lt;Provider&gt;&lt;Action&gt;Response</code> เฉพาะฟิลด์ที่ใช้ และ <code>T&lt;Provider&gt;&lt;Action&gt;Response</code> ที่ infer จากมัน</li>
<li>สร้าง response schema จาก (ตามลำดับ): เอกสารหรือ OpenAPI ของผู้ให้บริการ · response จริงที่บันทึกไว้ (เก็บเป็น test fixture) ถ้าไม่มีทั้งสองอย่างให้ถาม ห้ามเดาชื่อหรือ type ของฟิลด์</li>
<li>ตรวจเฉพาะฟิลด์ที่แอปอ่าน ฟิลด์ที่ผู้ให้บริการอาจไม่ส่งให้เป็น <code>.optional()</code> / <code>.nullable()</code></li>
<li>ส่วนที่เก็บไว้แต่ไม่ได้อ่านเป็น <code>z.unknown()</code> และต้อง narrow ด้วย type guard ก่อนอ่านฟิลด์ใด</li>
<li>client ใน <code>src/helper/external/</code> ทำ <code>safeParse</code> ทุก response ถ้า parse ไม่ผ่านให้ throw <code>BadGatewayError</code> (ข้อความกลาง ๆ เก็บ issues ใน metadata) และ log ส่วนฟิลด์ที่เกินมาไม่ต้องสนใจ</li>
<li>body ของ error ไม่อยู่ใน schema ให้ interceptor ของ client เป็นคนแปลง</li>
</ul>
<h4>Pagination และ filter</h4>
<ul>
<li>shape ที่ใช้ร่วมสร้างด้วยการขยาย ไม่ใช่การ pick: shape ที่เล็กที่สุดเป็น type ของตัวเอง ตัวที่ใหญ่กว่าขยายด้วย <code>&amp;</code> เช่น <code>TPagePayload = { page; limit }</code> และ <code>TPaginatePayload = TPagePayload &amp; { sort; sortBy; searchString }</code></li>
<li>payload ของ list แบบแบ่งหน้าขยาย <code>TPaginatePayload</code> ส่วน payload ที่มีแค่ page/limit ขยาย <code>TPagePayload</code> ห้ามประกาศฟิลด์ซ้ำ</li>
<li>filter ที่เกินจาก base อยู่ใน <code>T&lt;Domain&gt;FilterPayload = TPaginatePayload &amp; { ... }</code> ที่ตั้งชื่อ และนิยามแยกในไฟล์ service กับไฟล์ repository</li>
<li>ไม่มี filter → alias base ตรง ๆ: <code>type TGetAll&lt;X&gt;Payload = TPaginatePayload</code></li>
<li>ฟิลด์ filter แบบ enum ใช้ alias จาก <code>TEnum.ts</code> (ค่าจาก <code>ENUM_*</code> ใน <code>~/utils/constants</code>) ห้ามเขียน literal union แบบ inline</li>
<li><code>src/schema/payloads/shared/</code> มีแค่ <code>TPagePayload</code>, <code>TPaginatePayload</code> และ <code>TEnum.ts</code></li>
</ul>
<h4>Request schema</h4>
<ul>
<li>ประกอบจาก base ที่ใช้ร่วม: <code>SPageRequest</code> · <code>SPaginateRequest</code> · <code>SBaseActorRequest</code> · <code>SDateRangeRequest</code> โดย <code>SPaginateRequest = SPageRequest.extend({ sort, sortBy, searchString })</code></li>
<li>เพิ่ม <code>S&lt;Domain&gt;FilterRequest</code> เฉพาะเมื่อ domain มี filter เกิน base ห้ามสร้าง wrapper เปล่าครอบ base</li>
<li>query param ใช้ <code>z.coerce</code> (ค่าที่มาทาง HTTP เป็น string)</li>
<li><code>import * as z from 'zod'</code> ห้ามใช้ <code>import zod from 'zod'</code> หรือ <code>import * as zod</code></li>
<li>controller destructure ก่อน แล้วส่งฟิลด์ที่มีชื่อเข้า <code>safeParse</code></li>
</ul>
</details>
<details class="rp-card" id="middleware-pattern">
<summary><b>Middleware และ cron</b> <code>backend/middleware-pattern-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>src/**</code></p>
<p class="rp-cap">เขียนสำหรับ Express 5.2, helmet 8.1, cors 2.8 · 2026-12</p>
<h4>กฎ</h4>
<ul>
<li>หนึ่ง middleware หนึ่งหน้าที่: ตรวจหรือแนบสิ่งเดียว (session, role, feature, rate limit, captcha ...) การตรวจอย่างที่สองคือ middleware ตัวที่สอง ไฟล์หนึ่งรวม middleware ของเรื่องเดียวกันได้ (<code>auth.ts</code>)</li>
<li>ไม่มี business logic: guard, แนบ context, <code>next()</code> ถ้ามากกว่านั้นคือ UseCase</li>
<li>ห้ามเชื่อ header หรือ token ก่อนตรวจยืนยัน (JWKS / ฐานข้อมูล)</li>
<li>signature: <code>async (req, res, next): Promise&lt;void&gt;</code> และ param ที่ไม่ได้ใช้ขึ้นต้นด้วย <code>_</code></li>
<li>error ไปถึง <code>errorHandler</code> เป็น <code>AppError</code> ที่มี type: Express 5 → throw ไม่ต้อง try/catch · Express 4 → try/catch แล้ว <code>next(error)</code></li>
<li>ห้ามจัดรูป error response ที่นี่ <code>errorHandler</code> เป็นที่เดียว</li>
<li>env หาย → <code>ConfigurationError</code> ตอนโหลด module และการอ่าน env ใหม่ต้องผ่าน <code>src/config/&lt;provider&gt;.ts</code></li>
<li><code>Logger.child({ component: '&lt;name&gt;Middleware' })</code> ห้าม log token, API key หรือค่า session</li>
<li><code>req.user</code> มีแค่ตัวระบุ (<code>actorId</code>, <code>actorRoleId</code>, <code>actorOrganizationId</code>, <code>actorTeamId</code>) การตรวจสิทธิ์ดึงข้อมูลจากฐานข้อมูลใหม่ ห้ามเชื่อ claim ใน token</li>
</ul>
<h4>ตั้งค่าระดับแอป (<code>src/app.ts</code>) ตามลำดับนี้</h4>
<ol>
<li><code>trust proxy</code> ตั้งเท่าจำนวน proxy hop จริง (เพื่อให้ rate limit เห็น IP ของ client)</li>
<li>response header ตั้งที่นี่ที่เดียว: <code>helmet()</code> ให้ Content-Security-Policy (มี frame-ancestors), Strict-Transport-Security, <code>X-Content-Type-Options: nosniff</code>, Referrer-Policy และลบ X-Powered-By · ตั้ง <code>Cache-Control: no-store</code> บน <code>/api</code> (response มีข้อมูลผู้ใช้)</li>
<li><code>cors()</code> พร้อมรายการ origin ที่ระบุชัดจาก config</li>
<li>body parser ที่จำกัดขนาด</li>
<li><code>cookieParser</code>, <code>requestLogger</code></li>
<li><code>globalRateLimit</code> บน <code>/api</code> แล้วค่อยเป็น route</li>
<li>JSON 404 สำหรับ route ที่ไม่รู้จัก ในรูป error envelope มาตรฐาน</li>
<li><code>errorHandler</code> อยู่ท้ายสุด</li>
</ol>
<h4>วางตรงไหน</h4>
<ul>
<li>session ของคน: <code>authMiddleware</code> (+ <code>requireRole</code>) ที่จุด mount ใน <code>src/routes/v1/index.ts</code> ห้ามใส่ทีละ route</li>
<li>เครื่องเป็นผู้เรียก (API key, cron OIDC): ไม่มี middleware ที่จุด mount และติด guard ทีละ route ในไฟล์ route</li>
<li>feature gate: <code>requireFeature(&lt;key&gt;)</code> ทีละ route หลัง <code>authMiddleware</code> ห้ามใส่ที่จุด mount และตัดสินจากค่าในฐานข้อมูล ห้ามใช้ claim ใน token</li>
<li>rate limit ซ้อนจากหยาบไปละเอียด: แอป (<code>/api</code>) → จุด mount ของ router สาธารณะ → route ที่อ่อนไหว → ต่อตัวตน route หนึ่งมีได้สองชั้น</li>
<li>limiter ต่อตัวตนที่อ่าน key ไม่ได้ให้เรียก <code>next()</code> ห้ามบังคับแปลงหรือเติมค่า default ให้ key</li>
<li>state ของ rate limit และ lockout อยู่ใน store ที่ใช้ร่วมกัน (เช่น Redis) เมื่อแอปรันมากกว่าหนึ่ง instance ใช้ in-memory ได้เฉพาะ instance เดียว</li>
<li>captcha ใส่ทีละ route บน POST ที่ไม่ต้อง login และชื่อ action ต้องตรงกับฝั่ง client</li>
<li>Tier 1: ต้องมี lockout เพิ่มบน rate limit สำหรับ login, OTP และ reset รหัสผ่าน (ฝั่ง server มีช่วงเวลากำหนด) rate limit อย่างเดียวไม่นับเป็น lockout</li>
</ul>
<h4>Cron (<code>src/cron/</code>)</h4>
<ul>
<li>หนึ่งไฟล์ต่อหนึ่ง job: ผูก route ที่ตั้งเวลาเข้ากับ UseCase ไม่มี business logic</li>
<li>route อยู่ใต้ prefix cron ภายใน และใส่ <code>cronAuthMiddleware</code> ทีละ route</li>
<li>ชื่อ job ใน scheduler มี <code>-staging</code> / <code>-prod</code> เมื่อหลาย environment ใช้ scheduler ร่วมกัน</li>
</ul>
<h4>Middleware ของ repo (ตัดแถวที่ไม่มีออก ห้ามเปลี่ยนชื่อ)</h4>
<div class="rp-scroll">
<table>
<thead><tr><th>Middleware</th><th>ไฟล์</th><th>ตรวจอะไร</th><th>วางที่</th></tr></thead>
<tbody>
<tr><td><code>authMiddleware</code></td><td><code>auth.ts</code></td><td>session JWT (cookie หรือ Bearer)</td><td>จุด mount ของ router</td></tr>
<tr><td><code>requireRole(...roles)</code></td><td><code>auth.ts</code></td><td>role จาก payload ที่อิงฐานข้อมูล</td><td>จุด mount หลัง auth</td></tr>
<tr><td><code>apiKeyMiddleware</code></td><td><code>auth.ts</code></td><td>API key</td><td>ทีละ route</td></tr>
<tr><td><code>cronAuthMiddleware</code></td><td><code>cronAuth.ts</code></td><td>OIDC token ของ scheduler</td><td>ทีละ route</td></tr>
<tr><td><code>requireFeature(key)</code></td><td><code>auth.ts</code></td><td>สิทธิ์ใช้ feature ขององค์กร จากค่าในฐานข้อมูล</td><td>ทีละ route หลัง auth</td></tr>
<tr><td><code>recaptchaMiddleware(action)</code></td><td><code>recaptcha.ts</code></td><td>คะแนน captcha</td><td>ทีละ route</td></tr>
<tr><td>global / public / auth / <code>&lt;flow&gt;Email</code> RateLimit</td><td><code>rateLimit.ts</code></td><td>rate limit</td><td>แอป / จุด mount / route</td></tr>
<tr><td><code>errorHandler</code></td><td><code>errorHandler.ts</code></td><td>จัดรูป error response ทุกตัว</td><td>แอป ตัวสุดท้าย</td></tr>
<tr><td><code>requestLogger</code></td><td><code>requestLogger.ts</code></td><td>log ของ request</td><td>แอป</td></tr>
</tbody>
</table>
</div>
</details>
<details class="rp-card" id="performance">
<summary><b>Performance</b> <code>backend/performance-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>src/**</code> <code>server/**</code></p>
<p class="rp-cap">เขียนสำหรับ Sequelize 6.37, MySQL (mysql2 3.15), Node.js · 2026-12</p>
<p class="rp-note">หลักคือ วัดก่อนแล้วค่อยปรับ · ให้ฐานข้อมูลทำงานครั้งเดียว · อย่าให้ event loop ติด</p>
<h4>Query ฐานข้อมูล</h4>
<ul>
<li>ห้าม query ใน loop ที่วนแถว (await ใน for / map / forEach บนแถวจากฐานข้อมูลคือ N+1) ให้ดึงแถวที่เกี่ยวข้องด้วย query เดียวแบบ batch แล้ว join ใน memory ด้วย key</li>
<li>id หลายตัว → query <code>WHERE id IN (...)</code> ครั้งเดียว และ method ของ repository รับเป็น array</li>
<li>MAX / MIN / COUNT / GROUP BY / แถวล่าสุดต่อกลุ่ม ทำใน SQL ใน repository</li>
<li>select เฉพาะ column ที่ผู้เรียกใช้ (<code>attributes: [...]</code>) ห้าม <code>SELECT *</code> บนตารางที่กว้าง</li>
<li>include แบบ hasMany ใช้ <code>separate: true</code> หรือ query สองจังหวะ ห้าม join เดียวที่ทำให้แถวคูณกัน</li>
<li>เขียนทีละมากใช้ <code>bulkCreate</code> หรือ <code>UPDATE ... WHERE id IN (...)</code> ครั้งเดียว ห้ามเขียนทีละแถว</li>
<li>WHERE ต้องใช้ index ได้: ห้ามครอบ function บน column ที่มี index (<code>LOWER(col)</code>, <code>DATE(col)</code>) ห้าม <code>LIKE '%x'</code> ที่ขึ้นต้นด้วย wildcard (ใช้ fulltext index)</li>
</ul>
<h4>List และ pagination</h4>
<ul>
<li>ทุก list ที่โตได้ต้องแบ่งหน้า ห้าม <code>findAll</code> คืนทั้งตาราง (ใช้ <code>getAllAndCountPaginate</code> หรือ <code>paginateRaw</code>) ยกเว้น option list (<code>get&lt;X&gt;Options</code>)</li>
<li>ใช้ query สองจังหวะ (ids + count แล้วค่อย rows) เมื่อ join association</li>
<li>feed, log และตารางลึกที่ UI เลื่อนดูโดยไม่มีเลขหน้า ใช้ keyset pagination (<code>WHERE id &lt; :lastId ORDER BY id DESC LIMIT n</code>) ไม่ใช้ OFFSET</li>
</ul>
<h4>Index</h4>
<ul>
<li>column ใหม่ใน WHERE / JOIN / ORDER BY บนตารางที่โต ต้องได้ index ใน migration เดียวกัน (composite เรียงตาม column ใน query) หรือยกเป็นคำถามเปิด ห้ามปล่อยผ่านเงียบ ๆ</li>
<li>เช็ก query ใหม่บนตารางที่โตด้วย <code>EXPLAIN</code> ถ้าเป็น full table scan ถือเป็น finding</li>
</ul>
<h4>Connection และการเรียกภายนอก</h4>
<ul>
<li>pool max × จำนวน instance ≤ max connections ของฐานข้อมูล</li>
<li>transaction ต้องสั้น: เขียนอย่างเดียว ไม่มีการเรียกภายนอก ไม่มี loop อ่านข้างใน</li>
<li>ทุก HTTP call ที่ออกนอกต้องมี timeout และ retry เฉพาะ call ที่ทำซ้ำแล้วได้ผลเดิม พร้อม backoff</li>
</ul>
<h4>Node runtime</h4>
<ul>
<li>ห้ามบล็อก event loop ใน request: ห้ามเรียก fs / crypto / zlib แบบ sync ห้าม loop ที่กิน CPU หนัก ให้ย้ายไป worker thread หรือ background job</li>
<li>I/O ที่ไม่ขึ้นต่อกันรันขนาน (<code>Promise.all</code>) ถ้า array ใหญ่ต้องจำกัด concurrency (เช่น <code>p-limit</code>) ห้าม <code>Promise.all</code> แบบไม่จำกัด</li>
<li>งานที่นานเกินกว่าที่ request ควรรอ (report, ส่ง email จำนวนมาก, export) ไป background job และ export ใหญ่ใช้ stream ห้ามสร้างทั้งก้อนใน memory</li>
</ul>
<h4>Cache</h4>
<ul>
<li>cache เฉพาะข้อมูลที่อ่านบ่อยและเปลี่ยนไม่บ่อย ทุก entry มี TTL และถูกล้างเมื่อมีการเขียน</li>
<li>ข้อมูลต่อผู้ใช้หรือต่อองค์กรใช้ key ตาม scope นั้น ห้ามใช้ key ร่วม</li>
</ul>
<h4>หลักฐาน</h4>
<ul>
<li>plan ต้องระบุรูป query ของทุก endpoint ที่เป็น list หรือ aggregate</li>
<li>change ที่อ้างว่าทำให้เร็วขึ้นต้องแสดงตัวเลขก่อน/หลัง (EXPLAIN, p95, load test)</li>
<li>query หรือ architecture เปลี่ยนมาก หรือคาดว่า traffic จะโต ต้องรัน k6 baseline + stress บน Staging ก่อน release (<code>load-testing-project.md</code>)</li>
</ul>
</details>
<details class="rp-card" id="testing">
<summary><b>การทดสอบ backend</b> <code>backend/testing-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>src/**</code> <code>server/**</code></p>
<p class="rp-cap">เขียนสำหรับ Jest 29.7, ts-jest 29.3, Supertest 7.1, Apidog · 2026-12</p>
<h4>ชั้นของ test</h4>
<div class="rp-scroll">
<table>
<thead><tr><th>ชั้น</th><th>เครื่องมือ</th><th>ฐานข้อมูล</th><th>พิสูจน์อะไร</th></tr></thead>
<tbody>
<tr><td>Unit</td><td>Jest + ts-jest</td><td>mock</td><td>logic หนึ่ง test ต่อหนึ่ง branch ของ <code>execute()</code></td></tr>
<tr><td>HTTP-layer unit</td><td>Jest + Supertest โดย mock UseCase</td><td>ไม่มี</td><td>การผูก route, middleware, Zod, รูป response, การแปลง error</td></tr>
<tr><td>Integration</td><td>Apidog test case</td><td>local ที่สร้างใหม่ · Staging แบบไม่เขียน</td><td>matrix ต่อ endpoint บนข้อมูลจริง</td></tr>
</tbody>
</table>
</div>
<ul>
<li>Unit กับ HTTP layer รันแยกกัน <code>test</code> เขียวอย่างเดียวไม่นับว่า baseline เขียว ต้องรัน <code>test:all</code> (หรือ <code>test:ci</code>) ก่อนทุก PR</li>
<li>ไฟล์: unit ชื่อ <code>*.test.ts</code> · HTTP layer ชื่อ <code>*.routes.test.ts</code> หนึ่งไฟล์ต่อ domain ของ route</li>
<li>lint และ typecheck ข้าม <code>tests/</code> type error ใน test จะเห็นตอนรัน test เท่านั้น</li>
</ul>
<h4>ใครเขียน test</h4>
<ul>
<li><code>implement-plan</code> Step 10 เขียนไฟล์ test ส่วน <code>implement</code> ไม่เขียนอะไรใต้ <code>tests/</code> (เจอ test ที่ไม่อยู่ในรายการ → หยุดและ plan ใหม่) และ <code>fix-pr</code> แก้ test เฉพาะเมื่อมี review finding</li>
</ul>
<h4>ตาราง test scenario ใน plan (ก่อน checkbox ของงาน implement)</h4>
<ul>
<li>หนึ่งแถวต่อหนึ่ง branch ของ <code>execute()</code>: happy + ทุก path ของ error / authz / conflict</li>
<li>ส่วน mock setup ระบุชื่อ factory ตรง ๆ หรือเขียน "local mock" และระบุ path ของไฟล์ test</li>
<li>plan ครอบ 6 มิติ ขาดมิติไหนต้องถาม ห้ามเติมเอง: 1 ขั้นตอน · 2 logic (แถว scenario) · 3 performance (รูป query) · 4 security (ตรวจสิทธิ์จากค่าในฐานข้อมูลของใคร, ด่านรหัสผ่าน, validation, ขอบเขต tenant) · 5 คำถามเปิด · 6 clean gate</li>
<li>TDD: หนึ่ง test ที่ fail ต่อหนึ่งแถว (red) → เขียนโค้ดจนเขียว → refactor โดยยังเขียวอยู่ ถ้าเป็น refactor ที่ไม่เปลี่ยนพฤติกรรม test เดิมต้องเขียวตลอดโดยไม่มีช่วง red</li>
</ul>
<h4>Unit test</h4>
<ul>
<li>ทุก <code>it</code> แบบ async เริ่มด้วย <code>expect.assertions(n)</code> ห้ามมี assertion ใต้ if ห้าม return ก่อนจบ ห้ามมี test ที่ไม่มี assertion</li>
<li>path ของ error: เรียก <code>execute()</code> ครั้งเดียว แล้ว assert type → message → context (subclass ของ <code>AppError</code> มี <code>.name = 'Error'</code> ให้ match ที่ constructor)</li>
<li>assert สิ่งที่ method คืนหรือ throw ไม่ใช่วิธีที่มันถูกผูก เก็บ call assertion ไว้เฉพาะเมื่อการเรียกคือพฤติกรรม: ด่านตรวจสิทธิ์ (<code>not.toHaveBeenCalled</code> เมื่อไม่มีสิทธิ์ / ข้ามองค์กร / ออกก่อน) · id เป้าหมายของงานทำลาย · ผลข้างเคียงภายนอก · การใช้ transaction · payload ที่ส่งผ่านตรง ๆ</li>
<li>mock ที่ขอบ: test ของ UseCase mock Service ของมัน ส่วนภายใน Service และ Repository มีไฟล์ test ของตัวเอง</li>
<li><code>jest.clearAllMocks()</code> ใน <code>beforeEach</code> และใช้ Arrange-Act-Assert</li>
</ul>
<h4>Mock factory</h4>
<ul>
<li><code>tests/mocks/factories.ts</code> เป็น barrel ล้วน ตัว factory อยู่ในไฟล์ของแต่ละ domain</li>
<li>import factory ที่ใช้ร่วมจาก barrel ถ้ามี ไม่อย่างนั้นใช้ typed mock ในไฟล์</li>
<li>override รับ <code>Partial&lt;T&gt;</code> และ factory ที่ถูกแทนแล้วให้ mark <code>@deprecated</code> ห้ามลบ</li>
</ul>
<h4>Matrix ของ HTTP layer (ทดสอบแค่การผูก ไม่ใช่ business logic)</h4>
<div class="rp-scroll">
<table>
<thead><tr><th>แถว</th><th>เมื่อไร</th><th>คาดหวัง</th></tr></thead>
<tbody>
<tr><td>401 ไม่มี token</td><td>route แบบ auth / apiKey / cron</td><td>401, <code>body.status 'error'</code></td></tr>
<tr><td>401 token ไม่ถูกต้อง</td><td>route แบบ JWT</td><td>401</td></tr>
<tr><td>403 role ผิด</td><td>เฉพาะ route ที่มี <code>requireRole</code></td><td>403</td></tr>
<tr><td>400 validation</td><td>เฉพาะจุดที่ Zod fail ได้</td><td>400 และ body มีเหตุผลจาก schema</td></tr>
<tr><td>happy</td><td><code>execute</code> resolve</td><td>status สำเร็จของ endpoint, <code>body.status 'success'</code>, envelope ถูก, <code>execute</code> ถูกเรียกครั้งเดียว</td></tr>
<tr><td>แปลง error</td><td><code>execute</code> reject ด้วย <code>AppError</code></td><td>status ของ error นั้น, <code>body.status 'error'</code></td></tr>
</tbody>
</table>
</div>
<ul>
<li>รูป envelope มาจาก controller ให้อ่านจากโค้ด ห้ามเดา</li>
<li>auth ผ่าน auth harness ห้าม login จริง ห้าม hard-code credential</li>
<li><code>tests/integration/setup.ts</code> ผูก global ไว้แล้ว ห้าม mock ซ้ำในแต่ละไฟล์</li>
<li>controller ที่ import UseCase ด้วย path ตรง ต้องมี <code>jest.mock('&lt;path&gt;')</code> ระบุชัด</li>
<li>Tier 1 ด้าน auth เพิ่ม: 401 token หมดอายุในทุก route แบบ JWT · test middleware rate limit 429 · แถวข้ามองค์กรในทุกการอ่านหรือเขียนแบบ by-id</li>
</ul>
<h4>Integration (Apidog บนฐานข้อมูลจริง)</h4>
<ul>
<li>ทุก endpoint ที่ไม่ใช่ cron มี integration matrix เป็น Apidog case: 401 ไม่มี token · 401 token ไม่ถูกต้อง · 403 role ผิด · 400 จุดที่ Zod fail · happy บน record ที่ seed · 404 key ที่ไม่มีใน seed · 409 conflict ที่ seed ไว้ · Tier 1 เพิ่ม token หมดอายุ และข้ามองค์กร (token ของผู้ใช้ A กับ record ขององค์กร B → 403 หรือ 404)</li>
<li>ข้อมูล: record ที่ seed ด้วย key ตายตัว ห้ามใช้ id ที่ลอกมาจาก mock</li>
<li>การเขียนทำกับบัญชีและ record integration ที่ seed เท่านั้น ลำดับคือ อ่าน → เขียน → ลบ</li>
<li>token มาจากบัญชี integration ที่ seed หนึ่งบัญชีต่อ role ห้ามใช้บัญชีของ developer เอง</li>
<li><code>api-testing</code> รันบน local stack (ทุก case ต้องผ่านก่อน PR) และ <code>integration-testing</code> รันบน Staging ตอน release</li>
<li>Staging มีแค่ข้อมูลที่ seed, sync หรือ E2E ไม่มี test ไหนเปลี่ยนมัน ทุกตารางมีแถว reset-policy (ไม่มี → <code>commands.stagingReset</code> ปฏิเสธ) reset ได้เฉพาะเมื่อ dry run นับแถวค้างได้ 0 และมีคนสั่ง go และทำได้กับฐานข้อมูลของแอปนี้เท่านั้น ห้ามฐานข้อมูลของแอปอื่น ห้าม production</li>
<li>integration stack ห้ามแตะฐานข้อมูลที่ใช้ร่วม ปิด reCAPTCHA ได้เฉพาะใน env ของ stack และ stack สร้างจาก hub profile ห้ามทำมือ</li>
</ul>
<h4>Gate</h4>
<ul>
<li>ห้ามเพิ่ม test ที่ fail: gate ด้วย diff ของชุด test ที่ fail เทียบกับ merge base ห้ามแก้ด้วยการลบ test</li>
<li>Tier 1-2: coverage ของ business logic ≥ 90% (<code>commands.coverage</code>)</li>
<li>bug ที่หลุดถึง UAT หรือ production ต้องได้ regression test ที่ fail ก่อนแก้และผ่านหลังแก้ ก่อนปิด ticket</li>
<li>test ที่ flaky ต้องมี ticket, label <code>flaky</code> และเจ้าของ skip ได้ไม่เกิน 5 วันทำการ ห้าม retry เพื่อซ่อน</li>
<li>ห้าม mark PR เป็น ready ขณะที่ typecheck, lint, baseline-green หรือ critical finding จาก <code>/self-review</code> ยังแดง</li>
</ul>
</details>
<details class="rp-card" id="load-testing">
<summary><b>Load testing (k6)</b> <code>backend/load-testing-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>load-tests/**</code></p>
<p class="rp-cap">เขียนสำหรับ k6 (เวอร์ชันตาม repo) · 2026-12</p>
<h4>ใช้เมื่อไรและยิงที่ไหน</h4>
<ul>
<li>เครื่องมือคือ k6 ยิงที่ Staging เท่านั้น (<code>BASE_URL</code>) ห้าม production</li>
<li>ต้องทำเมื่อ query หรือ architecture เปลี่ยนมาก หรือคาดว่า traffic จะโต: เจ้าของ change รัน baseline + stress ก่อน release และบันทึกผลใน PR</li>
<li>env: <code>BASE_URL</code>, <code>TEST_USER_*</code>, <code>TEST_ADMIN_*</code> (email, password, MFA secret), <code>TEST_API_KEY</code> อยู่ใน <code>load-tests/.env.staging</code> (อยู่ใน gitignore) ห้าม commit</li>
</ul>
<h4>Scenario และ threshold</h4>
<ul>
<li><code>main.js</code> มี 5 scenario เลือกด้วย <code>K6_SCENARIO</code>: smoke (1 VU / 30 วินาที) · baseline (10 VU / 2 นาที) · stress (10 → 100 VU) · soak (20 VU / 10 นาที) · spike (0 → 200 VU ใน 10 วินาที)</li>
<li><code>breakpoint.js</code> (ramping-arrival-rate) หยุดเมื่อ error rate &gt; 1% หรือ p95 &gt; 2000 ms</li>
<li>threshold รวม: <code>http_req_failed</code> rate &lt; 0.01 · <code>http_req_duration</code> p95 &lt; 5000 และ p99 &lt; 8000 · threshold ต่อ endpoint หนึ่งตัวต่อ endpoint ที่ tag ไว้ โดยตั้ง p95 ตามงานของ endpoint (อ่านเบา &lt; aggregate หนัก &lt; พึ่ง upstream)</li>
</ul>
<h4>เขียน test</h4>
<ul>
<li>request ผ่าน <code>helpers/http.js</code> เท่านั้น (<code>authGet</code>, <code>authPost</code>, <code>authPut</code>, <code>apiKeyGet</code>, <code>publicGet</code>) และชื่อ tag ตรงกับ key ของ threshold</li>
<li><code>publicGet</code> ยิง path ที่ไม่มีเวอร์ชัน ให้อ่านตาราง mount ห้ามเดาว่ามี <code>/api/v1/health</code></li>
<li><code>setup()</code> รันครั้งเดียวแล้วแชร์ข้อมูล: token ของ user + admin และ API key ต้องมี ส่วน token ของ role อื่นไม่บังคับ (<code>null</code> = ปิด module นั้น)</li>
<li>run ที่ยาวเรียก <code>refreshIfNeeded(res, token)</code> หลังทุก request (<code>X-New-Access-Token</code>)</li>
<li>หนึ่ง module ต่อกลุ่ม role (<code>modules/*.js</code>) รับ data แล้วคืน token ที่อาจ refresh แล้ว ชื่อ check เป็น <code>'&lt;endpoint_tag&gt;: &lt;assertion&gt;'</code></li>
<li>assert กับ envelope มาตรฐาน (<code>result.data.rows</code> สำหรับ list แบบแบ่งหน้า)</li>
<li>ทุก id ใน <code>TEST_DATA</code> ต้องมีอยู่ในฐานข้อมูล Staging ก่อนรัน ถ้า id อาจไม่มีให้ใช้ <code>expectedStatuses(200, 404)</code></li>
</ul>
<h4>ห้ามอยู่ในชุดวัด RPS</h4>
<ul>
<li>การอ่านที่พึ่ง upstream / third-party · login และ MFA verify (มีไฟล์ peak ของตัวเอง) · logout / การทำลาย session · การสร้าง แก้ หรือลบใด ๆ · งานที่ทำลายข้อมูลหรือต้องใช้รหัสผ่าน</li>
</ul>
<p class="rp-cap"><span class="rp-tag rp-warn">ต้องเติมเอง</span> รายการ endpoint ที่ห้าม load test ของ repo นี้</p>
<h4>อ่านผล breakpoint</h4>
<ul>
<li>หยุดเพราะ <code>http_req_failed</code> → connection หรือ DB pool เต็ม</li>
<li>หยุดเพราะ p95 → CPU เป็นคอขวด หรือ query ช้า</li>
<li>จำนวน VU ตอนหยุด = เพดาน concurrency · RPS ของ stage สุดท้ายที่ผ่าน = throughput สูงสุด</li>
</ul>
</details>
<div class="rp-head"><span class="rp-num">B</span><h2 id="g-ui">กฎฝั่ง UI</h2><span class="rp-tag rp-doc">UI · FRONTEND</span><span class="rp-tag rp-ok">13 ไฟล์</span></div>
<p>13 ไฟล์ในชุด <code>frontend</code> สำหรับ repo ที่เป็น Nuxt 3 + Vue 3 + Nuxt UI + Pinia + Tailwind v4 เรียงจากระดับแอปและหน้า ลงไปถึง component, state, type, สไตล์ การตั้งชื่อ และการทดสอบ</p>
<details class="rp-card" id="nuxt3-patterns">
<summary><b>Nuxt (ฝั่งแอป)</b> <code>frontend/nuxt3-patterns-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>pages/**</code> <code>composables/**</code> <code>plugins/**</code> <code>middleware/**</code> <code>**/*.vue</code> <code>nuxt.config.*</code></p>
<p class="rp-cap">เขียนสำหรับ Nuxt 3.21 · 2026-12</p>
<p class="rp-cap">ตรวจเทียบกับ เอกสาร nuxt.com 3.x</p>
<h4>Import</h4>
<ul>
<li>ห้าม import สิ่งที่ Nuxt auto-import ให้แล้ว (Vue API, composable, component, utils)</li>
<li>import ที่เป็น type อย่างเดียวต้องเขียนชัด: <code>import type { ... } from '~/interfaces/...'</code></li>
</ul>
<h4>Page meta และ route middleware</h4>
<ul>
<li><code>definePageMeta</code> อยู่ระดับบนสุดของ <code>&lt;script setup&gt;</code> และใช้ค่า literal คงที่เท่านั้น (ห้าม ref, computed, เรียก function หรือใช้ตัวแปร)</li>
<li>ประกาศ layout เฉพาะเมื่อไม่ใช่ layout default</li>
<li>ชื่อ middleware ตรงกับไฟล์ใน <code>middleware/</code>: kebab-case ไม่มี <code>.ts</code></li>
<li>บทบาทของ route middleware: auth · role-gate · step-gate · guest · query-precondition และรูปแบบตายตัวต่อโปรเจกต์</li>
</ul>
<h4>การนำทางและ route</h4>
<ul>
<li>ใช้ <code>navigateTo()</code> ห้ามใช้ <code>router.push()</code> ต้อง await หรือ return ผลเสมอ ใช้ <code>replace: true</code> กับทางตัน (redirect ไป login, หน้า error) และ <code>router.back()</code> เป็นข้อยกเว้นเดียว</li>
<li>route param เป็น string ให้แปลงเป็นตัวเลขด้วย <code>Number()</code> ใน computed</li>
<li>ทุกลิงก์คือ <code>&lt;NuxtLink&gt;</code> ห้ามใช้ <code>&lt;a href&gt;</code> มันรู้เองว่า URL ไหนเป็นภายนอกและใส่ <code>rel="noopener noreferrer"</code> ให้ ใส่ <code>external</code> เฉพาะไฟล์ใน <code>/public</code> แอปอื่นใน domain เดียวกัน และลิงก์ <code>mailto:</code> / <code>tel:</code></li>
</ul>
<h4>ข้อมูลและ config</h4>
<ul>
<li>เรียก API ผ่าน <code>useNuxtApp().$api</code> ใน service class เท่านั้น ห้ามใช้ <code>$fetch</code> ใน page หรือ composable</li>
<li>error จาก API จัดการรวมที่ <code>$api</code> ไม่ต้องมี catch ระดับ page สำหรับมัน</li>
<li>ฝั่งแอปใช้ <code>useRuntimeConfig().public</code> ห้ามใช้ <code>process.env</code> ส่วน private key อยู่ฝั่ง server เท่านั้น (repo แบบ nitro ดู <code>nitro-server-layer-project.md</code>)</li>
<li>ห้ามใช้ <code>import.meta.env</code> หรือตัวแปร <code>VITE_*</code> เป็น config เพราะ Vite ใส่ทุกค่า <code>VITE_*</code> ลงใน bundle ฝั่ง client ให้เอาค่าจาก <code>useRuntimeConfig()</code></li>
<li>SSR ปิด: fetch ใน <code>onMounted</code> · SSR เปิด: ข้อมูลแรกผ่าน <code>useAsyncData(key, () =&gt; service.method())</code> ห้ามใช้ <code>useFetch</code> (มันข้าม service class) และห้ามผสมสองแบบใน repo เดียว</li>
<li>ค่าเริ่มต้นคือ fetch ครั้งเดียว fetch ที่ไม่ขึ้นต่อกันให้รันขนาน (<code>Promise.all</code>)</li>
</ul>
<h4>หน้า (Page)</h4>
<ul>
<li>ใช้ <code>useSeoMeta</code> กับ SEO meta tag และ <code>useHead</code> กับ head tag อื่นและ title ที่เปลี่ยนได้ (ค่าใน <code>definePageMeta</code> ตายตัวตอน build)</li>
<li><code>createError</code> ของ Nuxt (ฝั่งแอป): throw เฉพาะหน้าไม่พบหรือ route อยู่ในสภาพที่กู้คืนไม่ได้ ฝั่ง client ต้องใส่ <code>fatal: true</code> ไม่อย่างนั้นหน้า error จะไม่แสดง ออกจาก error ด้วย <code>clearError({ redirect })</code> และ <code>useError</code> อ่าน error ปัจจุบัน (<code>createError</code> ของ h3 ฝั่ง server อยู่ใน <code>nitro-server-layer-project.md</code>)</li>
<li>component ที่ไม่จำเป็นตอน render แรกใช้ prefix <code>Lazy</code> คู่กับ <code>v-if</code> (<code>&lt;LazyReportChart v-if="show" /&gt;</code>) repo ที่เป็น SSR เพิ่ม lazy hydration ได้ (hydrate-on-visible, hydrate-on-idle ...) ใน SFC เท่านั้น</li>
</ul>
<h4>Security header (Tier 1 สำหรับ repo ที่ไม่มี Nitro server layer)</h4>
<ul>
<li>ตั้งครั้งเดียวที่จุดที่เสิร์ฟแอป (<code>routeRules</code> ใน <code>nuxt.config</code> หรือที่ host): CSP, HSTS, X-Content-Type-Options, frame-ancestors, Referrer-Policy</li>
<li>CSP เริ่มจาก <code>default-src 'self'</code> และใส่เฉพาะ origin ที่แอปโหลดจริง ใช้ <code>unsafe-inline</code> / <code>unsafe-eval</code> ได้เฉพาะเมื่อเขียนเหตุผลใน PR</li>
<li>repo แบบ nitro ตั้ง header ใน <code>nitro-server-layer-project.md</code> แทน</li>
</ul>
</details>
<details class="rp-card" id="page-patterns">
<summary><b>รูปแบบหน้า (Page)</b> <code>frontend/page-patterns-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>pages/**/*.vue</code> <code>components/**</code> <code>composables/**</code> <code>stores/**</code></p>
<p class="rp-cap">เขียนสำหรับ Nuxt 3.21, Nuxt UI 3.3 · 2026-12</p>
<p class="rp-cap">ตรวจเทียบกับ เอกสาร layouts, components และ pages ของ nuxt.com 3.x · เอกสาร toast ของ Nuxt UI v3</p>
<h4>ชิ้นส่วนพื้นฐาน</h4>
<ul>
<li><code>layouts/default.vue</code> ใช้เมื่อหน้าไม่ได้ตั้ง layout ส่วน layout อื่นประกาศด้วย <code>definePageMeta({ layout: '&lt;name&gt;' })</code></li>
<li>ทุก toast ผ่าน composable ห่อของโปรเจกต์ (<code>useAppToast</code>) ห้ามเรียก <code>useToast()</code> ของ Nuxt UI ตรง ๆ <span class="rp-tag rp-doc">ทีมเลือก</span> และข้อความมาจาก i18n (<code>t(...)</code>) ห้าม hard-code</li>
<li>ห้ามใช้ <code>&lt;button&gt;</code>, <code>&lt;input&gt;</code> หรือ <code>&lt;a&gt;</code> ดิบ ให้ใช้ base component ของโปรเจกต์ การอยากแต่งสไตล์เองไม่ใช่เหตุผลที่จะข้าม (ดู prop เช่น <code>buttonClass</code>, <code>class</code> และ variant ก่อน) ใช้ HTML ดิบได้เฉพาะเมื่อ component รองรับกรณีนั้นไม่ได้</li>
<li><code>components/</code> auto-import ด้วย <code>pathPrefix: false</code> (ชื่อ component = ชื่อไฟล์ ไม่มี prefix ของโฟลเดอร์) ถ้าสอง component ชื่อซ้ำกัน ให้ import ชัดเจนจาก <code>'#components'</code> ด้วย alias</li>
</ul>
<h4>ความเป็นเจ้าของ feature</h4>
<ul>
<li>หน้าหนึ่งแสดงข้อมูลของ feature อื่นได้แค่สรุปพร้อมลิงก์ไป route ของ feature นั้น ห้ามแก้ ลบ กรอง หรือแบ่งหน้า record ของ feature นั้น (รวมถึง dashboard, home และหน้า overview)</li>
<li>ตัวเลขนับและยอดรวมมาจากการอ่าน API แบบ aggregate ครั้งเดียว ห้ามดึงแถวมานับเอง</li>
<li>ถ้าสรุปต้องอ้างถึง feature ที่ยังไม่มีหน้า ต้องสร้างหน้านั้นในงานเดียวกัน</li>
</ul>
<h4>Resource ที่จำกัดตาม role</h4>
<ul>
<li>resource ที่จำกัดตาม role ประกอบด้วยหน้า list + หน้าแก้ไข form แก้ไขเป็น component เฉพาะ และเมื่อบันทึกสำเร็จ → <code>navigateTo('/&lt;role&gt;/&lt;resource&gt;')</code></li>
<li>การดึงรายละเอียดที่ต้องใช้มากกว่า id ของ record ให้รับ scoping key เป็น query param แบบบังคับ และอ่านใน <code>onMounted</code></li>
<li>งานที่ทำลายข้อมูลส่ง <code>actorPassword</code> ใน body ผ่าน password-confirm modal หน้าแค่เก็บค่า และ server ตรวจซ้ำ</li>
<li>route segment เป็นแบบอิงไฟล์ (<code>[id]</code>, <code>[scopeId]</code>) ไม่ใช่ <code>:&lt;entity&gt;Id</code> แบบ backend และ path ของ resource เป็น kebab-case</li>
</ul>
</details>
<details class="rp-card" id="component-patterns">
<summary><b>รูปแบบ Component</b> <code>frontend/component-patterns-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>components/**</code> <code>pages/**</code> <code>composables/**</code> <code>stores/**</code></p>
<p class="rp-cap">เขียนสำหรับ Vue 3.5, Nuxt UI 3.3 · 2026-12</p>
<p class="rp-cap">ตรวจเทียบกับ Vue style guide · เอกสาร Nuxt UI v3</p>
<h4>Component สองระดับ</h4>
<ul>
<li>base component ระดับ global (ไม่มีความหมายเชิง feature เช่น <code>AppButton</code>, <code>AppCard</code>, <code>EmptyState</code>) อยู่ในโฟลเดอร์ base (<code>components/Apps/</code>) ส่วน feature component อยู่ใน <code>components/&lt;Area&gt;/&lt;Feature&gt;/</code> และชื่อ <code>&lt;Feature&gt;&lt;Thing&gt;.vue</code></li>
<li>ห้าม import component ของ feature อื่น ให้ copy มาไว้ใน feature ที่ใช้ภายใต้ prefix ของ feature นั้น ห้ามทำ feature component ให้เป็นแบบทั่วไปเพียงเพราะ feature ที่สองอยากใช้ การยกขึ้นเป็น base เป็นการตัดสินใจโดยเจตนา และทำได้เฉพาะ component ที่ไม่มีความหมายเชิง feature</li>
<li>การ copy ซ้ำใช้กับ component เท่านั้น ส่วน type, interface และ utils มีที่เดียวและใช้ร่วมกัน</li>
</ul>
<h4>ตาม Vue style guide</h4>
<ul>
<li>ชื่อ component มีหลายคำ</li>
<li>ห้ามใช้ <code>v-if</code> กับ <code>v-for</code> บน element เดียวกัน ให้กรองใน computed หรือครอบด้วย <code>&lt;template v-for&gt;</code></li>
<li>child ที่ผูกแน่นกับ parent ใช้ชื่อ parent นำหน้า (<code>TodoListItem</code>)</li>
<li>component ที่ไม่มีเนื้อหาให้เขียนแบบปิดตัวเอง</li>
<li>prop เป็น camelCase ใน script และกำหนด type อย่างละเอียด (<code>typescript-best-practices-project.md</code>)</li>
</ul>
<h4>Modal</h4>
<ul>
<li>ทุก modal เปิดผ่าน composable modal แบบ promise ตัวเดียวของโปรเจกต์ (<code>useAppModal</code>) โดย <code>ModalRenderer</code> ใน <code>app.vue</code> เป็นคน render หน้าไม่ mount modal ใน template เอง</li>
<li><code>const confirmed = await modal.open&lt;T&gt;(Component, { props }); if (!confirmed) return</code></li>
<li><code>isOpen</code> และ <code>isLoading</code> มาจาก renderer ไม่ส่งผ่าน prop และไม่มี ref flag แยกต่อ modal</li>
<li>component ของ modal ถูก import และส่งเป็น component reference ห้ามส่งเป็น string</li>
<li><code>modal.setLoading(true)</code> ก่อนเรียก async, <code>setLoading(false)</code> ใน finally และ <code>modal.close()</code> เมื่อสำเร็จ</li>
<li>ระหว่างที่ API ของ modal ทำงาน modal ปิดไม่ได้: ปุ่ม action ถูก disable ไม่มีปุ่มปิด ไม่ปิดเมื่อคลิกข้างนอกหรือกด Esc ปิดได้หลัง response สำเร็จเท่านั้น ถ้า error ให้เปิดค้างไว้ให้ผู้ใช้ลองใหม่</li>
</ul>
<h4>การยืนยัน</h4>
<ul>
<li>มีสองแบบ: confirm modal (ไม่ใช้รหัสผ่าน) · password-confirm modal (endpoint ต้องการ <code>actorPassword</code> และแสดง form รหัสผ่านเสมอ)</li>
<li><code>title</code> และ <code>description</code> ส่งเป็น prop เสมอ ห้ามใช้ค่า default ภายใน</li>
<li>server ตรวจรหัสผ่านซ้ำ modal แค่เก็บค่า</li>
</ul>
<h4>ตาราง list</h4>
<ul>
<li>แต่ละ role หรือ scope มี component ตาราง list ของตัวเอง ทุกตัวใช้ prop <code>columns</code>, <code>dataList</code>, <code>pagination</code>, <code>isLoading</code>, <code>sortBy</code>, <code>sortOrder</code>, <code>getRowItems</code> และ emit <code>sort-change</code> กับ <code>update:pagination</code></li>
<li>ค่า field ของ column เป็นชื่อที่แสดง และ <code>SORT_FIELD_MAP</code> ระดับหน้าแปลงเป็นชื่อ sort ของ API ก่อนเรียก</li>
</ul>
<h4>Loading แบบคลุมทั้งพื้นที่</h4>
<ul>
<li>overlay อยู่ในกล่องที่เป็น <code>relative isolate</code> และมี z-index ของตัวเอง ห้ามมี overlay ที่ไม่มีกล่องนี้</li>
</ul>
</details>
<details class="rp-card" id="composable-patterns">
<summary><b>รูปแบบ Composable</b> <code>frontend/composable-patterns-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>composables/**</code> <code>**/use*.ts</code></p>
<p class="rp-cap">เขียนสำหรับ Vue 3.5, Nuxt 3.21 · 2026-12</p>
<p class="rp-cap">ตรวจเทียบกับ Vue composables guide</p>
<h4>ไฟล์และชื่อ</h4>
<ul>
<li>หนึ่ง <code>use&lt;Domain&gt;Service.ts</code> ต่อโฟลเดอร์ domain เก็บ hook ที่ใช้ service ของ domain นั้น composable แบบอื่น (guard, ตัวแปลง option, composition) มี <code>use&lt;Name&gt;.ts</code> ของตัวเองในโฟลเดอร์ domain และตัวที่ใช้ทั้งแอป (toast, captcha, รายงาน error) อยู่ที่ราก <code>composables/</code></li>
<li>hook ใหม่ตั้งชื่อ <code>use&lt;Domain&gt;&lt;Op&gt;</code>: camelCase ไม่มีคำว่า Service ตรงกลาง และไม่ใช่ชื่อ operation เปล่า ๆ ชื่อเก่าเปลี่ยนเมื่อแตะไฟล์นั้นเท่านั้น ห้าม rename ทีละมาก ๆ</li>
<li><code>composables/**</code> auto-import ห้าม import composable เอง</li>
</ul>
<h4>รูปร่างของ hook</h4>
<ul>
<li>hook มี state และทำทีละ operation: เป็นเจ้าของ state สร้าง service class ที่ต้องใช้ และเปิด action + handler ออกมา ห้ามเป็น wrapper บาง ๆ ที่คืน service instance ห้ามมี god-hook หน้าประกอบเองจาก hook ที่ใช้</li>
<li>คืน object ธรรมดาที่มี ref ห้ามคืน reactive object (เพื่อให้ destructure แล้วยัง reactive)</li>
<li>input ที่เปลี่ยนได้เป็น ref หรือ getter และอ่านด้วย <code>toValue()</code> ใน <code>watch</code> หรือ <code>watchEffect</code> เพื่อให้ hook รันใหม่ ส่วน id ที่ไม่เปลี่ยนเป็นค่าธรรมดาได้</li>
<li>action hook: เป็นเจ้าของ <code>isLoading</code> ครอบการเรียก service ด้วย try/finally (ไม่ใช่ try/catch) reset flag ใน finally และปล่อย error ไปถึงหน้า</li>
<li>list hook: เป็นเจ้าของ <code>pagination</code>, <code>sortState</code> และ <code>filterState</code> ด้วย และเปิด <code>handlePaginationChange</code> / <code>handleSearch</code> / <code>handleSortingChange</code> ส่วน helper (<code>createPaginationState</code>, <code>createSortState</code>, <code>applyPaginationChange</code>, <code>getNextSortState</code>) มาจาก <code>utils/</code></li>
<li>composition hook สร้างหนึ่ง hook ต่อหนึ่งเรื่อง แล้วเปิดพื้นผิวที่รวมกันออกมา</li>
</ul>
<h4>ขอบเขต</h4>
<ul>
<li>hook เป็นเจ้าของ data ref, <code>isLoading</code> / <code>isFetching</code>, pagination, sort และ filter ส่วนหน้าเป็นเจ้าของการแสดง modal การเลือก toast และ <code>navigateTo</code></li>
<li>ห้ามมี toast และ i18n ใน hook หน้าเป็นคนแปล key และยิง toast หลัง promise resolve</li>
<li>เรียก hook ได้ใน <code>&lt;script setup&gt;</code> (หรือ <code>setup()</code>) แบบ synchronous เท่านั้น ถ้าอยู่หลัง await เรียกได้เฉพาะใน <code>&lt;script setup&gt;</code></li>
<li>side effect ต่อ DOM เริ่มใน <code>onMounted</code> และเก็บกวาดใน <code>onUnmounted</code></li>
<li>ค่าคงที่และ helper บริสุทธิ์ระดับ module นิยามครั้งเดียว state ระดับ module ที่ใช้ร่วมได้เฉพาะ singleton จริง ๆ (เช่น <code>scriptLoaded</code> ของตัวโหลด script)</li>
</ul>
</details>
<details class="rp-card" id="state-management">
<summary><b>State management (Pinia)</b> <code>frontend/state-management-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>stores/**</code> <code>**/*.vue</code> <code>composables/**/*.ts</code> <code>pages/**</code> <code>components/**</code></p>
<p class="rp-cap">เขียนสำหรับ Pinia via @pinia/nuxt 0.10, pinia-plugin-persistedstate 4.7 · 2026-12</p>
<p class="rp-cap">ตรวจเทียบกับ เอกสาร Pinia และ persistedstate</p>
<h4>ใช้ store เมื่อไร</h4>
<ul>
<li>store เก็บ state ระดับ global ที่ใช้ข้ามหลายส่วนเท่านั้น ส่วนข้อมูล list ของหน้า pagination การแสดง modal input ของ form และ id ที่เลือก เก็บไว้ในหน้า</li>
<li>มี store ให้น้อย store ใหม่ต้องมี state ที่เป็น global จริง</li>
</ul>
<h4>การนิยาม store</h4>
<ul>
<li>ใช้ option store (state, getters, actions) ห้ามใช้ setup store <span class="rp-tag rp-doc">ทีมเลือก</span> เพราะ setup store ต้องคืนทุกฟิลด์ของ state และต้องเขียน <code>$reset</code> เอง</li>
<li><code>state: (): I&lt;Store&gt;State =&gt; ({ ... })</code> ประกาศ return type ให้ทุกฟิลด์มี type จากการประกาศ (รวมค่าว่าง <code>[]</code> และ <code>null</code>) ห้าม <code>any</code> ห้าม cast</li>
<li>store ใน <code>stores/</code> auto-import โฟลเดอร์ซ้อนต้องตั้ง <code>storesDirs</code> ใน <code>nuxt.config</code></li>
</ul>
<h4>Getter</h4>
<ul>
<li>getter ที่ใช้ <code>this</code> เป็น function ปกติพร้อม return type ระบุชัด</li>
<li>getter ที่รับ argument จะคืน function และไม่ถูก cache</li>
</ul>
<h4>Action</h4>
<ul>
<li>action แบบ async เรียก service ส่วนการจัดการ error อยู่ในหน้า</li>
<li>ห้ามมี toast การนำทาง router หรือ i18n ใน action</li>
<li>action ใช้ store อื่นได้</li>
</ul>
<h4>การใช้ store</h4>
<ul>
<li>เรียก <code>useXStore()</code> ใน <code>&lt;script setup&gt;</code>, composable หรือภายใน function ห้ามเรียกระดับ module (จะล้มเพราะ Pinia ยังไม่ติดตั้ง)</li>
<li>ใช้ <code>storeToRefs()</code> กับ state และ getter และ destructure action ได้ตรง ๆ ถ้า destructure state โดยไม่ใช้ <code>storeToRefs</code> จะเสีย reactivity</li>
</ul>
<h4>Persistence (pinia-plugin-persistedstate)</h4>
<ul>
<li>persist เฉพาะสิ่งที่ต้องอยู่รอดหลัง refresh โดยระบุด้วย <code>pick</code> (<code>omit</code> คือแบบกลับกัน และไม่มีแบบไหนที่ persist ทั้งหมด)</li>
<li>ห้าม persist ลง browser storage ใด ๆ (localStorage, sessionStorage, cookie ที่ JS ตั้ง): token ทุกชนิด credential หรือรหัสผ่าน และข้อมูลส่วนบุคคล (ชื่อ, email, โทรศัพท์, ที่อยู่, เลขบัตรประชาชน, วันเกิด)</li>
<li>id ภายใน (<code>userId</code>, <code>roleId</code>) และ flag persist ได้</li>
<li>ห้าม persist loading flag, state ชั่วคราวของ UI หรือข้อมูลที่ดึงใหม่ตอนโหลด</li>
<li>session อยู่ใน cookie แบบ httpOnly ที่ API ตั้ง แอปไม่เก็บ token หลัง refresh ให้ดึงข้อมูลผู้ใช้จาก API ใหม่</li>
</ul>
</details>
<details class="rp-card" id="interface-patterns">
<summary><b>รูปแบบ Interface</b> <code>frontend/interface-patterns-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>interfaces/**</code> <code>services/**</code> <code>composables/**</code></p>
<p class="rp-cap">เขียนสำหรับ TypeScript 5.9 · 2026-12</p>
<p class="rp-cap">ตรวจเทียบกับ TypeScript handbook</p>
<h4>โฟลเดอร์</h4>
<div class="rp-scroll">
<table>
<thead><tr><th>โฟลเดอร์</th><th>เก็บอะไร</th></tr></thead>
<tbody>
<tr><td><code>interfaces/common/</code></td><td>wrapper ของ API, pagination, filter, option, prop ของ UI component (มี barrel <code>index.ts</code>)</td></tr>
<tr><td><code>interfaces/forms/</code></td><td>shape ของ form ที่ไม่มี schema รองรับ (state ของ filter, การจัดกลุ่มตอน submit)</td></tr>
<tr><td><code>interfaces/services/</code></td><td>สัญญา request และ response หนึ่งไฟล์ต่อ service class</td></tr>
<tr><td><code>interfaces/shared/</code></td><td>domain model ที่ใช้ข้าม feature (มี barrel <code>index.ts</code>)</td></tr>
</tbody>
</table>
</div>
<ul>
<li>สัญญา TypeScript ฝั่ง client ทุกตัวอยู่ในสี่โฟลเดอร์นี้</li>
<li>form ที่มี schema ใน <code>schema/form/</code> ใช้ type จาก schema (<code>form-validation-project.md</code>) และ <code>forms/</code> ห้ามซ้ำ shape นั้น</li>
<li><code>common/index.ts</code> และ <code>shared/index.ts</code> เป็น barrel ส่วน <code>services/</code> ไม่มี barrel ให้ import ตามไฟล์ และชื่อไฟล์เป็น PascalCase</li>
<li>ใน repo แบบ nitro type ของ <code>server/</code> ตาม <code>input-validation-project.md</code> (<code>S*Request</code> / <code>T*Request</code>) ส่วน <code>interfaces/</code> เป็นของฝั่ง client</li>
</ul>
<h4>ชื่อ</h4>
<ul>
<li>object shape เป็น interface (<code>I*</code>) ใช้ type alias (<code>T*</code>) เฉพาะสิ่งที่ interface ทำไม่ได้: union, literal union (<code>TSortOrder</code>), mapped type</li>
<li>suffix เป็นตัวบอกโฟลเดอร์: Request / Response → <code>services/</code> · Item / Detail → <code>shared/</code> · Data / Form → <code>forms/</code> · State → <code>shared/</code> หรือ <code>common/</code> · Options → <code>common/</code> · ไม่มี suffix = domain entity ใน <code>shared/</code></li>
</ul>
<h4>รูปร่าง</h4>
<ul>
<li>shape ที่ใช้ร่วมใช้การขยาย (<code>interface B extends A</code>) ห้ามประกาศซ้ำหรือ pick (<code>typescript-best-practices-project.md</code>)</li>
<li>list request ขยาย <code>IPaginationRequest</code> ห้ามประกาศ <code>page</code>, <code>limit</code>, <code>sort</code>, <code>sortBy</code> หรือ <code>searchString</code> ซ้ำ ถ้าไม่มี filter เพิ่มให้ใช้ <code>IPaginationRequest</code> เลย</li>
<li>response แบบแบ่งหน้าเป็น alias ของ <code>IListResponse&lt;T&gt;</code> ห้ามเขียน <code>{ rows, pagination }</code> เอง</li>
<li>response แบน ห้ามมี wrapper <code>data</code> ซ้อน (<code>$api</code> แกะ <code>response.result.data</code> ให้แล้ว)</li>
<li>ใช้ <code>IMessageResponse</code>, <code>IActorPasswordRequest</code> และ <code>ITeamMemberRequest</code> จาก <code>~/interfaces/common</code> และ shape ซ้อนจาก <code>shared/</code> ซ้ำได้เลย ห้ามมีสำเนาแยกต่อ service</li>
<li>pagination แยกฝั่ง API กับ UI: <code>IPaginationRequest</code> / <code>IPaginationResponse</code> เป็น shape ของ API ส่วน <code>IPaginationState</code> (<code>pageIndex</code>, <code>pageSize</code>, <code>total</code>) และ <code>ISortState</code> เป็น state ของตาราง</li>
<li>form model เป็น shape ของ input บน UI: แบน ฟิลด์ optional สำหรับแก้บางส่วน ห้ามขยาย request, response หรือ domain type หน้าเป็นคนแปลง form เป็น request ตอน submit</li>
<li>ใช้ generic สามตัวนี้ซ้ำ ห้ามสร้างตัวคู่ขนาน: <code>IListResponse&lt;T&gt;</code> · <code>ISearchTabState&lt;T&gt;</code> · <code>IColumn&lt;T extends TTableRow = TTableRow&gt;</code></li>
</ul>
<h4>Import</h4>
<ul>
<li>ใช้ alias <code>~/interfaces/...</code> คู่กับ <code>import type { ... }</code> เสมอ ห้ามใช้ path แบบ relative</li>
<li>จุดที่ละเมิดอยู่แล้วแต่เดิม (wrapper <code>{ rows: T[] }</code> ที่เขียนเอง, response ที่ซ้ำ form model) คงไว้จนกว่าจะแตะไฟล์นั้น ห้าม copy ไปใช้ต่อ</li>
</ul>
</details>
<details class="rp-card" id="form-validation">
<summary><b>ตรวจ Form</b> <code>frontend/form-validation-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>schema/**</code> <code>components/**/*Form/**</code> <code>pages/**/*.vue</code></p>
<p class="rp-cap">เขียนสำหรับ Zod 4.6, Nuxt UI 3.3 · 2026-12</p>
<p class="rp-cap">ตรวจเทียบกับ zod.dev · เอกสาร Form ของ Nuxt UI v3</p>
<h4>Schema</h4>
<ul>
<li>form schema อยู่ใน <code>schema/form/</code> หนึ่งไฟล์ต่อ form และตั้งชื่อตาม <code>naming-core-project.md</code></li>
<li>type ของ form infer จาก schema (<code>z.infer</code>) ห้ามเขียน interface ซ้ำ shape เดียวกัน</li>
<li>format ใช้รูปแบบระดับบนของ Zod 4 (<code>z.email()</code>, <code>z.url()</code>, <code>z.uuid()</code>) ห้ามใช้ <code>z.string().email()</code> ที่เลิกใช้แล้ว</li>
</ul>
<h4>เหตุผลของ error</h4>
<ul>
<li>ทุก check มีเหตุผล: type ของฟิลด์ (<code>z.string(...)</code>, <code>z.number(...)</code>) และทุก min, max, length, format, regex, refine ต้องส่งข้อความ error ที่ไม่ว่าง ห้ามใช้ข้อความ default ของ Zod ห้าม string ว่าง</li>
<li>เหตุผลส่งเป็น string หรือ <code>{ error }</code> ห้ามใช้ param <code>message</code> ที่เลิกใช้แล้ว</li>
<li>โปรเจกต์หลายภาษา: ทุกเหตุผลเป็น key <code>t(...)</code> ที่มีข้อความในทุกไฟล์ภาษา ห้าม hard-code และห้ามมี key ที่ขาดในภาษาใด</li>
</ul>
<h4>Normalise (form schema เป็นที่เดียว)</h4>
<ul>
<li><code>.trim()</code> ทุกฟิลด์ข้อความ</li>
<li><code>.toLowerCase()</code> เฉพาะที่ตัวพิมพ์ไม่ควรมีผล: email, code, lookup key ห้ามใช้กับรหัสผ่าน ชื่อ หรือข้อความที่แสดงกลับตามเดิม</li>
<li>ห้าม <code>.trim()</code> หรือ <code>.toLowerCase()</code> ใน <code>handle*</code> ของ component, composable, service หรือ store ให้ส่งค่าผ่านไปโดยไม่แตะ</li>
<li><code>transform</code> ของ <code>UForm</code> เปิดไว้ (ค่าเริ่มต้น): ตอน submit ค่าที่ทำความสะอาดแล้วจะแทน state และ handler ส่ง <code>event.data</code></li>
<li>server ทำความสะอาดอีกครั้งที่ boundary ของตัวเอง แต่ละฝั่งดูแล input ของตัวเอง ห้ามทำซ้ำสองครั้งในฝั่งเดียวกัน</li>
</ul>
<h4>ภาษา (locale)</h4>
<ul>
<li>โปรเจกต์หลายภาษา (ใช้ <code>useI18n()</code>): schema เป็น factory ชื่อ <code>use&lt;Form&gt;Validation</code> ที่เรียก <code>useI18n()</code> และคืน <code>computed(() =&gt; z.object(...))</code> เพื่อให้เหตุผลเปลี่ยนตามภาษา</li>
<li>เรียก factory นี้ใน <code>&lt;script setup&gt;</code> เท่านั้น และผูกเป็น <code>:schema</code> ของ <code>UForm</code> โดย template จะแกะ computed เอง</li>
<li>โปรเจกต์ภาษาเดียว: export <code>z.object</code> ตรง ๆ ไม่มี computed ไม่มี <code>useI18n()</code></li>
</ul>
</details>
<details class="rp-card" id="vue-reactivity">
<summary><b>Vue reactivity</b> <code>frontend/vue-reactivity-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>**/*.vue</code> <code>composables/**/*.ts</code></p>
<p class="rp-cap">เขียนสำหรับ Vue 3.5 · 2026-12</p>
<p class="rp-cap">ตรวจเทียบกับ เอกสาร vuejs.org</p>
<h4>State</h4>
<ul>
<li>ใช้ <code>ref</code> เป็นหลักกับ reactive state ทั้งหมด (เป็น API หลักตามเอกสาร Vue) ใช้ <code>reactive</code> เฉพาะ object ที่รูปตายตัว ไม่ถูกแทนทั้งก้อน และไม่ถูก destructure</li>
<li>ใช้ <code>shallowRef</code> เฉพาะเมื่อ <code>.value</code> ถูกแทนทั้งก้อน ถ้าแก้ฟิลด์ข้างในต้องใช้ <code>ref</code></li>
<li>แทนสมาชิก array แบบ immutable (<code>.map</code>) และ destructure reactive ด้วย <code>toRefs</code></li>
<li>เช็ก return type ของ composable ก่อน destructure</li>
</ul>
<h4>Prop</h4>
<ul>
<li>ห้ามแก้ prop ให้ emit event หรือใช้ <code>defineModel</code></li>
<li>watch prop ผ่าน getter: <code>watch(() =&gt; props.x, ...)</code> prop ที่ destructure แล้ว (Vue 3.5+) ก็ต้องใช้ getter: <code>watch(() =&gt; x, ...)</code></li>
</ul>
<h4>Computed และ watch</h4>
<ul>
<li><code>computed</code> ต้องบริสุทธิ์: ไม่มี side effect ไม่มี async (fetch ใน computed จะวนไม่จบ) งาน async ให้อยู่ใน <code>onMounted</code> + ref</li>
<li>ค่าที่ได้จาก reactive state เป็น computed (<code>code-style-project.md</code>)</li>
<li>ใช้ <code>watch</code> มากกว่า <code>watchEffect</code> เมื่อสนใจแค่บางค่า</li>
<li>ห้าม watch ซ้อน watch ให้ใช้ computed หรือ watch หลายแหล่งตัวเดียว</li>
<li>option ของ watch: <code>immediate</code> · <code>deep</code> (เลี่ยงกับ object ใหญ่) · <code>once</code> · <code>flush: 'post'</code></li>
<li>watcher ที่เริ่มงาน async ต้องยกเลิกงานเก่าที่ค้าง: <code>onWatcherCleanup</code> (Vue 3.5+) หรือ <code>AbortController</code></li>
</ul>
<h4>Lifecycle</h4>
<ul>
<li>lifecycle hook อยู่ท้ายสุดใน <code>&lt;script setup&gt;</code> หลัง state ทั้งหมด</li>
<li>ห้าม await ระดับบนสุดของ <code>&lt;script setup&gt;</code> ให้ fetch ใน <code>onMounted</code> (ยกเว้น repo ที่เป็น SSR)</li>
<li>ทุก <code>addEventListener</code> ใน <code>onMounted</code> ต้องมี <code>removeEventListener</code> ใน <code>onUnmounted</code></li>
<li>ใช้ <code>onMounted</code> มากกว่า <code>onBeforeMount</code> และ <code>onUnmounted</code> มากกว่า <code>onBeforeUnmount</code> เว้นแต่ DOM ยังต้องอยู่</li>
<li><code>await nextTick()</code> ก่อนแตะ DOM หลังค่า reactive เปลี่ยน</li>
</ul>
<h4>Template ref และ list</h4>
<ul>
<li>template ref ใช้ <code>useTemplateRef('name')</code> (Vue 3.5+) และอ่านด้วย <code>?.</code> ref ของ component มี type <code>InstanceType&lt;typeof Component&gt;</code> และเรียกได้เฉพาะ method ที่ component expose</li>
<li>ทุก <code>v-for</code> มี <code>:key</code> ที่คงที่และไม่ซ้ำ จาก id ของ entity ห้ามใช้ index ของ array</li>
<li>ใช้ <code>v-memo</code> เฉพาะ list ที่หนักจริง</li>
</ul>
</details>
<details class="rp-card" id="code-style">
<summary><b>Code style ของ Vue</b> <code>frontend/code-style-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>**/*.vue</code> <code>composables/**</code> <code>assets/css/**</code></p>
<p class="rp-cap">เขียนสำหรับ Vue 3.5, Nuxt 3.21 · 2026-12</p>
<h4>ลำดับใน <code>&lt;script setup lang="ts"&gt;</code> (ห้ามมี comment แบ่งส่วนในโค้ด)</h4>
<ol>
<li>import: เฉพาะ type (composable, component, Vue และ Nuxt ถูก auto-import แล้ว)</li>
<li><code>definePageMeta</code>, <code>defineProps</code>, <code>defineEmits</code></li>
<li>composable (i18n, toast, route, composable ของ feature)</li>
<li>store</li>
<li>ref (primitive, boolean)</li>
<li>reactive state (object)</li>
<li>computed (derived state เท่านั้น ไม่มี side effect)</li>
<li>watcher</li>
<li>helper (function บริสุทธิ์ของ component นี้)</li>
<li>function ดึงข้อมูล</li>
<li>event handler จัดกลุ่มตาม feature หรือ modal</li>
<li>lifecycle hook อยู่ท้ายสุด</li>
</ol>
<h4>กฎ</h4>
<ul>
<li>ค่าที่ได้จาก reactive state เป็น computed ห้ามใช้ ternary: ใน template ห้าม <code>{{ isAdmin ? a : b }}</code> หรือ <code>:label="x ? a : b"</code> ให้ bind computed · ใน script ห้าม <code>const label = isAdmin.value ? a : b</code> (เป็นค่าครั้งเดียวที่ไม่อัปเดต) ให้ใช้ <code>computed(() =&gt; ...)</code> · class แบบมีเงื่อนไขยังใช้ <code>:class</code> แบบ object หรือ array (<code>tailwind-patterns-project.md</code>)</li>
<li>loading flag ต้อง reset ใน try/finally ห้ามใช้ try/catch ที่แค่ reset flag เมื่อมีตัวจัดการ API error รวมอยู่แล้ว ส่วน flag ที่ composable เป็นเจ้าของ ให้ reset ใน composable</li>
<li>action ของแถวในตารางมาจาก factory <code>getRowItems(item)</code> และ <code>DROPDOWN_ITEM_CLASS</code> นิยามครั้งเดียวระดับ module</li>
</ul>
</details>
<details class="rp-card" id="tailwind-patterns">
<summary><b>Tailwind</b> <code>frontend/tailwind-patterns-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>**/*.vue</code> <code>assets/css/**</code></p>
<p class="rp-cap">เขียนสำหรับ Tailwind CSS v4 (ผ่าน @nuxt/ui 3.3) · 2026-12</p>
<p class="rp-cap">ตรวจเทียบกับ เอกสาร tailwindcss.com v4</p>
<h4>Token และค่า</h4>
<ul>
<li>สี ขนาด และ spacing มาจาก token ใน <code>@theme</code> token สร้าง utility ให้เอง (<code>--color-mint-500</code> → <code>bg-mint-500</code>) ชื่อ token ในกฎเป็นแค่ตัวอย่าง</li>
<li>spacing ใช้ได้ทุกขั้นของ scale โดยไม่ต้องมีวงเล็บ (<code>p-13</code>, <code>w-17</code>, <code>p-1.5</code>)</li>
<li>ห้ามใช้ค่าใน <code>[bracket]</code> กับขนาด spacing หรือสี ให้เพิ่ม token แทน property CSS ที่ใช้ครั้งเดียวจริง ๆ ใช้วงเล็บได้พร้อม comment บอกเหตุผล</li>
<li>ห้ามใช้ <code>style=</code> แบบ inline กับ spacing ขนาด หรือสีที่คงที่ ค่าที่มาจาก API หรือฐานข้อมูลให้ใส่ใน CSS variable แบบ inline แล้วใช้ผ่าน utility: <code>:style="{ '--bar-width': widthPct }"</code> คู่กับ class <code>w-(--bar-width)</code></li>
</ul>
<h4>Dark mode</h4>
<ul>
<li>ห้ามใช้ variant <code>dark:</code> ใน template ให้ token เชิงความหมายสลับค่าตามโหมดเอง <span class="rp-tag rp-doc">ทีมเลือก</span></li>
<li>สีใหม่ใน <code>@theme</code> ต้องนิยามทั้งค่า light และ dark (ถ้าไม่มีค่า dark จะได้ค่าว่าง)</li>
</ul>
<h4>Style</h4>
<ul>
<li>ห้ามมี <code>&lt;style&gt;</code> หรือ <code>&lt;style scoped&gt;</code> ถ้าต้องใช้ selector ซับซ้อนแปลว่าต้องจัดโครง template ใหม่</li>
<li>ข้อยกเว้นเดียว: wrapper ที่ครอบ widget ของ third-party (editor, chart, map) มี <code>&lt;style&gt;</code> ได้เฉพาะ selector ของ vendor ใน wrapper นั้น และเริ่มด้วย comment หนึ่งบรรทัดบอกชื่อ vendor และเหตุผล</li>
<li>class ที่ซ้ำกัน: render จาก loop ก่อน ชุดที่ซ้ำ 3 ครั้งขึ้นไปให้กลายเป็น component และห้ามใช้ <code>@apply</code></li>
<li>ลำดับ class ถูกจัดโดย <code>prettier-plugin-tailwindcss</code> ห้ามเรียงเอง</li>
</ul>
<h4>Layout และ state</h4>
<ul>
<li>mobile first: ไม่มี prefix = มือถือ แล้วเพิ่มทับขึ้นไปด้วย <code>sm</code> 640 · <code>md</code> 768 · <code>lg</code> 1024 · <code>xl</code> 1280 · <code>2xl</code> 1536</li>
<li>แต่ง state ที่โต้ตอบได้ทุกแบบ: hover, focus, disabled และ ring ใช้ <code>focus-visible:</code> <span class="rp-tag rp-doc">ทีมเลือก</span></li>
<li>transition แบบแคบ (<code>transition-colors</code>, <code>-opacity</code>, <code>-transform</code>) และใช้เวลาสั้น ห้ามใช้ <code>transition-all</code></li>
<li>class แบบมีเงื่อนไขผ่าน <code>:class</code>: ใช้ array เมื่อมีหลายเงื่อนไข และ object เมื่อสลับอย่างเดียว ห้ามใช้ template literal</li>
</ul>
</details>
<details class="rp-card" id="naming-conventions">
<summary><b>การตั้งชื่อ (frontend)</b> <code>frontend/naming-conventions-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>**/*.vue</code> <code>composables/**</code> <code>stores/**</code> <code>pages/**</code> <code>components/**</code> <code>interfaces/**</code> <code>locales/**</code></p>
<p class="rp-cap">เขียนสำหรับ Vue 3.5, Nuxt 3.21, Pinia (@pinia/nuxt 0.10) · 2026-12</p>
<p class="rp-cap">ตรวจเทียบกับ Vue style guide · Vue events guide · เอกสาร Pinia · source ของ Nuxt 3.21</p>
<p class="rp-note">เพิ่มชั้น frontend บน <code>naming-core-project.md</code></p>
<h4>ชื่อฝั่ง frontend</h4>
<ul>
<li>ทุกชื่อบอกหน้าที่ (<code>naming-core-project.md</code>) component ตั้งชื่อตามสิ่งที่มันแสดง (<code>TeamMemberTable</code>)</li>
<li><code>handle*</code> บอกเจตนาของผู้ใช้ ไม่ใช่ DOM event: <code>handleSaveUser</code> ห้ามใช้ <code>handleClick</code> หรือ <code>handleChange</code></li>
<li>ชื่อที่ framework ให้มา ให้ rename ตอน destructure: <code>const { data: teamMembers } = await useAsyncData(...)</code></li>
</ul>
<h4>ไฟล์และโฟลเดอร์</h4>
<ul>
<li>Vue component และ service class เป็น PascalCase ส่วนไฟล์ interface ดู <code>interface-patterns-project.md</code></li>
<li>ไฟล์ utility และ schema เป็น camelCase (<code>formUser.ts</code>)</li>
<li>store: <code>stores/&lt;domain&gt;.ts</code> (camelCase ไม่มี suffix Store) export <code>use&lt;Domain&gt;Store</code> และ id ของ <code>defineStore</code> คือชื่อ domain ที่ไม่ซ้ำในแอป</li>
<li>composable: ดู <code>composable-patterns-project.md</code></li>
<li>โฟลเดอร์: <code>components/</code> PascalCase · <code>composables/</code> camelCase ตาม domain · <code>pages/</code> kebab-case · <code>interfaces/</code> และ <code>schema/</code> ตัวพิมพ์เล็ก</li>
</ul>
<h4>Component (<code>pathPrefix: false</code> ชื่อ tag = ชื่อไฟล์)</h4>
<ul>
<li><code>components/Apps/</code>: base component ตัวใหม่ทุกตัวขึ้นต้นด้วย <code>App</code> (<code>AppButton</code>, <code>AppTableEmpty</code>)</li>
<li><code>components/Shared/&lt;Domain&gt;/</code>: feature ที่ทุก role ที่ login เข้าถึงได้ และ flow ก่อน login ไฟล์ชื่อ <code>&lt;Domain&gt;&lt;Thing&gt;.vue</code></li>
<li><code>components/&lt;Role&gt;/&lt;Role&gt;&lt;Domain&gt;/</code>: feature เฉพาะ role ไฟล์ชื่อ <code>&lt;Role&gt;&lt;Domain&gt;&lt;Section&gt;.vue</code> และ form อยู่ที่ <code>&lt;Role&gt;/&lt;Role&gt;Form/&lt;Role&gt;Form&lt;Domain&gt;&lt;Action&gt;.vue</code></li>
<li>component ที่ทุก role ที่ login เข้าถึงได้อยู่ใน <code>Shared/</code> ที่เดียว copy ให้ role ใดเฉพาะเมื่อมุมมองของ role นั้นต่างออกไป (เช่น action ของ admin บนหน้าอ่าน)</li>
<li>ไฟล์ใน <code>Shared/</code> ที่ยังไม่มี prefix ให้ rename เมื่อ change ย้ายหรือแก้มัน และ index ของโฟลเดอร์ที่ถูกยุบให้ใช้ชื่อโฟลเดอร์แม่</li>
<li>ชื่อต้องไม่ซ้ำทั่วทั้ง <code>components/</code> เพราะถ้าชนกัน Nuxt แค่ log warning</li>
</ul>
<h4>Function</h4>
<ul>
<li><code>handle*</code> ตัวจัดการ event ของ UI · <code>fetch*</code> อ่านจาก API · <code>get*</code> ค่าในเครื่อง ไม่เรียก API · <code>open*</code> / <code>close*</code> modal, drawer, panel · <code>create*</code> factory ของ state object · <code>format*</code> จัดรูปเพื่อแสดง · <code>is*</code> predicate และ type guard</li>
</ul>
<h4>State</h4>
<ul>
<li><code>is*</code> boolean · <code>has*</code> การมีหรือการครอบครอง · <code>selected*</code> สิ่งที่เลือกอยู่ · <code>list*</code> array ของ entity · <code>*State</code> state ที่จัดกลุ่ม · <code>*Options</code> array ของ dropdown · <code>*Ref</code> template ref</li>
</ul>
<h4>Event</h4>
<ul>
<li><code>defineEmits</code> ประกาศชื่อเป็น camelCase (<code>sortChange</code>) template ฟังแบบ kebab-case (<code>@sort-change</code>) และ <code>update:modelValue</code> ตามที่ Vue ตั้ง</li>
</ul>
<h4>ฟิลด์ API</h4>
<ul>
<li>ใช้ <code>sortBy</code> เสมอ ห้าม <code>orderBy</code> · ใช้ <code>searchString</code> เสมอ ห้าม <code>queryString</code>, <code>query</code> หรือ <code>text</code></li>
</ul>
<h4>Route</h4>
<ul>
<li>ชื่อ route คือชื่อที่ Nuxt สร้างให้: segment ของ path ต่อด้วย <code>-</code> (<code>pages/admin/users.vue</code> → <code>admin-users</code>) ห้ามตั้งชื่ออื่น</li>
<li>ชื่อโฟลเดอร์ ชื่อไฟล์ และ dynamic segment: ดู <code>page-patterns-project.md</code></li>
</ul>
<h4>i18n (โปรเจกต์หลายภาษา)</h4>
<ul>
<li>ทุกไฟล์ภาษามี key ชุดเดียวกัน key ที่ขาดในภาษาใดถือเป็น bug</li>
<li>namespace: <code>pages.&lt;area&gt;.*</code> · <code>components.*</code> · <code>toast.*</code> · <code>schema.form.*</code></li>
<li>key ที่สะกดผิดเหมือนกันทุกภาษาให้คงไว้ หรือ rename ในทุกไฟล์ภาษาและทุกจุดที่เรียกใน change เดียว</li>
</ul>
</details>
<details class="rp-card" id="unit-testing">
<summary><b>Unit test (Vitest)</b> <code>frontend/unit-testing-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>tests/unit/utils/**</code> <code>tests/unit/composables/**</code> <code>tests/unit/stores/**</code> <code>tests/unit/schema/**</code> <code>utils/**</code> <code>composables/**</code> <code>stores/**</code> <code>schema/**</code></p>
<p class="rp-cap">เขียนสำหรับ Vitest 5.1 บน Vite 7.3 · 2026-12</p>
<p class="rp-cap">ตรวจเทียบกับ vitest.dev v5.1.2 · Vue testing guide · เอกสาร testing ของ Nuxt 3.x</p>
<h4>ขอบเขต</h4>
<ul>
<li>unit test ของ Vitest ครอบ <code>utils/</code>, <code>composables/</code>, <code>stores/</code> และ <code>schema/</code> ส่วน component และ user flow พิสูจน์ด้วย Playwright (<code>e2e-testing-project.md</code>) ห้าม mount component <span class="rp-tag rp-doc">ทีมเลือก</span> (คู่มือ Vue แนะนำ component test)</li>
<li>composable ที่ใช้ lifecycle hook หรือ inject ให้ทดสอบผ่าน logic ธรรมดา ส่วนที่เป็น hook ปล่อยให้ Playwright <span class="rp-tag rp-doc">ทีมเลือก</span> (คู่มือ Vue ใช้ host component)</li>
<li>test ของ <code>server/**</code> ใน repo แบบ nitro ตาม <code>nitro-server-layer-project.md</code></li>
</ul>
<h4>Runner</h4>
<ul>
<li><code>vitest.config.ts</code>: <code>defineConfig</code> จาก <code>vitest/config</code> · alias <code>~</code> และ <code>@</code> → ราก repo · include <code>tests/unit/**/*.test.ts</code> · environment <code>node</code></li>
<li>global ของ Nuxt ถูก stub ใน <code>setupFiles</code> (<code>tests/unit/setup/&lt;name&gt;.ts</code>) ไม่โหลดผ่าน <code>@nuxt/test-utils</code> <span class="rp-tag rp-doc">ทีมเลือก</span></li>
<li>ล้าง mock ระหว่าง test: <code>clearMocks: true</code> ใน config</li>
<li>ห้ามตั้ง <code>passWithNoTests</code> repo ที่ไม่มี unit test จะทำให้ run fail</li>
<li><code>package.json</code>: <code>"test": "vitest run"</code> และ <code>commands.test</code> ใน profile รันตัวนี้</li>
</ul>
<h4>เขียน test</h4>
<ul>
<li>ไฟล์ test วางตาม path ของ source จากราก repo: <code>utils/date.ts</code> → <code>tests/unit/utils/date.test.ts</code></li>
<li>หนึ่ง <code>describe</code> ต่อหนึ่ง export title ของแต่ละ <code>it</code> บอกพฤติกรรมที่พิสูจน์ ห้ามใช้ "works" หรือ "test 1" และแถวจาก plan ตั้งชื่อ <code>AC&lt;n&gt; — …</code> / <code>CMD — …</code></li>
<li>ครอบพฤติกรรม กรณี error และกรณีขอบ ไม่ใช่แค่ happy path</li>
<li>test ของ schema ต้อง assert เหตุผลของแต่ละกรณีที่ fail ไม่ใช่แค่ว่า fail</li>
<li><code>vi.mock</code> เฉพาะที่ขอบของ module ใช้ fake timer (<code>vi.useFakeTimers</code> ซึ่ง fake <code>Date</code> ด้วย) ไม่มี network และข้อมูลมาจาก <code>tests/fixtures</code></li>
<li>bug ที่หลุดถึง UAT หรือ production ต้องได้ regression test ที่ fail ก่อนแก้และผ่านหลังแก้ ก่อนปิด ticket</li>
<li>test ที่ flaky ต้องมี ticket, label <code>flaky</code> และเจ้าของ skip ได้ไม่เกิน 5 วันทำการ ห้าม retry เพื่อซ่อน</li>
</ul>
<h4>Coverage</h4>
<ul>
<li><code>test.coverage</code>: provider <code>v8</code> · include สี่โฟลเดอร์ (+ <code>server/**</code> ใน repo แบบ nitro) เพื่อให้ไฟล์ที่ไม่มี test ถูกนับด้วย · exclude ไฟล์ที่มีแค่ type และไฟล์ที่ generate · threshold 90 สำหรับ lines, functions, branches และ statements รวมทุกไฟล์ ห้ามใช้ perFile</li>
<li><code>package.json</code>: <code>"test:coverage": "vitest run --coverage"</code> และ devDependency <code>@vitest/coverage-v8</code> เวอร์ชันเดียวกับ vitest ของ repo</li>
</ul>
</details>
<details class="rp-card" id="e2e-testing">
<summary><b>End-to-end test (Playwright)</b> <code>frontend/e2e-testing-project.md</code></summary>
<p class="rp-cap">ใช้กับไฟล์ <code>tests/spec/**</code> <code>tests/fixtures/**</code> <code>tests/helpers/**</code> <code>tests/mocks/**</code></p>
<p class="rp-cap">เขียนสำหรับ Playwright 1.64 · 2026-12</p>
<p class="rp-cap">ตรวจเทียบกับ playwright.dev: best practices, locators, auth, clock, annotations</p>
<p class="rp-note">Vitest พิสูจน์ logic ส่วน Playwright พิสูจน์ user flow การรันสองแบบ runner ที่ generate บัญชีทดสอบ และ quality scan เป็นของ hub และ test skill ไม่อยู่ในไฟล์นี้</p>
<h4>ต้องมี test เมื่อไร (Tier 1-2 บังคับ Tier 3-4 ทำได้)</h4>
<ul>
<li>ticket ที่เปลี่ยนสิ่งที่ผู้ใช้เห็นหรือทำ: หนึ่ง test ต่อหนึ่ง acceptance criterion ถ้า criterion ไม่มี test → ไม่มี PR</li>
<li>แก้ bug: test ที่ fail ก่อนแก้และผ่านหลังแก้</li>
<li>ticket integration ทั้ง flow: happy, empty, error และ access control (เว็บ static ไม่มี access control)</li>
<li>refactor ที่ไม่เปลี่ยนพฤติกรรม: test เดิมยังเขียว</li>
</ul>
<h4>ไฟล์</h4>
<ul>
<li><code>tests/spec/&lt;route&gt;.spec.ts</code> หนึ่งไฟล์ต่อ route: route ซ้อนต่อด้วย <code>-</code> (<code>org-admin-users.spec.ts</code>) dynamic segment คงชื่อ param (<code>-id</code>, <code>-slug</code>) <code>index.vue</code> ไม่เพิ่มอะไร และห้ามมี suffix ของ action (<code>-delete</code>, <code>-edit</code>)</li>
<li><code>tests/fixtures/&lt;domain&gt;.ts</code> เก็บข้อมูล · <code>tests/fixtures/index.ts</code> re-export ข้อมูลเท่านั้น · <code>tests/helpers/</code> เก็บ function ที่ไม่มีข้อมูลและไม่มี logic ของ test · <code>tests/mocks/</code> เก็บตัวแทนของการเรียกภายนอก · หนึ่ง README ต่อโฟลเดอร์</li>
<li>ไฟล์ที่ generate (<code>playwright.config.ts</code>, <code>tests/setup/**</code>, <code>tests/mocks/mock-api.ts</code>, <code>tests/fixtures/test.ts</code>, <code>tests/fixtures/quality.ts</code>) แก้ได้เมื่อเขียนเหตุผลใน PR และส่ง change เดียวกันไปที่ hub profile (หรือเปิด hub ticket ให้ generator) ไม่อย่างนั้นรอบ <code>update-all-projects</code> ถัดไปจะเขียนทับ</li>
<li>ห้ามอ่าน <code>tests/setup/.auth/</code> (มี token จริง) ให้ debug จาก title และผลลัพธ์</li>
<li><code>tests/</code> อยู่นอก ESLint และ config ของ typecheck</li>
</ul>
<h4>เขียน spec</h4>
<ul>
<li>import <code>{ test, expect }</code> จาก <code>../fixtures/test</code> ห้ามจาก <code>@playwright/test</code> (ตัวของเราทำให้ API call ที่ไม่ได้ mock fail และเบลอ email ในวิดีโอ) ข้อมูลจาก <code>../fixtures</code>, <code>mockApi</code> จาก <code>../mocks/mock-api</code> และ helper จาก <code>../helpers/&lt;file&gt;</code></li>
<li>title: <code>&lt;KEY&gt; AC&lt;n&gt; — &lt;behaviour&gt;</code> branch ของ status คือ <code>&lt;KEY&gt; AC&lt;n&gt;.&lt;status&gt;</code> และต้องได้ status นั้นจริง id ห้ามเรียงเลขใหม่</li>
<li>หนึ่งพฤติกรรมต่อหนึ่ง test ใช้ Arrange → Act → Assert และไม่มี test ที่พึ่ง state ของ test อื่น</li>
<li>ใส่ tag <code>@ui-only</code> หรือ <code>@e2e-only</code> เฉพาะเมื่อช่อง Runs ใน plan ระบุ</li>
<li>เลือก role ด้วย <code>test.use({ storageState: storageStatePath('&lt;role&gt;') })</code> ห้าม login ใน spec</li>
<li>test ที่แสดง credential จริงบนจอต้องตั้ง <code>test.use({ video: 'off' })</code></li>
</ul>
<h4>Selector</h4>
<ul>
<li><code>getByRole</code> ก่อน แล้ว <code>getByLabel</code> หรือ <code>getByText</code> แล้วจึง <code>getByTestId</code> (<code>data-testid</code> บน element) เมื่อไม่มีชื่อที่เข้าถึงได้</li>
<li>ห้ามใช้ CSS class, utility ของ Tailwind, ตำแหน่งใน DOM หรือ XPath</li>
</ul>
<h4>ข้อมูล</h4>
<ul>
<li>fixture มี type จาก <code>I*</code> response interface ของ endpoint และสมจริง (id และวันที่รูปแบบจริง ค่า enum ถูกต้อง ฟิลด์ทุกภาษาครบ)</li>
<li>รันแบบ ui: ทุก API call ตอบโดย <code>mockApi</code> ด้วยข้อมูลจาก <code>tests/fixtures</code> ห้ามใช้ record แบบ inline ห้ามใช้ข้อมูลจาก <code>e2e/fixtures</code> หรือ stories และ error ให้ mock เป็น status ที่ API คืนจริง</li>
<li>รันแบบ e2e: ไม่มี mock error สร้างขึ้นจริง (404 id ที่ไม่มี, 403 role ที่ต่ำกว่า, 401 ไม่มี session, 400/422 input ผิด) status ที่ staging คืนไม่ได้ให้เป็น <code>@ui-only</code></li>
<li>รันแบบ e2e: test สร้างข้อมูลของตัวเองชื่อ <code>e2e-\${e2eDev()}-\${Date.now()}</code> และลบใน <code>afterAll</code> ห้ามแตะข้อมูลที่ไม่ได้สร้าง assert กับข้อมูลของตัวเองหรือรูปร่างข้อมูล ห้ามนับจำนวนข้อมูลที่ใช้ร่วมบน staging</li>
<li>เว็บ static ใช้ <code>page.route</code> กับไฟล์ <code>public/</code> ใน origin เดียวกันได้ เฉพาะเพื่อตอบ list ว่างในรูปของไฟล์นั้น หรือ 404 / 500 ห้ามสร้าง record ขึ้นมาเอง</li>
</ul>
<h4>การรอและเวลา</h4>
<ul>
<li>รอ state ด้วย web-first assertion (<code>await expect(locator).toBeVisible()</code>, <code>page.waitForResponse</code>) ห้ามใช้ <code>page.waitForTimeout</code></li>
<li>หยุดเวลาด้วย <code>page.clock.setFixedTime</code> เมื่อ UI แสดงวันที่หรือนับถอยหลัง</li>
<li><code>retries</code> = 0 test ที่ flaky ต้องมี ticket, label <code>flaky</code> และเจ้าของ ใช้ <code>test.fixme</code> ได้ไม่เกิน 5 วันทำการ ห้าม retry เพื่อซ่อน</li>
</ul>
</details>`;
