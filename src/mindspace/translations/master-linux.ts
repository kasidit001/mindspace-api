import type { LabTh } from "../seeders/types";

// Thai lab text, keyed by lab id.
const th: Record<string, LabTh> = {
  "linux-01-ls-quiz": {
    "title": "ทดสอบ: ls",
    "instructions": "คำสั่งใดแสดงทุกไฟล์ รวมไฟล์ซ่อน พร้อมขนาดที่อ่านง่าย",
    "options": [
      "ls -lt",
      "ls -lah",
      "ls -R",
      "ls -r"
    ],
    "explanation": "-a รวมไฟล์ซ่อน -l ให้รูปแบบยาว และ -h แสดงขนาดอย่าง 4.0K"
  },
  "linux-02-cd-quiz": {
    "title": "ทดสอบ: cd",
    "instructions": "คุณอยู่ที่ /home/ann/projects/app คำสั่ง `cd ../..` ทำอะไร",
    "options": [
      "ไปที่ /home/ann",
      "ไปที่ /home/ann/projects",
      "ไปที่ /",
      "อยู่ที่เดิม"
    ],
    "explanation": "แต่ละ .. ขึ้นหนึ่งระดับ: app ไป projects แล้ว projects ไป ann"
  },
  "linux-03-pwd-quiz": {
    "title": "ทดสอบ: pwd",
    "instructions": "`pwd -P` แสดงอะไรที่ `pwd` ธรรมดาอาจไม่แสดง",
    "options": [
      "การใช้ดิสก์",
      "พาธจริงที่แก้ symbolic link แล้ว",
      "เจ้าของไดเรกทอรี",
      "ไดเรกทอรีก่อนหน้า"
    ],
    "explanation": "-P พิมพ์พาธ physical ตาม symlink ไปยังที่ที่ไดเรกทอรีอยู่จริง"
  },
  "linux-04-mkdir-quiz": {
    "title": "ทดสอบ: mkdir",
    "instructions": "ทำไมต้องใช้ `mkdir -p proj/src/utils`",
    "options": [
      "ทำให้ไดเรกทอรีเป็นส่วนตัว",
      "สร้างไดเรกทอรีแม่ที่ขาดและไม่ล้มเหลวหากมีอยู่แล้ว",
      "พิมพ์ทุกชื่อ",
      "คัดลอกต้นไม้ที่มีอยู่"
    ],
    "explanation": "-p สร้างสายไดเรกทอรีแม่ทั้งหมดและรันซ้ำได้ (idempotent) จึงปลอดภัย"
  },
  "linux-05-touch-quiz": {
    "title": "ทดสอบ: touch",
    "instructions": "`touch notes.txt` ทำอะไรถ้า notes.txt มีข้อความอยู่แล้ว",
    "options": [
      "ลบข้อความ",
      "อัปเดต timestamp และไม่แตะข้อความ",
      "ต่อบรรทัดว่าง",
      "ล้มเหลวด้วย error"
    ],
    "explanation": "touch เปลี่ยนเฉพาะเวลาของไฟล์ ไม่แก้เนื้อหา"
  },
  "linux-06-cp-quiz": {
    "title": "ทดสอบ: cp",
    "instructions": "คำสั่งใดคัดลอกไดเรกทอรีและเนื้อหาทั้งหมด",
    "options": [
      "cp src backup",
      "cp -r src backup",
      "cp -i src backup",
      "cp -n src backup"
    ],
    "explanation": "ไดเรกทอรีต้องใช้ -r (recursive) ถ้าไม่มี cp จะปฏิเสธด้วย 'omitting directory'"
  },
  "linux-07-mv-quiz": {
    "title": "ทดสอบ: mv",
    "instructions": "จะเปลี่ยนชื่อ report.txt เป็น final.txt ได้อย่างไร",
    "options": [
      "rename report.txt final.txt",
      "mv report.txt final.txt",
      "cp -r report.txt final.txt",
      "touch report.txt final.txt"
    ],
    "explanation": "การเปลี่ยนชื่อคือการย้ายไปชื่อใหม่: mv old new"
  },
  "linux-08-rm-quiz": {
    "title": "ทดสอบ: rm",
    "instructions": "นิสัยที่ปลอดภัยก่อนรัน `rm *.log` คืออะไร",
    "options": [
      "รัน ls *.log ก่อนเพื่อดูว่าจะตรงกับอะไร",
      "เพิ่ม -f เพื่อข้ามคำเตือน",
      "รันเป็น root",
      "ไม่ต้อง: rm มี undo"
    ],
    "explanation": "shell ขยาย glob ก่อน ls จึงแสดงสิ่งที่ rm จะลบพอดี และไม่มี undo"
  },
  "linux-09-cat-quiz": {
    "title": "ทดสอบ: cat",
    "instructions": "`cat a.txt b.txt > all.txt` ทำอะไร",
    "options": [
      "คัดลอก a.txt ทับ b.txt",
      "เขียนเนื้อหาของทั้งสองไฟล์ตามลำดับลงใน all.txt",
      "ลบ a.txt และ b.txt",
      "ต่อ all.txt ท้าย a.txt"
    ],
    "explanation": "cat ต่ออาร์กิวเมนต์ไปที่ stdout และ > ส่งเอาต์พุตนั้นเข้า all.txt"
  },
  "linux-10-less-quiz": {
    "title": "ทดสอบ: less",
    "instructions": "ใน less จะค้นหาคำว่า error ไปข้างหน้าอย่างไร",
    "options": [
      "พิมพ์ /error แล้ว Enter",
      "พิมพ์ q error",
      "พิมพ์ G error",
      "พิมพ์ :error"
    ],
    "explanation": "/ ค้นหาไปข้างหน้า (n ซ้ำ) ? ค้นหาย้อนหลัง q ออก"
  },
  "linux-11-grep-quiz": {
    "title": "ทดสอบ: grep",
    "instructions": "คำสั่งใดแสดงบรรทัดที่ไม่มีคำว่า debug",
    "options": [
      "grep -i debug app.log",
      "grep -v debug app.log",
      "grep -c debug app.log",
      "grep -l debug app.log"
    ],
    "explanation": "-v กลับการจับคู่และพิมพ์บรรทัดที่ไม่ตรง"
  },
  "linux-12-find-quiz": {
    "title": "ทดสอบ: find",
    "instructions": "คำสั่งใดหาไฟล์ที่ใหญ่กว่า 100 MB ใต้ไดเรกทอรีปัจจุบัน",
    "options": [
      "find . -size +100M",
      "find . -mtime +100",
      "grep -r 100M .",
      "ls -S 100M"
    ],
    "explanation": "-size +100M ตรงกับไฟล์ที่ใหญ่กว่า 100 เมกะไบต์"
  },
  "linux-13-chmod-quiz": {
    "title": "ทดสอบ: chmod",
    "instructions": "`chmod 644 notes.txt` ตั้งสิทธิ์อะไร",
    "options": [
      "rwxr-xr-x",
      "rw-r--r--",
      "rwx------",
      "r--r--r--"
    ],
    "explanation": "6 = rw- สำหรับเจ้าของ 4 = r-- สำหรับกลุ่ม และ 4 = r-- สำหรับคนอื่น"
  },
  "linux-14-chown-quiz": {
    "title": "ทดสอบ: chown",
    "instructions": "คำสั่งใดทำให้ผู้ใช้ www-data และกลุ่ม www-data เป็นเจ้าของ /var/www/site และทุกอย่างข้างใน",
    "options": [
      "chmod -R www-data /var/www/site",
      "sudo chown -R www-data:www-data /var/www/site",
      "chown www-data /var/www/site",
      "sudo chgrp www-data /var/www/site"
    ],
    "explanation": "chown owner:group เปลี่ยนทั้งสอง -R เรียกซ้ำ และต้องใช้ sudo เพื่อยกไฟล์ให้ผู้อื่น"
  },
  "linux-15-ps-quiz": {
    "title": "ทดสอบ: ps",
    "instructions": "คำสั่งใดแสดงทุกโปรเซสในระบบพร้อมรายละเอียด",
    "options": [
      "ps",
      "ps aux",
      "ps -p 1",
      "pgrep"
    ],
    "explanation": "ps เปล่า ๆ แสดงเฉพาะโปรเซสของเทอร์มินัลนี้ ps aux แสดงโปรเซสของทุกผู้ใช้"
  },
  "linux-16-top-quiz": {
    "title": "ทดสอบ: top",
    "instructions": "ใน top ปุ่มใดเรียงรายการโปรเซสตามการใช้หน่วยความจำ",
    "options": [
      "P",
      "M",
      "k",
      "q"
    ],
    "explanation": "M เรียงตามหน่วยความจำ P ตาม CPU k kill โปรเซส และ q ออก"
  },
  "linux-17-kill-quiz": {
    "title": "ทดสอบ: kill",
    "instructions": "โปรเซสเพิกเฉย `kill 1234` การยกระดับที่ถูกต้องคืออะไร",
    "options": [
      "kill -9 1234 หลังให้เวลามันออก",
      "rm 1234",
      "kill -l 1234",
      "top -p 1234"
    ],
    "explanation": "SIGTERM คือค่าเริ่มต้นแบบสุภาพ SIGKILL (-9) บังคับแต่ข้ามการเก็บกวาด จึงใช้เป็นอย่างสุดท้าย"
  },
  "linux-18-df-quiz": {
    "title": "ทดสอบ: df",
    "instructions": "เซิร์ฟเวอร์รายงาน 'No space left on device' แต่ df -h แสดงว่ายังมีพื้นที่ว่าง ควรตรวจอะไร",
    "options": [
      "การใช้ inode ด้วย df -i",
      "CPU load",
      "จำนวนผู้ใช้",
      "เวอร์ชันเคอร์เนล"
    ],
    "explanation": "filesystem อาจ inode (เรคคอร์ดไฟล์) หมดก่อนบล็อกหมด df -i แสดงสิ่งนี้"
  },
  "linux-19-du-quiz": {
    "title": "ทดสอบ: du",
    "instructions": "คำสั่งใดแสดงขนาดรวมของไดเรกทอรีปัจจุบันในรูปแบบอ่านง่าย",
    "options": [
      "du -sh .",
      "df -h .",
      "ls -S .",
      "du -a ."
    ],
    "explanation": "-s ให้ผลรวมสรุปหนึ่งค่า และ -h พิมพ์หน่วยที่อ่านง่าย df รายงานทั้ง filesystem ไม่ใช่โฟลเดอร์"
  },
  "linux-20-ssh-quiz": {
    "title": "ทดสอบ: ssh",
    "instructions": "ไฟล์ใดที่ไม่ควรแชร์หรือคัดลอกไปยังเซิร์ฟเวอร์เลยเมื่อตั้งค่าล็อกอิน ssh ด้วยคีย์",
    "options": [
      "คีย์ส่วนตัว (เช่น id_ed25519)",
      "คีย์สาธารณะ (id_ed25519.pub)",
      "~/.ssh/config",
      "known_hosts"
    ],
    "explanation": "เฉพาะคีย์สาธารณะที่ไปอยู่บนเซิร์ฟเวอร์ คีย์ส่วนตัวพิสูจน์ตัวตนของคุณและต้องเป็นความลับ (chmod 600)"
  }
};

export default th;
