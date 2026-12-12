import type { SeedCourse } from "./types";

const course: SeedCourse = {
  "slug": "master-linux",
  "title": "Master Linux",
  "descriptionEn": "Twenty essential Linux commands, from ls and cd to grep, chmod, ps and ssh, with the flags and habits that make them safe to use.",
  "descriptionTh": "คำสั่ง Linux จำเป็นยี่สิบคำสั่ง ตั้งแต่ ls และ cd ไปจนถึง grep, chmod, ps และ ssh พร้อม flag และนิสัยที่ทำให้ใช้ได้อย่างปลอดภัย",
  "lessons": [
    {
      "slug": "linux-01-ls",
      "titleEn": "ls: list files",
      "titleTh": "ls: แสดงรายการไฟล์",
      "order": 1,
      "sectionEn": "Looking Around",
      "sectionTh": "สำรวจระบบ",
      "contentEn": "`ls` lists what is inside a directory. It is the command you will type most often, because you cannot work with files you cannot see.\n\n```bash\nls            # names in the current directory\nls -l         # long format: permissions, owner, size, date\nls -a         # include hidden files (names starting with .)\nls -lh        # sizes in human units: 4.0K, 12M\nls -lt        # newest first\nls /var/log   # list another directory\n```\n\n## Reading the long format\n\n`-rw-r--r-- 1 ann staff 1.2K Dec 7 09:00 notes.txt` reads as: file type and permissions, link count, owner, group, size, modified time, name. A leading `d` means a directory and `l` a symbolic link.\n\n## Useful combinations\n\n`ls -lah` is the everyday choice: long, all files, readable sizes. `ls -R` lists subdirectories recursively. Add `-S` to sort by size, or `-r` to reverse any sort.\n\n## Conclusion\n\n`ls` shows names, and its flags add detail (`-l`), hidden files (`-a`) and readable sizes (`-h`). Start with `ls -lah`.",
      "contentTh": "`ls` แสดงสิ่งที่อยู่ในไดเรกทอรี เป็นคำสั่งที่คุณจะพิมพ์บ่อยที่สุด เพราะทำงานกับไฟล์ที่มองไม่เห็นไม่ได้\n\n```bash\nls            # ชื่อในไดเรกทอรีปัจจุบัน\nls -l         # รูปแบบยาว: สิทธิ์ เจ้าของ ขนาด วันที่\nls -a         # รวมไฟล์ซ่อน (ชื่อขึ้นต้นด้วย .)\nls -lh        # ขนาดเป็นหน่วยที่อ่านง่าย: 4.0K, 12M\nls -lt        # ใหม่สุดก่อน\nls /var/log   # แสดงไดเรกทอรีอื่น\n```\n\n## อ่านรูปแบบยาว\n\n`-rw-r--r-- 1 ann staff 1.2K Dec 7 09:00 notes.txt` อ่านว่า: ชนิดไฟล์และสิทธิ์ จำนวนลิงก์ เจ้าของ กลุ่ม ขนาด เวลาที่แก้ไข ชื่อ `d` นำหน้าหมายถึงไดเรกทอรี และ `l` คือ symbolic link\n\n## การรวม flag ที่มีประโยชน์\n\n`ls -lah` คือตัวเลือกประจำวัน: ยาว ทุกไฟล์ ขนาดอ่านง่าย `ls -R` แสดงไดเรกทอรีย่อยแบบเรียกซ้ำ เพิ่ม `-S` เพื่อเรียงตามขนาด หรือ `-r` เพื่อกลับลำดับ\n\n## สรุป\n\n`ls` แสดงชื่อ และ flag เพิ่มรายละเอียด (`-l`) ไฟล์ซ่อน (`-a`) และขนาดที่อ่านง่าย (`-h`) เริ่มด้วย `ls -lah`",
      "labs": [
        {
          "id": "linux-01-ls-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: ls",
          "instructions": "Which command lists all files, including hidden ones, with human-readable sizes?",
          "starterCode": "",
          "options": [
            "ls -lt",
            "ls -lah",
            "ls -R",
            "ls -r"
          ],
          "answerIndex": 1,
          "explanation": "-a includes hidden files, -l gives the long format and -h prints sizes like 4.0K."
        }
      ]
    },
    {
      "slug": "linux-02-cd",
      "titleEn": "cd: change directory",
      "titleTh": "cd: เปลี่ยนไดเรกทอรี",
      "order": 2,
      "sectionEn": "Looking Around",
      "sectionTh": "สำรวจระบบ",
      "contentEn": "`cd` moves your shell into another directory. Every other command works relative to where you are, so moving around is the first skill to learn.\n\n```bash\ncd /var/log      # absolute path: starts at /\ncd projects/app  # relative path: starts here\ncd ..            # up one level\ncd ../..         # up two levels\ncd ~             # your home directory (same as plain cd)\ncd -             # back to the previous directory\n```\n\n## Absolute and relative paths\n\nAn **absolute** path starts with `/` and means the same thing from anywhere. A **relative** path starts from the current directory. `.` is the current directory and `..` is its parent.\n\n## Spaces and tab completion\n\nIf a name has spaces, quote it (`cd \"My Files\"`) or escape them (`cd My\\ Files`). Press **Tab** to complete names: it saves typing and avoids typos. Press it twice to list the options.\n\n## Conclusion\n\n`cd path` moves you there, `cd ..` goes up, `cd -` toggles back and `cd ~` goes home. Use Tab to complete.",
      "contentTh": "`cd` ย้าย shell ของคุณเข้าไปในไดเรกทอรีอื่น คำสั่งอื่นทั้งหมดทำงานสัมพันธ์กับที่ที่คุณอยู่ การเคลื่อนที่จึงเป็นทักษะแรกที่ต้องเรียน\n\n```bash\ncd /var/log      # พาธสัมบูรณ์: เริ่มที่ /\ncd projects/app  # พาธสัมพัทธ์: เริ่มจากที่นี่\ncd ..            # ขึ้นหนึ่งระดับ\ncd ../..         # ขึ้นสองระดับ\ncd ~             # โฮมไดเรกทอรีของคุณ (เหมือน cd เปล่า ๆ)\ncd -             # กลับไปไดเรกทอรีก่อนหน้า\n```\n\n## พาธสัมบูรณ์และสัมพัทธ์\n\nพาธ **สัมบูรณ์** ขึ้นต้นด้วย `/` และมีความหมายเดียวกันจากทุกที่ พาธ **สัมพัทธ์** เริ่มจากไดเรกทอรีปัจจุบัน `.` คือไดเรกทอรีปัจจุบัน และ `..` คือไดเรกทอรีแม่\n\n## ช่องว่างและ tab completion\n\nถ้าชื่อมีช่องว่าง ให้ครอบด้วยเครื่องหมายคำพูด (`cd \"My Files\"`) หรือ escape (`cd My\\ Files`) กด **Tab** เพื่อเติมชื่อ: ประหยัดการพิมพ์และกันพิมพ์ผิด กดสองครั้งเพื่อดูตัวเลือก\n\n## สรุป\n\n`cd path` พาคุณไปที่นั่น `cd ..` ขึ้นบน `cd -` สลับกลับ และ `cd ~` กลับบ้าน ใช้ Tab เติมชื่อ",
      "labs": [
        {
          "id": "linux-02-cd-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: cd",
          "instructions": "You are in /home/ann/projects/app. What does `cd ../..` do?",
          "starterCode": "",
          "options": [
            "Moves to /home/ann",
            "Moves to /home/ann/projects",
            "Moves to /",
            "Stays in the same directory"
          ],
          "answerIndex": 0,
          "explanation": "Each .. goes up one level: app to projects, then projects to ann."
        }
      ]
    },
    {
      "slug": "linux-03-pwd",
      "titleEn": "pwd: current directory",
      "titleTh": "pwd: ไดเรกทอรีปัจจุบัน",
      "order": 3,
      "sectionEn": "Looking Around",
      "sectionTh": "สำรวจระบบ",
      "contentEn": "`pwd` (print working directory) prints the full absolute path of where you are. When a prompt is truncated or you have jumped around, it answers \"where am I?\".\n\n```bash\npwd        # /home/ann/projects/app\npwd -P     # resolve symbolic links to the real path\n```\n\n## Why it matters\n\nRelative commands act on the current directory. Running `rm -r build` in the wrong place deletes the wrong `build`. Checking with `pwd` before a destructive command is a cheap habit that prevents mistakes.\n\n## Related variables\n\nThe shell keeps the path in `$PWD` and the previous one in `$OLDPWD` (which `cd -` uses). Scripts often run `cd \"$(dirname \"$0\")\"` so they work from their own folder, regardless of where they were started.\n\n## Logical or physical\n\nIf you entered a directory through a symbolic link, plain `pwd` shows the path you typed (logical). `pwd -P` shows where it really lives (physical).\n\n## Conclusion\n\n`pwd` prints where you are. Check it before commands that change or delete files.",
      "contentTh": "`pwd` (print working directory) พิมพ์พาธสัมบูรณ์เต็มของที่ที่คุณอยู่ เมื่อ prompt ถูกตัดหรือคุณกระโดดไปมา มันตอบคำถาม \"ฉันอยู่ที่ไหน\"\n\n```bash\npwd        # /home/ann/projects/app\npwd -P     # แก้ symbolic link เป็นพาธจริง\n```\n\n## ทำไมสำคัญ\n\nคำสั่งสัมพัทธ์ทำงานกับไดเรกทอรีปัจจุบัน การรัน `rm -r build` ผิดที่ลบ `build` ผิดอัน การเช็กด้วย `pwd` ก่อนคำสั่งที่ทำลายข้อมูลเป็นนิสัยราคาถูกที่กันความผิดพลาด\n\n## ตัวแปรที่เกี่ยวข้อง\n\nshell เก็บพาธไว้ใน `$PWD` และอันก่อนหน้าใน `$OLDPWD` (ที่ `cd -` ใช้) สคริปต์มักรัน `cd \"$(dirname \"$0\")\"` เพื่อให้ทำงานจากโฟลเดอร์ของตัวเอง ไม่ว่าจะเริ่มจากที่ไหน\n\n## แบบ logical หรือ physical\n\nถ้าคุณเข้าไดเรกทอรีผ่าน symbolic link `pwd` ธรรมดาแสดงพาธที่คุณพิมพ์ (logical) `pwd -P` แสดงที่ที่มันอยู่จริง (physical)\n\n## สรุป\n\n`pwd` พิมพ์ว่าคุณอยู่ที่ไหน เช็กก่อนคำสั่งที่เปลี่ยนหรือลบไฟล์",
      "labs": [
        {
          "id": "linux-03-pwd-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: pwd",
          "instructions": "What does `pwd -P` show that plain `pwd` may not?",
          "starterCode": "",
          "options": [
            "The disk usage",
            "The real path with symbolic links resolved",
            "The owner of the directory",
            "The previous directory"
          ],
          "answerIndex": 1,
          "explanation": "-P prints the physical path, following symlinks to where the directory really is."
        }
      ]
    },
    {
      "slug": "linux-04-mkdir",
      "titleEn": "mkdir: make directory",
      "titleTh": "mkdir: สร้างไดเรกทอรี",
      "order": 4,
      "sectionEn": "Looking Around",
      "sectionTh": "สำรวจระบบ",
      "contentEn": "`mkdir` creates directories.\n\n```bash\nmkdir notes                 # one directory\nmkdir a b c                 # several at once\nmkdir -p proj/src/utils     # create parents as needed\nmkdir -m 700 private        # set permissions on creation\nmkdir -v logs               # print what was created\n```\n\n## The -p flag\n\nWithout `-p`, `mkdir proj/src/utils` fails if `proj` or `proj/src` does not exist. With `-p` it builds the whole chain and does **not** complain if the directory already exists, which makes it safe to repeat in scripts.\n\n## Brace expansion\n\nThe shell expands braces before `mkdir` runs: `mkdir -p app/{src,tests,docs}` creates three subdirectories in one command, and `mkdir 2026-{01..12}` creates twelve month folders.\n\n## Common errors\n\n`File exists` means the name is taken (by a file or directory). `Permission denied` means you cannot write in the parent. `No such file or directory` means a parent is missing: add `-p`.\n\n## Conclusion\n\n`mkdir -p` creates a whole path and is safe to rerun. Combine it with brace expansion to scaffold folders in one line.",
      "contentTh": "`mkdir` สร้างไดเรกทอรี\n\n```bash\nmkdir notes                 # หนึ่งไดเรกทอรี\nmkdir a b c                 # หลายอันพร้อมกัน\nmkdir -p proj/src/utils     # สร้างไดเรกทอรีแม่ตามต้องการ\nmkdir -m 700 private        # ตั้งสิทธิ์ตอนสร้าง\nmkdir -v logs               # พิมพ์สิ่งที่สร้าง\n```\n\n## flag -p\n\nถ้าไม่มี `-p` `mkdir proj/src/utils` ล้มเหลวหาก `proj` หรือ `proj/src` ไม่มีอยู่ เมื่อมี `-p` มันสร้างทั้งสายและ **ไม่** บ่นถ้าไดเรกทอรีมีอยู่แล้ว ทำให้รันซ้ำในสคริปต์ได้อย่างปลอดภัย\n\n## Brace expansion\n\nshell ขยายวงเล็บปีกกาก่อน `mkdir` รัน: `mkdir -p app/{src,tests,docs}` สร้างสามไดเรกทอรีย่อยในคำสั่งเดียว และ `mkdir 2026-{01..12}` สร้างโฟลเดอร์สิบสองเดือน\n\n## ข้อผิดพลาดที่พบบ่อย\n\n`File exists` หมายถึงชื่อถูกใช้แล้ว (โดยไฟล์หรือไดเรกทอรี) `Permission denied` หมายถึงคุณเขียนในไดเรกทอรีแม่ไม่ได้ `No such file or directory` หมายถึงขาดไดเรกทอรีแม่: เพิ่ม `-p`\n\n## สรุป\n\n`mkdir -p` สร้างทั้งพาธและรันซ้ำได้อย่างปลอดภัย ใช้ร่วมกับ brace expansion เพื่อสร้างโครงโฟลเดอร์ในบรรทัดเดียว",
      "labs": [
        {
          "id": "linux-04-mkdir-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: mkdir",
          "instructions": "Why use `mkdir -p proj/src/utils`?",
          "starterCode": "",
          "options": [
            "It makes the directory private",
            "It creates missing parent directories and does not fail if it already exists",
            "It prints each name",
            "It copies an existing tree"
          ],
          "answerIndex": 1,
          "explanation": "-p builds the whole chain of parents and is idempotent, so it is safe to rerun."
        }
      ]
    },
    {
      "slug": "linux-05-touch",
      "titleEn": "touch: create file",
      "titleTh": "touch: สร้างไฟล์",
      "order": 5,
      "sectionEn": "Looking Around",
      "sectionTh": "สำรวจระบบ",
      "contentEn": "`touch` creates an empty file if it does not exist, or updates its timestamp if it does.\n\n```bash\ntouch notes.txt            # create empty file (or update time)\ntouch a.txt b.txt c.txt    # several files\ntouch -c existing.txt      # update time only, never create\ntouch -d \"2026-01-01\" f    # set a specific time\ntouch src/{index,app}.ts   # brace expansion\n```\n\n## Two jobs\n\nIts original purpose is to set **access and modification times**. Creating an empty file is a side effect that people use constantly: placeholders, empty `.gitkeep` files to keep a directory in Git, or a marker file that a script checks for.\n\n## Timestamps matter\n\nTools such as `make` and rsync compare modification times. `touch` on a source file makes `make` rebuild it. `ls -lt` sorts by those times, so `touch` also changes the order.\n\n## Does not edit content\n\n`touch` never changes what is inside an existing file. To write content use an editor, `echo \"hi\" > file` or `>>` to append.\n\n## Conclusion\n\n`touch name` creates an empty file or refreshes its timestamp. It is safe on existing files because it never alters their content.",
      "contentTh": "`touch` สร้างไฟล์เปล่าถ้ายังไม่มี หรืออัปเดต timestamp ถ้ามีอยู่แล้ว\n\n```bash\ntouch notes.txt            # สร้างไฟล์เปล่า (หรืออัปเดตเวลา)\ntouch a.txt b.txt c.txt    # หลายไฟล์\ntouch -c existing.txt      # อัปเดตเวลาอย่างเดียว ไม่สร้าง\ntouch -d \"2026-01-01\" f    # ตั้งเวลาเฉพาะ\ntouch src/{index,app}.ts   # brace expansion\n```\n\n## สองหน้าที่\n\nจุดประสงค์ดั้งเดิมคือตั้ง **เวลาเข้าถึงและเวลาแก้ไข** การสร้างไฟล์เปล่าเป็นผลพลอยได้ที่ผู้คนใช้ตลอด: ตัวแทนที่ ไฟล์ `.gitkeep` เปล่าเพื่อเก็บไดเรกทอรีไว้ใน Git หรือไฟล์เครื่องหมายที่สคริปต์ตรวจ\n\n## timestamp สำคัญ\n\nเครื่องมืออย่าง `make` และ rsync เทียบเวลาแก้ไข `touch` บนไฟล์ต้นทางทำให้ `make` สร้างใหม่ `ls -lt` เรียงตามเวลาเหล่านั้น `touch` จึงเปลี่ยนลำดับด้วย\n\n## ไม่แก้เนื้อหา\n\n`touch` ไม่เปลี่ยนสิ่งที่อยู่ในไฟล์เดิม หากต้องการเขียนเนื้อหาใช้ editor, `echo \"hi\" > file` หรือ `>>` เพื่อต่อท้าย\n\n## สรุป\n\n`touch name` สร้างไฟล์เปล่าหรือรีเฟรช timestamp ปลอดภัยกับไฟล์ที่มีอยู่เพราะไม่แก้เนื้อหา",
      "labs": [
        {
          "id": "linux-05-touch-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: touch",
          "instructions": "What does `touch notes.txt` do if notes.txt already contains text?",
          "starterCode": "",
          "options": [
            "Erases the text",
            "Updates its timestamp and leaves the text unchanged",
            "Appends a blank line",
            "Fails with an error"
          ],
          "answerIndex": 1,
          "explanation": "touch only changes the file's times. It never alters content."
        }
      ]
    },
    {
      "slug": "linux-06-cp",
      "titleEn": "cp: copy",
      "titleTh": "cp: คัดลอก",
      "order": 6,
      "sectionEn": "Working with Files",
      "sectionTh": "จัดการไฟล์",
      "contentEn": "`cp` copies files and directories.\n\n```bash\ncp a.txt b.txt            # copy a.txt to b.txt\ncp a.txt docs/            # copy into a directory\ncp -r src/ backup/        # copy a directory recursively\ncp -i a.txt b.txt         # ask before overwriting\ncp -n a.txt b.txt         # never overwrite\ncp -a src/ backup/        # archive: keep permissions, times, links\ncp -v *.log logs/         # show each copy\n```\n\n## Overwrites silently\n\nIf the destination exists, `cp` replaces it without asking. Use `-i` to be prompted or `-n` to refuse. Many people alias `cp` to `cp -i` for safety.\n\n## Directories need -r\n\nCopying a directory without `-r` fails with \"omitting directory\". Use `-r` for contents, or `-a` when you want an exact copy with permissions, ownership and timestamps preserved, as for backups.\n\n## Trailing slash gotcha\n\n`cp -r src backup` creates `backup/src` if `backup` exists, but makes `backup` a copy of `src` if it does not. Check whether the target exists to know which you will get.\n\n## Conclusion\n\n`cp source dest` copies a file, `-r` handles directories, `-a` preserves everything and `-i` protects against overwriting.",
      "contentTh": "`cp` คัดลอกไฟล์และไดเรกทอรี\n\n```bash\ncp a.txt b.txt            # คัดลอก a.txt ไปเป็น b.txt\ncp a.txt docs/            # คัดลอกเข้าไดเรกทอรี\ncp -r src/ backup/        # คัดลอกไดเรกทอรีแบบเรียกซ้ำ\ncp -i a.txt b.txt         # ถามก่อนเขียนทับ\ncp -n a.txt b.txt         # ไม่เขียนทับเลย\ncp -a src/ backup/        # archive: เก็บสิทธิ์ เวลา ลิงก์\ncp -v *.log logs/         # แสดงแต่ละการคัดลอก\n```\n\n## เขียนทับเงียบ ๆ\n\nถ้าปลายทางมีอยู่ `cp` แทนที่โดยไม่ถาม ใช้ `-i` เพื่อให้ถาม หรือ `-n` เพื่อปฏิเสธ หลายคนตั้ง alias ให้ `cp` เป็น `cp -i` เพื่อความปลอดภัย\n\n## ไดเรกทอรีต้องใช้ -r\n\nคัดลอกไดเรกทอรีโดยไม่มี `-r` ล้มเหลวด้วย \"omitting directory\" ใช้ `-r` สำหรับเนื้อหา หรือ `-a` เมื่อต้องการสำเนาตรงเป๊ะที่เก็บสิทธิ์ เจ้าของ และ timestamp เช่นสำหรับ backup\n\n## ข้อควรระวังเรื่อง slash ท้าย\n\n`cp -r src backup` สร้าง `backup/src` ถ้า `backup` มีอยู่ แต่ทำให้ `backup` เป็นสำเนาของ `src` ถ้ายังไม่มี ตรวจว่าเป้าหมายมีอยู่หรือไม่เพื่อรู้ว่าจะได้แบบไหน\n\n## สรุป\n\n`cp source dest` คัดลอกไฟล์ `-r` จัดการไดเรกทอรี `-a` เก็บทุกอย่าง และ `-i` กันการเขียนทับ",
      "labs": [
        {
          "id": "linux-06-cp-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: cp",
          "instructions": "Which command copies a directory and all its contents?",
          "starterCode": "",
          "options": [
            "cp src backup",
            "cp -r src backup",
            "cp -i src backup",
            "cp -n src backup"
          ],
          "answerIndex": 1,
          "explanation": "Directories need -r (recursive). Without it cp refuses with 'omitting directory'."
        }
      ]
    },
    {
      "slug": "linux-07-mv",
      "titleEn": "mv: move or rename",
      "titleTh": "mv: ย้ายหรือเปลี่ยนชื่อ",
      "order": 7,
      "sectionEn": "Working with Files",
      "sectionTh": "จัดการไฟล์",
      "contentEn": "`mv` moves files and directories, and renaming is just moving to a new name in the same place.\n\n```bash\nmv old.txt new.txt        # rename\nmv a.txt docs/            # move into a directory\nmv a.txt b.txt docs/      # move several\nmv -i a.txt docs/         # ask before overwriting\nmv -n a.txt docs/         # never overwrite\nmv src/ archive/          # directories need no -r\n```\n\n## Rename equals move\n\nLinux has no separate rename command for single files. `mv old new` changes the name. If `new` is an existing directory, the file moves *into* it. If `new` is an existing file, it is replaced.\n\n## No -r needed, and fast\n\nMoving a directory needs no `-r`. Within one filesystem `mv` only updates the directory entry, so a huge folder moves instantly. Across filesystems it copies then deletes, which takes time.\n\n## Overwrites silently\n\nLike `cp`, `mv` replaces an existing destination with no warning. Use `-i` or `-n`. Remember there is no trash can: an overwritten file is gone.\n\n## Bulk rename\n\nCombine with a loop: `for f in *.jpeg; do mv \"$f\" \"${f%.jpeg}.jpg\"; done`.\n\n## Conclusion\n\n`mv a b` renames or moves. It is quick and needs no `-r`, but it overwrites unless you add `-i` or `-n`.",
      "contentTh": "`mv` ย้ายไฟล์และไดเรกทอรี และการเปลี่ยนชื่อก็คือการย้ายไปชื่อใหม่ในที่เดิม\n\n```bash\nmv old.txt new.txt        # เปลี่ยนชื่อ\nmv a.txt docs/            # ย้ายเข้าไดเรกทอรี\nmv a.txt b.txt docs/      # ย้ายหลายไฟล์\nmv -i a.txt docs/         # ถามก่อนเขียนทับ\nmv -n a.txt docs/         # ไม่เขียนทับเลย\nmv src/ archive/          # ไดเรกทอรีไม่ต้องใช้ -r\n```\n\n## เปลี่ยนชื่อคือย้าย\n\nLinux ไม่มีคำสั่ง rename แยกสำหรับไฟล์เดี่ยว `mv old new` เปลี่ยนชื่อ ถ้า `new` เป็นไดเรกทอรีที่มีอยู่ ไฟล์ย้าย *เข้าไป* ในนั้น ถ้า `new` เป็นไฟล์ที่มีอยู่ มันถูกแทนที่\n\n## ไม่ต้องใช้ -r และเร็ว\n\nการย้ายไดเรกทอรีไม่ต้องใช้ `-r` ภายใน filesystem เดียว `mv` แค่อัปเดต directory entry โฟลเดอร์ใหญ่จึงย้ายทันที ข้าม filesystem มันคัดลอกแล้วลบ ซึ่งใช้เวลา\n\n## เขียนทับเงียบ ๆ\n\nเหมือน `cp` `mv` แทนที่ปลายทางที่มีอยู่โดยไม่เตือน ใช้ `-i` หรือ `-n` จำไว้ว่าไม่มีถังขยะ: ไฟล์ที่ถูกเขียนทับหายไปแล้ว\n\n## เปลี่ยนชื่อเป็นชุด\n\nรวมกับลูป: `for f in *.jpeg; do mv \"$f\" \"${f%.jpeg}.jpg\"; done`\n\n## สรุป\n\n`mv a b` เปลี่ยนชื่อหรือย้าย เร็วและไม่ต้อง `-r` แต่เขียนทับถ้าไม่เพิ่ม `-i` หรือ `-n`",
      "labs": [
        {
          "id": "linux-07-mv-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: mv",
          "instructions": "How do you rename report.txt to final.txt?",
          "starterCode": "",
          "options": [
            "rename report.txt final.txt",
            "mv report.txt final.txt",
            "cp -r report.txt final.txt",
            "touch report.txt final.txt"
          ],
          "answerIndex": 1,
          "explanation": "Renaming is moving to a new name: mv old new."
        }
      ]
    },
    {
      "slug": "linux-08-rm",
      "titleEn": "rm: remove",
      "titleTh": "rm: ลบ",
      "order": 8,
      "sectionEn": "Working with Files",
      "sectionTh": "จัดการไฟล์",
      "contentEn": "`rm` deletes files. **There is no trash can and no undo.** Deleted means gone.\n\n```bash\nrm file.txt          # delete a file\nrm -i file.txt       # ask first\nrm -r folder/        # delete a directory and everything inside\nrm -f file.txt       # force: no prompts, ignore missing files\nrm -rf build/        # recursive and forced: very powerful\nrmdir empty-dir      # remove only an empty directory\n```\n\n## Be careful with -rf\n\n`rm -rf` recurses without asking. A typo such as `rm -rf / tmp` (note the space) or an empty variable in `rm -rf \"$DIR/\"` can wipe far more than intended. Modern `rm` refuses `/` by default, but your home directory is not protected.\n\n## Safer habits\n\nRun `ls` with the same pattern first: if `ls *.log` shows what you expect, `rm *.log` is safe. Use `rm -i` for anything uncertain. Prefer `rmdir` for empty directories, as it refuses if they are not empty. Quote variables and use `set -u` in scripts.\n\n## Globs expand first\n\nThe shell expands `*` before `rm` runs. `rm *` deletes everything in the current directory, so check `pwd` first.\n\n## Conclusion\n\n`rm` is permanent. Preview with `ls`, use `-i` when unsure, and treat `-rf` with respect.",
      "contentTh": "`rm` ลบไฟล์ **ไม่มีถังขยะและไม่มี undo** ลบแล้วคือหายไป\n\n```bash\nrm file.txt          # ลบไฟล์\nrm -i file.txt       # ถามก่อน\nrm -r folder/        # ลบไดเรกทอรีและทุกอย่างข้างใน\nrm -f file.txt       # บังคับ: ไม่ถาม เพิกเฉยไฟล์ที่ไม่มี\nrm -rf build/        # เรียกซ้ำและบังคับ: ทรงพลังมาก\nrmdir empty-dir      # ลบเฉพาะไดเรกทอรีว่าง\n```\n\n## ระวัง -rf\n\n`rm -rf` เรียกซ้ำโดยไม่ถาม การพิมพ์ผิดอย่าง `rm -rf / tmp` (สังเกตช่องว่าง) หรือตัวแปรว่างใน `rm -rf \"$DIR/\"` อาจลบมากกว่าที่ตั้งใจมาก `rm` สมัยใหม่ปฏิเสธ `/` เป็นค่าเริ่มต้น แต่โฮมไดเรกทอรีของคุณไม่ได้รับการปกป้อง\n\n## นิสัยที่ปลอดภัยกว่า\n\nรัน `ls` ด้วยแพตเทิร์นเดียวกันก่อน: ถ้า `ls *.log` แสดงสิ่งที่คาด `rm *.log` ก็ปลอดภัย ใช้ `rm -i` กับสิ่งที่ไม่แน่ใจ ชอบ `rmdir` สำหรับไดเรกทอรีว่าง เพราะมันปฏิเสธถ้าไม่ว่าง ครอบตัวแปรด้วยเครื่องหมายคำพูดและใช้ `set -u` ในสคริปต์\n\n## glob ขยายก่อน\n\nshell ขยาย `*` ก่อน `rm` รัน `rm *` ลบทุกอย่างในไดเรกทอรีปัจจุบัน ดังนั้นเช็ก `pwd` ก่อน\n\n## สรุป\n\n`rm` ถาวร ดูตัวอย่างด้วย `ls` ใช้ `-i` เมื่อไม่แน่ใจ และให้ความเคารพกับ `-rf`",
      "labs": [
        {
          "id": "linux-08-rm-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: rm",
          "instructions": "What is a safe habit before running `rm *.log`?",
          "starterCode": "",
          "options": [
            "Run ls *.log first to see what will match",
            "Add -f to skip warnings",
            "Run it as root",
            "Nothing: rm has an undo"
          ],
          "answerIndex": 0,
          "explanation": "The shell expands the glob first, so ls shows exactly what rm would delete. There is no undo."
        }
      ]
    },
    {
      "slug": "linux-09-cat",
      "titleEn": "cat: show file",
      "titleTh": "cat: แสดงไฟล์",
      "order": 9,
      "sectionEn": "Working with Files",
      "sectionTh": "จัดการไฟล์",
      "contentEn": "`cat` prints the contents of files to the terminal. The name comes from \"concatenate\", because it joins files together.\n\n```bash\ncat notes.txt           # print a file\ncat a.txt b.txt         # print both, one after another\ncat -n notes.txt        # number the lines\ncat a.txt b.txt > all.txt   # join into a new file\ncat >> log.txt          # append what you type (Ctrl-D to end)\n```\n\n## Best for short files\n\n`cat` dumps everything at once. For a short config that is perfect. For a long file the text scrolls past, so use `less` instead, or `head` and `tail` for the first or last lines (`tail -f` follows a growing log).\n\n## Pipelines\n\n`cat` is a common first stage: `cat access.log | grep 404 | wc -l`. Strictly, `grep 404 access.log` does the same without the extra process, but the cat form reads naturally and is fine for interactive use.\n\n## Redirection\n\n`>` writes (and overwrites) a file, `>>` appends. Careful: `cat a.txt > a.txt` empties the file before reading it.\n\n## Conclusion\n\n`cat file` shows a file, and `cat a b > c` joins them. For anything long, switch to `less`.",
      "contentTh": "`cat` พิมพ์เนื้อหาของไฟล์ไปที่เทอร์มินัล ชื่อมาจาก \"concatenate\" เพราะมันต่อไฟล์เข้าด้วยกัน\n\n```bash\ncat notes.txt           # พิมพ์ไฟล์\ncat a.txt b.txt         # พิมพ์ทั้งสอง ต่อกัน\ncat -n notes.txt        # ใส่เลขบรรทัด\ncat a.txt b.txt > all.txt   # ต่อเป็นไฟล์ใหม่\ncat >> log.txt          # ต่อท้ายสิ่งที่คุณพิมพ์ (Ctrl-D เพื่อจบ)\n```\n\n## เหมาะกับไฟล์สั้น\n\n`cat` ทิ้งทุกอย่างทีเดียว สำหรับ config สั้นถือว่าสมบูรณ์แบบ สำหรับไฟล์ยาวข้อความเลื่อนผ่านไป ใช้ `less` แทน หรือ `head` และ `tail` สำหรับบรรทัดแรกหรือท้าย (`tail -f` ตามล็อกที่โตขึ้น)\n\n## Pipeline\n\n`cat` เป็นขั้นแรกที่พบบ่อย: `cat access.log | grep 404 | wc -l` พูดให้เคร่งครัด `grep 404 access.log` ทำเหมือนกันโดยไม่มีโปรเซสเพิ่ม แต่แบบ cat อ่านเป็นธรรมชาติและใช้ได้ดีในการใช้งานแบบโต้ตอบ\n\n## Redirection\n\n`>` เขียน (และเขียนทับ) ไฟล์ `>>` ต่อท้าย ระวัง: `cat a.txt > a.txt` ทำให้ไฟล์ว่างก่อนอ่าน\n\n## สรุป\n\n`cat file` แสดงไฟล์ และ `cat a b > c` ต่อไฟล์ สำหรับสิ่งที่ยาว เปลี่ยนไปใช้ `less`",
      "labs": [
        {
          "id": "linux-09-cat-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: cat",
          "instructions": "What does `cat a.txt b.txt > all.txt` do?",
          "starterCode": "",
          "options": [
            "Copies a.txt over b.txt",
            "Writes the contents of both files, in order, into all.txt",
            "Deletes a.txt and b.txt",
            "Appends all.txt to a.txt"
          ],
          "answerIndex": 1,
          "explanation": "cat concatenates its arguments to stdout, and > redirects that output into all.txt."
        }
      ]
    },
    {
      "slug": "linux-10-less",
      "titleEn": "less: read page by page",
      "titleTh": "less: อ่านทีละหน้า",
      "order": 10,
      "sectionEn": "Working with Files",
      "sectionTh": "จัดการไฟล์",
      "contentEn": "`less` is a pager: it opens a file one screen at a time so you can scroll and search without flooding the terminal. It does not load the whole file, so it opens huge logs instantly.\n\n```bash\nless /var/log/syslog\nless -N app.log          # show line numbers\nless +F app.log          # follow new lines like tail -f\njournalctl | less        # page any command's output\n```\n\n## Keys you need\n\n| Key | Action |\n|---|---|\n| Space / b | page down / up |\n| j / k or arrows | line down / up |\n| g / G | top / bottom |\n| /word | search forward (n next, N previous) |\n| ?word | search backward |\n| F | follow the file (Ctrl-C to stop) |\n| q | quit |\n\n## Why not more or cat?\n\n`more` is the older pager and only scrolls forward. `cat` prints everything and leaves you at the bottom. `less` goes both ways and searches, hence the joke \"less is more\".\n\n## Pipe into it\n\nAny long output can be paged: `ls -lR / | less`. If colours vanish, add `-R`: `grep --color=always x file | less -R`.\n\n## Conclusion\n\nUse `less` for long files and outputs: Space to page, `/text` to search, `q` to quit.",
      "contentTh": "`less` คือ pager: เปิดไฟล์ทีละหน้าจอเพื่อให้เลื่อนและค้นหาได้โดยไม่ท่วมเทอร์มินัล มันไม่โหลดทั้งไฟล์ จึงเปิด log ขนาดใหญ่ได้ทันที\n\n```bash\nless /var/log/syslog\nless -N app.log          # แสดงเลขบรรทัด\nless +F app.log          # ตามบรรทัดใหม่เหมือน tail -f\njournalctl | less        # แบ่งหน้าเอาต์พุตของคำสั่งใด ๆ\n```\n\n## ปุ่มที่ต้องใช้\n\n| ปุ่ม | การทำงาน |\n|---|---|\n| Space / b | หน้าถัดไป / ก่อนหน้า |\n| j / k หรือลูกศร | บรรทัดลง / ขึ้น |\n| g / G | บนสุด / ล่างสุด |\n| /word | ค้นหาไปข้างหน้า (n ถัดไป, N ก่อนหน้า) |\n| ?word | ค้นหาย้อนหลัง |\n| F | ตามไฟล์ (Ctrl-C เพื่อหยุด) |\n| q | ออก |\n\n## ทำไมไม่ใช้ more หรือ cat\n\n`more` เป็น pager รุ่นเก่าและเลื่อนได้ไปข้างหน้าเท่านั้น `cat` พิมพ์ทุกอย่างและทิ้งคุณไว้ที่ท้าย `less` ไปได้สองทางและค้นหาได้ จึงเป็นมุก \"less is more\"\n\n## ต่อท่อเข้าไป\n\nเอาต์พุตยาวใด ๆ แบ่งหน้าได้: `ls -lR / | less` ถ้าสีหาย เพิ่ม `-R`: `grep --color=always x file | less -R`\n\n## สรุป\n\nใช้ `less` กับไฟล์และเอาต์พุตยาว: Space เพื่อเปลี่ยนหน้า `/text` เพื่อค้นหา `q` เพื่อออก",
      "labs": [
        {
          "id": "linux-10-less-quiz",
          "kind": "quiz",
          "level": "beginner",
          "title": "Check: less",
          "instructions": "In less, how do you search forward for the word error?",
          "starterCode": "",
          "options": [
            "Type /error then Enter",
            "Type q error",
            "Type G error",
            "Type :error"
          ],
          "answerIndex": 0,
          "explanation": "/ searches forward (n repeats), ? searches backward, q quits."
        }
      ]
    },
    {
      "slug": "linux-11-grep",
      "titleEn": "grep: search text",
      "titleTh": "grep: ค้นหาข้อความ",
      "order": 11,
      "sectionEn": "Finding and Controlling Access",
      "sectionTh": "ค้นหาและควบคุมการเข้าถึง",
      "contentEn": "`grep` prints the lines that match a pattern. It is the standard tool for searching logs, code and command output.\n\n```bash\ngrep error app.log           # lines containing \"error\"\ngrep -i error app.log        # ignore case\ngrep -n error app.log        # show line numbers\ngrep -v debug app.log        # lines that do NOT match\ngrep -c error app.log        # count matching lines\ngrep -r \"TODO\" src/         # search a directory recursively\ngrep -l \"TODO\" src/*.ts     # only list matching file names\ngrep -E \"error|warn\" app.log   # extended regex (alternation)\n```\n\n## Context lines\n\n`-A 3` shows 3 lines after a match, `-B 3` before, `-C 3` both. This is how you see what led to an error.\n\n## Patterns\n\nBy default the pattern is a regular expression: `^start` anchors to the line start, `end$` to the end, `.` matches any character. Use `-F` for a plain string with no special characters, and quote the pattern so the shell does not expand it.\n\n## With pipes\n\n`grep` reads standard input, so filter any output: `ps aux | grep nginx`, `dmesg | grep -i usb`. Chain it: `grep error app.log | grep -v timeout`.\n\n## Exit status\n\n`grep` exits 0 when it finds a match and 1 when it does not, so `if grep -q root /etc/passwd; then ...` works in scripts.\n\n## Conclusion\n\n`grep pattern file` filters lines. Learn `-i`, `-n`, `-v`, `-r`, `-E` and `-C` and you can search almost anything.",
      "contentTh": "`grep` พิมพ์บรรทัดที่ตรงกับแพตเทิร์น เป็นเครื่องมือมาตรฐานสำหรับค้นหาใน log โค้ด และเอาต์พุตของคำสั่ง\n\n```bash\ngrep error app.log           # บรรทัดที่มี \"error\"\ngrep -i error app.log        # ไม่สนตัวพิมพ์เล็กใหญ่\ngrep -n error app.log        # แสดงเลขบรรทัด\ngrep -v debug app.log        # บรรทัดที่ไม่ตรง\ngrep -c error app.log        # นับบรรทัดที่ตรง\ngrep -r \"TODO\" src/         # ค้นหาในไดเรกทอรีแบบเรียกซ้ำ\ngrep -l \"TODO\" src/*.ts     # แสดงเฉพาะชื่อไฟล์ที่ตรง\ngrep -E \"error|warn\" app.log   # extended regex (หรือ)\n```\n\n## บรรทัดบริบท\n\n`-A 3` แสดง 3 บรรทัดหลังที่ตรง `-B 3` ก่อน `-C 3` ทั้งสองข้าง นี่คือวิธีดูว่าอะไรนำไปสู่ error\n\n## แพตเทิร์น\n\nโดยค่าเริ่มต้นแพตเทิร์นคือ regular expression: `^start` ยึดต้นบรรทัด `end$` ยึดท้ายบรรทัด `.` ตรงกับอักขระใดก็ได้ ใช้ `-F` สำหรับสตริงธรรมดาที่ไม่มีอักขระพิเศษ และครอบแพตเทิร์นด้วยเครื่องหมายคำพูดเพื่อไม่ให้ shell ขยาย\n\n## กับ pipe\n\n`grep` อ่าน standard input จึงกรองเอาต์พุตใดก็ได้: `ps aux | grep nginx`, `dmesg | grep -i usb` ต่อกันได้: `grep error app.log | grep -v timeout`\n\n## exit status\n\n`grep` ออกด้วย 0 เมื่อพบ และ 1 เมื่อไม่พบ ดังนั้น `if grep -q root /etc/passwd; then ...` ใช้ได้ในสคริปต์\n\n## สรุป\n\n`grep pattern file` กรองบรรทัด เรียน `-i`, `-n`, `-v`, `-r`, `-E` และ `-C` แล้วคุณค้นหาได้เกือบทุกอย่าง",
      "labs": [
        {
          "id": "linux-11-grep-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: grep",
          "instructions": "Which command shows lines that do NOT contain the word debug?",
          "starterCode": "",
          "options": [
            "grep -i debug app.log",
            "grep -v debug app.log",
            "grep -c debug app.log",
            "grep -l debug app.log"
          ],
          "answerIndex": 1,
          "explanation": "-v inverts the match and prints non-matching lines."
        }
      ]
    },
    {
      "slug": "linux-12-find",
      "titleEn": "find: find files",
      "titleTh": "find: ค้นหาไฟล์",
      "order": 12,
      "sectionEn": "Finding and Controlling Access",
      "sectionTh": "ค้นหาและควบคุมการเข้าถึง",
      "contentEn": "`find` walks a directory tree and lists files that match conditions. Where `grep` searches *inside* files, `find` searches for the files themselves.\n\n```bash\nfind . -name \"*.log\"          # by name (quote the glob!)\nfind . -iname \"readme*\"       # case-insensitive name\nfind /var -type d -name cache  # directories only (-type f for files)\nfind . -size +100M             # larger than 100 MB\nfind . -mtime -7               # modified in the last 7 days\nfind . -user ann               # owned by ann\nfind . -empty                  # empty files or directories\n```\n\n## Acting on results\n\n`-exec` runs a command on each match: `find . -name \"*.tmp\" -exec rm {} \\;`. The `{}` stands for the file. Ending with `+` instead of `\\;` batches many files into one call, which is faster. `-delete` removes matches directly.\n\n## Combine tests\n\nTests are ANDed by default. `-o` means OR and `!` means NOT: `find . -name \"*.jpg\" -o -name \"*.png\"`, `find . -type f ! -name \"*.md\"`. Use parentheses (escaped) to group.\n\n## Practical habits\n\nRun without `-delete` or `-exec` first to preview. Use `-maxdepth 2` to limit how deep it goes. Add `2>/dev/null` to hide \"Permission denied\" noise.\n\n## Conclusion\n\n`find path tests actions` locates files by name, type, size and time. Preview before deleting, and quote your patterns.",
      "contentTh": "`find` เดินผ่านต้นไม้ไดเรกทอรีและแสดงไฟล์ที่ตรงเงื่อนไข ขณะที่ `grep` ค้นหา *ข้างใน* ไฟล์ `find` ค้นหาตัวไฟล์เอง\n\n```bash\nfind . -name \"*.log\"          # ตามชื่อ (ครอบ glob ด้วยเครื่องหมายคำพูด!)\nfind . -iname \"readme*\"       # ชื่อโดยไม่สนตัวพิมพ์\nfind /var -type d -name cache  # เฉพาะไดเรกทอรี (-type f สำหรับไฟล์)\nfind . -size +100M             # ใหญ่กว่า 100 MB\nfind . -mtime -7               # แก้ไขใน 7 วันที่ผ่านมา\nfind . -user ann               # เจ้าของคือ ann\nfind . -empty                  # ไฟล์หรือไดเรกทอรีว่าง\n```\n\n## ทำสิ่งต่อผลลัพธ์\n\n`-exec` รันคำสั่งกับแต่ละรายการที่ตรง: `find . -name \"*.tmp\" -exec rm {} \\;` `{}` แทนไฟล์ ลงท้ายด้วย `+` แทน `\\;` รวมหลายไฟล์ในการเรียกเดียว ซึ่งเร็วกว่า `-delete` ลบรายการที่ตรงโดยตรง\n\n## รวมเงื่อนไข\n\nเงื่อนไขเป็น AND โดยค่าเริ่มต้น `-o` คือ OR และ `!` คือ NOT: `find . -name \"*.jpg\" -o -name \"*.png\"`, `find . -type f ! -name \"*.md\"` ใช้วงเล็บ (ที่ escape) เพื่อจัดกลุ่ม\n\n## นิสัยที่ใช้ได้จริง\n\nรันโดยไม่มี `-delete` หรือ `-exec` ก่อนเพื่อดูตัวอย่าง ใช้ `-maxdepth 2` จำกัดความลึก เพิ่ม `2>/dev/null` เพื่อซ่อนข้อความ \"Permission denied\"\n\n## สรุป\n\n`find path tests actions` หาไฟล์ตามชื่อ ชนิด ขนาด และเวลา ดูตัวอย่างก่อนลบ และครอบแพตเทิร์นด้วยเครื่องหมายคำพูด",
      "labs": [
        {
          "id": "linux-12-find-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: find",
          "instructions": "Which command finds files larger than 100 MB under the current directory?",
          "starterCode": "",
          "options": [
            "find . -size +100M",
            "find . -mtime +100",
            "grep -r 100M .",
            "ls -S 100M"
          ],
          "answerIndex": 0,
          "explanation": "-size +100M matches files bigger than 100 megabytes."
        }
      ]
    },
    {
      "slug": "linux-13-chmod",
      "titleEn": "chmod: permissions",
      "titleTh": "chmod: สิทธิ์",
      "order": 13,
      "sectionEn": "Finding and Controlling Access",
      "sectionTh": "ค้นหาและควบคุมการเข้าถึง",
      "contentEn": "`chmod` changes who can read, write and execute a file.\n\n## Reading permissions\n\n`-rwxr-xr-- 1 ann staff 120 Dec 7 run.sh` has three groups of three: **owner** (`rwx`), **group** (`r-x`) and **others** (`r--`). `r` is read, `w` is write, `x` is execute (or enter, for a directory).\n\n## Symbolic mode\n\n```bash\nchmod u+x run.sh        # give the owner execute\nchmod g-w file          # remove write from group\nchmod o= file           # others get nothing\nchmod a+r file          # everyone can read\nchmod u=rwx,go=rx file  # set exactly\n```\n\n## Numeric mode\n\nEach permission is a number: read 4, write 2, execute 1. Add them per group.\n\n| Number | Meaning |\n|---|---|\n| 7 | rwx |\n| 6 | rw- |\n| 5 | r-x |\n| 4 | r-- |\n\n`chmod 755 run.sh` gives `rwxr-xr-x`. `chmod 644 notes.txt` gives `rw-r--r--`. `chmod 600 id_rsa` keeps a private key to yourself.\n\n## Directories and recursion\n\nA directory needs `x` to be entered. `chmod -R 755 dir` applies recursively, but it also makes every file executable. Prefer `find dir -type f -exec chmod 644 {} +`.\n\n## Never 777\n\n`chmod 777` lets anyone modify the file. It is almost never the right fix.\n\n## Conclusion\n\n`chmod` sets read, write and execute for owner, group and others. Use `u+x` for scripts and 600 or 644 for data.",
      "contentTh": "`chmod` เปลี่ยนว่าใครอ่าน เขียน และรันไฟล์ได้\n\n## อ่านสิทธิ์\n\n`-rwxr-xr-- 1 ann staff 120 Dec 7 run.sh` มีสามกลุ่ม กลุ่มละสาม: **เจ้าของ** (`rwx`) **กลุ่ม** (`r-x`) และ **คนอื่น** (`r--`) `r` คืออ่าน `w` คือเขียน `x` คือรัน (หรือเข้าไป สำหรับไดเรกทอรี)\n\n## โหมดสัญลักษณ์\n\n```bash\nchmod u+x run.sh        # ให้เจ้าของรันได้\nchmod g-w file          # เอาสิทธิ์เขียนออกจากกลุ่ม\nchmod o= file           # คนอื่นไม่ได้อะไรเลย\nchmod a+r file          # ทุกคนอ่านได้\nchmod u=rwx,go=rx file  # ตั้งตรง ๆ\n```\n\n## โหมดตัวเลข\n\nแต่ละสิทธิ์เป็นตัวเลข: อ่าน 4 เขียน 2 รัน 1 บวกกันต่อกลุ่ม\n\n| เลข | ความหมาย |\n|---|---|\n| 7 | rwx |\n| 6 | rw- |\n| 5 | r-x |\n| 4 | r-- |\n\n`chmod 755 run.sh` ให้ `rwxr-xr-x` `chmod 644 notes.txt` ให้ `rw-r--r--` `chmod 600 id_rsa` เก็บ private key ไว้คนเดียว\n\n## ไดเรกทอรีและการเรียกซ้ำ\n\nไดเรกทอรีต้องมี `x` ถึงจะเข้าได้ `chmod -R 755 dir` ใช้แบบเรียกซ้ำ แต่ก็ทำให้ทุกไฟล์รันได้ด้วย ชอบ `find dir -type f -exec chmod 644 {} +` มากกว่า\n\n## ไม่ใช้ 777\n\n`chmod 777` ให้ทุกคนแก้ไฟล์ได้ แทบไม่เคยเป็นวิธีแก้ที่ถูก\n\n## สรุป\n\n`chmod` ตั้งสิทธิ์อ่าน เขียน และรันสำหรับเจ้าของ กลุ่ม และคนอื่น ใช้ `u+x` สำหรับสคริปต์ และ 600 หรือ 644 สำหรับข้อมูล",
      "labs": [
        {
          "id": "linux-13-chmod-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: chmod",
          "instructions": "What permissions does `chmod 644 notes.txt` set?",
          "starterCode": "",
          "options": [
            "rwxr-xr-x",
            "rw-r--r--",
            "rwx------",
            "r--r--r--"
          ],
          "answerIndex": 1,
          "explanation": "6 = rw- for the owner, 4 = r-- for the group and 4 = r-- for others."
        }
      ]
    },
    {
      "slug": "linux-14-chown",
      "titleEn": "chown: ownership",
      "titleTh": "chown: ความเป็นเจ้าของ",
      "order": 14,
      "sectionEn": "Finding and Controlling Access",
      "sectionTh": "ค้นหาและควบคุมการเข้าถึง",
      "contentEn": "Every file has an **owner** (a user) and a **group**. `chown` changes them. Permissions from `chmod` apply per owner, group and others, so ownership decides which set applies to whom.\n\n```bash\nsudo chown ann file.txt          # change the owner\nsudo chown ann:devs file.txt     # owner and group\nsudo chown :devs file.txt        # group only (same as chgrp)\nsudo chown -R www-data:www-data /var/www/site   # recursive\nchown --reference=a.txt b.txt    # copy a.txt's owner\n```\n\n## Why sudo\n\nOnly root may give a file away to another user, so `chown` normally needs `sudo`. A regular user can change the group of their own file to a group they belong to (`chgrp`), but not the owner.\n\n## Typical uses\n\nA web server runs as `www-data` and must read the site files: `chown -R www-data: /var/www`. After `sudo cp` or a root-run script creates files in your home, `chown` hands them back to you. Checking `ls -l` shows the owner and group columns.\n\n## See and test\n\n`id` shows your user and groups, and `stat file` prints owner and mode. A \"Permission denied\" often means the file is owned by root, not that the mode is wrong.\n\n## Be careful with -R\n\n`sudo chown -R user /` or a stray `/` in a path can break a system. Double-check the path, and avoid following symlinks with `-h` where it matters.\n\n## Conclusion\n\n`chown owner:group file` changes who owns a file. It needs sudo, and `-R` should be used with a verified path.",
      "contentTh": "ทุกไฟล์มี **เจ้าของ** (ผู้ใช้) และ **กลุ่ม** `chown` เปลี่ยนมัน สิทธิ์จาก `chmod` ใช้ต่อเจ้าของ กลุ่ม และคนอื่น ความเป็นเจ้าของจึงตัดสินว่าชุดไหนใช้กับใคร\n\n```bash\nsudo chown ann file.txt          # เปลี่ยนเจ้าของ\nsudo chown ann:devs file.txt     # เจ้าของและกลุ่ม\nsudo chown :devs file.txt        # เฉพาะกลุ่ม (เหมือน chgrp)\nsudo chown -R www-data:www-data /var/www/site   # เรียกซ้ำ\nchown --reference=a.txt b.txt    # คัดลอกเจ้าของของ a.txt\n```\n\n## ทำไมต้อง sudo\n\nเฉพาะ root เท่านั้นที่ยกไฟล์ให้ผู้ใช้อื่นได้ `chown` จึงมักต้องใช้ `sudo` ผู้ใช้ทั่วไปเปลี่ยนกลุ่มของไฟล์ตัวเองเป็นกลุ่มที่ตนเป็นสมาชิกได้ (`chgrp`) แต่เปลี่ยนเจ้าของไม่ได้\n\n## การใช้งานทั่วไป\n\nเว็บเซิร์ฟเวอร์รันเป็น `www-data` และต้องอ่านไฟล์ไซต์: `chown -R www-data: /var/www` หลัง `sudo cp` หรือสคริปต์ที่รันด้วย root สร้างไฟล์ในโฮมของคุณ `chown` ส่งมันกลับมาให้คุณ `ls -l` แสดงคอลัมน์เจ้าของและกลุ่ม\n\n## ดูและทดสอบ\n\n`id` แสดงผู้ใช้และกลุ่มของคุณ และ `stat file` พิมพ์เจ้าของและ mode \"Permission denied\" มักหมายถึงไฟล์เป็นของ root ไม่ใช่ mode ผิด\n\n## ระวัง -R\n\n`sudo chown -R user /` หรือ `/` หลงในพาธอาจทำให้ระบบพัง ตรวจพาธซ้ำสองรอบ\n\n## สรุป\n\n`chown owner:group file` เปลี่ยนว่าใครเป็นเจ้าของไฟล์ ต้องใช้ sudo และควรใช้ `-R` กับพาธที่ตรวจแล้วเท่านั้น",
      "labs": [
        {
          "id": "linux-14-chown-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: chown",
          "instructions": "Which command makes user www-data and group www-data own /var/www/site and everything in it?",
          "starterCode": "",
          "options": [
            "chmod -R www-data /var/www/site",
            "sudo chown -R www-data:www-data /var/www/site",
            "chown www-data /var/www/site",
            "sudo chgrp www-data /var/www/site"
          ],
          "answerIndex": 1,
          "explanation": "chown owner:group changes both, -R recurses, and sudo is required to give files away."
        }
      ]
    },
    {
      "slug": "linux-15-ps",
      "titleEn": "ps: processes",
      "titleTh": "ps: โปรเซส",
      "order": 15,
      "sectionEn": "Processes, Disks and Remote",
      "sectionTh": "โปรเซส ดิสก์ และระยะไกล",
      "contentEn": "`ps` prints a snapshot of running processes. Every program you run becomes a process with a **PID** (process ID), a parent and an owner.\n\n```bash\nps                 # processes in this terminal\nps aux             # all processes, all users, with details\nps -ef             # same idea, different columns (full format)\nps -u ann          # processes of one user\nps -p 1234         # one PID\nps aux --sort=-%mem | head   # biggest memory users\nps -eo pid,ppid,%cpu,%mem,cmd   # choose your columns\n```\n\n## Reading `ps aux`\n\nColumns include USER, PID, %CPU, %MEM, STAT (state), START and COMMAND. State codes: `R` running, `S` sleeping, `D` waiting on disk, `T` stopped, `Z` zombie (finished but not yet reaped by its parent).\n\n## Finding a process\n\n`ps aux | grep nginx` finds it, but also matches the grep itself. Use `pgrep nginx` for just the PIDs, or `ps -C nginx`. A trick is `grep [n]ginx`, which does not match its own line.\n\n## Process tree\n\n`ps -ef --forest` or `pstree` shows parent and child relationships, which helps you see what started what.\n\n## Snapshot only\n\n`ps` shows one moment. For a live view, use `top`.\n\n## Conclusion\n\n`ps aux` lists every process, `pgrep name` gets PIDs and `ps -p PID` inspects one. Use `top` when you need it live.",
      "contentTh": "`ps` พิมพ์ภาพรวม ณ ขณะหนึ่งของโปรเซสที่กำลังรัน ทุกโปรแกรมที่คุณรันกลายเป็นโปรเซสที่มี **PID** (process ID) แม่ และเจ้าของ\n\n```bash\nps                 # โปรเซสในเทอร์มินัลนี้\nps aux             # ทุกโปรเซส ทุกผู้ใช้ พร้อมรายละเอียด\nps -ef             # แนวคิดเดียวกัน คอลัมน์ต่างกัน (full format)\nps -u ann          # โปรเซสของผู้ใช้หนึ่งคน\nps -p 1234         # PID เดียว\nps aux --sort=-%mem | head   # ตัวใช้หน่วยความจำมากสุด\nps -eo pid,ppid,%cpu,%mem,cmd   # เลือกคอลัมน์เอง\n```\n\n## อ่าน `ps aux`\n\nคอลัมน์ประกอบด้วย USER, PID, %CPU, %MEM, STAT (สถานะ), START และ COMMAND รหัสสถานะ: `R` กำลังรัน `S` หลับ `D` รอดิสก์ `T` หยุด `Z` zombie (จบแล้วแต่แม่ยังไม่เก็บกวาด)\n\n## หาโปรเซส\n\n`ps aux | grep nginx` หาเจอ แต่ก็ตรงกับ grep เองด้วย ใช้ `pgrep nginx` เพื่อได้เฉพาะ PID หรือ `ps -C nginx` เคล็ดลับคือ `grep [n]ginx` ซึ่งไม่ตรงกับบรรทัดของตัวเอง\n\n## ต้นไม้โปรเซส\n\n`ps -ef --forest` หรือ `pstree` แสดงความสัมพันธ์แม่ลูก ช่วยให้เห็นว่าอะไรเริ่มอะไร\n\n## เป็นภาพนิ่งเท่านั้น\n\n`ps` แสดงช่วงเวลาเดียว สำหรับมุมมองสด ใช้ `top`\n\n## สรุป\n\n`ps aux` แสดงทุกโปรเซส `pgrep name` ได้ PID และ `ps -p PID` ตรวจหนึ่งตัว ใช้ `top` เมื่อต้องการสด",
      "labs": [
        {
          "id": "linux-15-ps-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: ps",
          "instructions": "Which command lists every process on the system with details?",
          "starterCode": "",
          "options": [
            "ps",
            "ps aux",
            "ps -p 1",
            "pgrep"
          ],
          "answerIndex": 1,
          "explanation": "ps alone shows only this terminal's processes. ps aux shows all users' processes."
        }
      ]
    },
    {
      "slug": "linux-16-top",
      "titleEn": "top: live processes",
      "titleTh": "top: โปรเซสแบบสด",
      "order": 16,
      "sectionEn": "Processes, Disks and Remote",
      "sectionTh": "โปรเซส ดิสก์ และระยะไกล",
      "contentEn": "`top` shows a live, updating view of what the system is doing: load, CPU, memory and the busiest processes. It is the first stop when a machine feels slow.\n\n```bash\ntop             # start (q to quit)\ntop -u ann      # only one user's processes\ntop -p 1234     # watch one PID\nhtop            # friendlier version, if installed\n```\n\n## The header\n\nThe first line shows **load average** for 1, 5 and 15 minutes: roughly how many processes want the CPU. A load persistently above your core count means a backlog. The `%Cpu(s)` line splits time into user, system, idle and `wa` (waiting for I/O). The memory lines show used, free and cached, and swap.\n\n## The process list\n\nColumns: PID, USER, PR/NI (priority), VIRT/RES/SHR (memory), S (state), %CPU, %MEM, TIME+ and COMMAND. **RES** is the real RAM in use, the number that matters most.\n\n## Interactive keys\n\n| Key | Action |\n|---|---|\n| P / M | sort by CPU / memory |\n| k | kill a process (asks for PID) |\n| 1 | show each CPU core |\n| u | filter by user |\n| c | show full command line |\n| q | quit |\n\n## Reading the signs\n\nHigh %CPU on one process points to it. High `wa` points to disk or network I/O. Little free memory is normal because Linux uses spare RAM for cache, but heavy swapping is a problem.\n\n## Conclusion\n\n`top` is the live dashboard: check load average, sort with `P` or `M`, and quit with `q`.",
      "contentTh": "`top` แสดงภาพสดที่อัปเดตตลอดว่าระบบกำลังทำอะไร: load, CPU, หน่วยความจำ และโปรเซสที่ยุ่งที่สุด เป็นจุดแรกที่ต้องไปเมื่อเครื่องรู้สึกช้า\n\n```bash\ntop             # เริ่ม (q เพื่อออก)\ntop -u ann      # เฉพาะโปรเซสของผู้ใช้หนึ่งคน\ntop -p 1234     # เฝ้า PID เดียว\nhtop            # เวอร์ชันที่เป็นมิตรกว่า ถ้าติดตั้งไว้\n```\n\n## ส่วนหัว\n\nบรรทัดแรกแสดง **load average** ของ 1, 5 และ 15 นาที: ประมาณจำนวนโปรเซสที่ต้องการ CPU load ที่สูงกว่าจำนวนคอร์ตลอดเวลาหมายถึงมีงานค้าง บรรทัด `%Cpu(s)` แบ่งเวลาเป็น user, system, idle และ `wa` (รอ I/O) บรรทัดหน่วยความจำแสดงใช้ ว่าง และ cache รวมถึง swap\n\n## รายการโปรเซส\n\nคอลัมน์: PID, USER, PR/NI (ลำดับความสำคัญ), VIRT/RES/SHR (หน่วยความจำ), S (สถานะ), %CPU, %MEM, TIME+ และ COMMAND **RES** คือ RAM ที่ใช้จริง ตัวเลขที่สำคัญที่สุด\n\n## ปุ่มโต้ตอบ\n\n| ปุ่ม | การทำงาน |\n|---|---|\n| P / M | เรียงตาม CPU / หน่วยความจำ |\n| k | kill โปรเซส (ถาม PID) |\n| 1 | แสดงแต่ละคอร์ต CPU |\n| u | กรองตามผู้ใช้ |\n| c | แสดงบรรทัดคำสั่งเต็ม |\n| q | ออก |\n\n## อ่านสัญญาณ\n\n%CPU สูงบนโปรเซสเดียวชี้ไปที่มัน `wa` สูงชี้ไปที่ I/O ของดิสก์หรือเครือข่าย หน่วยความจำว่างน้อยเป็นเรื่องปกติเพราะ Linux ใช้ RAM ที่เหลือเป็น cache แต่การ swap หนักคือปัญหา\n\n## สรุป\n\n`top` คือแดชบอร์ดสด: ดู load average เรียงด้วย `P` หรือ `M` และออกด้วย `q`",
      "labs": [
        {
          "id": "linux-16-top-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: top",
          "instructions": "In top, which key sorts the process list by memory usage?",
          "starterCode": "",
          "options": [
            "P",
            "M",
            "k",
            "q"
          ],
          "answerIndex": 1,
          "explanation": "M sorts by memory, P by CPU, k kills a process and q quits."
        }
      ]
    },
    {
      "slug": "linux-17-kill",
      "titleEn": "kill: stop process",
      "titleTh": "kill: หยุดโปรเซส",
      "order": 17,
      "sectionEn": "Processes, Disks and Remote",
      "sectionTh": "โปรเซส ดิสก์ และระยะไกล",
      "contentEn": "`kill` sends a **signal** to a process. Despite the name, it does not always terminate it: it asks the process to do something, and ending is the usual request.\n\n```bash\nkill 1234            # send SIGTERM (polite stop)\nkill -9 1234         # SIGKILL (force, cannot be caught)\nkill -HUP 1234       # SIGHUP (often: reload config)\nkill -l              # list all signals\npkill nginx          # by name\nkillall node         # all processes called node\n```\n\n## Key signals\n\n| Signal | Number | Meaning |\n|---|---|---|\n| SIGTERM | 15 | please stop (default) |\n| SIGINT | 2 | interrupt, same as Ctrl-C |\n| SIGHUP | 1 | hang up or reload |\n| SIGKILL | 9 | stop now, no cleanup |\n| SIGSTOP | 19 | pause (SIGCONT resumes) |\n\n## TERM first, KILL last\n\nSIGTERM lets the program close files, finish writes and remove temp data. SIGKILL is enforced by the kernel and gives no chance to clean up, which can leave corrupt data or stale lock files. Try `kill PID`, wait a few seconds, and only then use `kill -9 PID`.\n\n## Finding the PID\n\nUse `pgrep -a name`, `ps aux | grep`, or `top`. For a service, prefer `systemctl stop name`, which stops all its processes properly.\n\n## Permissions\n\nYou can signal only your own processes. Others need `sudo`. Never kill PID 1 or system processes you do not understand.\n\n## Conclusion\n\n`kill PID` asks nicely with SIGTERM. Escalate to `kill -9` only when the process ignores it.",
      "contentTh": "`kill` ส่ง **สัญญาณ** ไปยังโปรเซส แม้ชื่อจะเป็นอย่างนั้น มันไม่ได้ยุติเสมอไป: มันขอให้โปรเซสทำบางอย่าง และการจบเป็นคำขอปกติ\n\n```bash\nkill 1234            # ส่ง SIGTERM (หยุดอย่างสุภาพ)\nkill -9 1234         # SIGKILL (บังคับ ดักไม่ได้)\nkill -HUP 1234       # SIGHUP (มักใช้: โหลด config ใหม่)\nkill -l              # แสดงสัญญาณทั้งหมด\npkill nginx          # ตามชื่อ\nkillall node         # ทุกโปรเซสชื่อ node\n```\n\n## สัญญาณสำคัญ\n\n| สัญญาณ | เลข | ความหมาย |\n|---|---|---|\n| SIGTERM | 15 | ขอให้หยุด (ค่าเริ่มต้น) |\n| SIGINT | 2 | ขัดจังหวะ เหมือน Ctrl-C |\n| SIGHUP | 1 | วางสายหรือโหลดใหม่ |\n| SIGKILL | 9 | หยุดทันที ไม่มีการเก็บกวาด |\n| SIGSTOP | 19 | หยุดชั่วคราว (SIGCONT ทำต่อ) |\n\n## TERM ก่อน KILL ทีหลัง\n\nSIGTERM ให้โปรแกรมปิดไฟล์ เขียนให้เสร็จ และลบข้อมูลชั่วคราว SIGKILL ถูกบังคับโดยเคอร์เนลและไม่เปิดโอกาสเก็บกวาด ซึ่งอาจทิ้งข้อมูลเสียหายหรือไฟล์ lock ที่ค้าง ลอง `kill PID` รอสองสามวินาที แล้วจึงใช้ `kill -9 PID`\n\n## หา PID\n\nใช้ `pgrep -a name`, `ps aux | grep` หรือ `top` สำหรับ service ชอบ `systemctl stop name` ซึ่งหยุดทุกโปรเซสของมันอย่างถูกต้อง\n\n## สิทธิ์\n\nคุณส่งสัญญาณได้เฉพาะโปรเซสของตัวเอง ของคนอื่นต้องใช้ `sudo` อย่า kill PID 1 หรือโปรเซสระบบที่คุณไม่เข้าใจ\n\n## สรุป\n\n`kill PID` ขอด้วยดีด้วย SIGTERM ยกระดับเป็น `kill -9` เมื่อโปรเซสเพิกเฉยเท่านั้น",
      "labs": [
        {
          "id": "linux-17-kill-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: kill",
          "instructions": "A process ignores `kill 1234`. What is the right escalation?",
          "starterCode": "",
          "options": [
            "kill -9 1234, after giving it time to exit",
            "rm 1234",
            "kill -l 1234",
            "top -p 1234"
          ],
          "answerIndex": 0,
          "explanation": "SIGTERM is the polite default. SIGKILL (-9) forces it but skips cleanup, so use it last."
        }
      ]
    },
    {
      "slug": "linux-18-df",
      "titleEn": "df: disk space",
      "titleTh": "df: พื้นที่ดิสก์",
      "order": 18,
      "sectionEn": "Processes, Disks and Remote",
      "sectionTh": "โปรเซส ดิสก์ และระยะไกล",
      "contentEn": "`df` (disk free) reports how much space each mounted filesystem has, used and available.\n\n```bash\ndf             # sizes in 1K blocks (hard to read)\ndf -h          # human-readable: 20G, 512M\ndf -h /var     # the filesystem holding /var\ndf -i          # inodes instead of blocks\ndf -hT         # also show filesystem type\ndf -h --total  # add a total line\n```\n\n## Reading the output\n\nColumns: **Filesystem** (device), **Size**, **Used**, **Avail**, **Use%** and **Mounted on**. The path in the last column tells you where that disk appears in the tree. Entries such as `tmpfs` or `devtmpfs` are memory-backed and can usually be ignored.\n\n## Inodes\n\nA filesystem can fail with \"No space left on device\" even with free blocks if it runs out of **inodes**, the records that track each file. Millions of tiny files cause this. `df -i` shows inode use.\n\n## Disk full, now what?\n\n`df` says *which* filesystem is full, and `du` tells you *what* is using it. Typical culprits are logs in `/var/log`, Docker images, caches and old backups. Deleted files that a process still holds open keep using space until that process closes them (`lsof | grep deleted`).\n\n## Reserved space\n\nExt4 reserves about 5% for root, so Use% can reach 100% while `Avail` is a little off from `Size - Used`.\n\n## Conclusion\n\n`df -h` shows free space per filesystem. Pair it with `du` to find what filled it.",
      "contentTh": "`df` (disk free) รายงานว่าแต่ละ filesystem ที่เมานต์มีพื้นที่เท่าไร ใช้ไปเท่าไร และเหลือเท่าไร\n\n```bash\ndf             # ขนาดเป็นบล็อก 1K (อ่านยาก)\ndf -h          # อ่านง่าย: 20G, 512M\ndf -h /var     # filesystem ที่เก็บ /var\ndf -i          # inode แทนบล็อก\ndf -hT         # แสดงชนิด filesystem ด้วย\ndf -h --total  # เพิ่มบรรทัดรวม\n```\n\n## อ่านเอาต์พุต\n\nคอลัมน์: **Filesystem** (อุปกรณ์) **Size** **Used** **Avail** **Use%** และ **Mounted on** พาธในคอลัมน์สุดท้ายบอกว่าดิสก์นั้นปรากฏที่ไหนในต้นไม้ รายการอย่าง `tmpfs` หรือ `devtmpfs` อยู่บนหน่วยความจำและมักมองข้ามได้\n\n## Inode\n\nfilesystem ล้มเหลวด้วย \"No space left on device\" ได้แม้ยังมีบล็อกว่าง หาก **inode** หมด ซึ่งเป็นเรคคอร์ดที่ติดตามแต่ละไฟล์ ไฟล์เล็กนับล้านทำให้เกิดแบบนี้ `df -i` แสดงการใช้ inode\n\n## ดิสก์เต็ม แล้วทำอย่างไร\n\n`df` บอกว่า filesystem *ไหน* เต็ม และ `du` บอกว่า *อะไร* ใช้มัน ตัวการทั่วไปคือ log ใน `/var/log` อิมเมจ Docker cache และ backup เก่า ไฟล์ที่ลบแล้วแต่โปรเซสยังเปิดอยู่ยังกินพื้นที่จนกว่าโปรเซสนั้นจะปิดมัน (`lsof | grep deleted`)\n\n## พื้นที่สำรอง\n\nExt4 สำรองราว 5% ไว้ให้ root ดังนั้น Use% ถึง 100% ได้ขณะที่ `Avail` ต่างจาก `Size - Used` เล็กน้อย\n\n## สรุป\n\n`df -h` แสดงพื้นที่ว่างต่อ filesystem จับคู่กับ `du` เพื่อหาว่าอะไรทำให้มันเต็ม",
      "labs": [
        {
          "id": "linux-18-df-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: df",
          "instructions": "A server reports 'No space left on device' but df -h shows free space. What should you check?",
          "starterCode": "",
          "options": [
            "Inode usage with df -i",
            "The CPU load",
            "The number of users",
            "The kernel version"
          ],
          "answerIndex": 0,
          "explanation": "A filesystem can run out of inodes (file records) before it runs out of blocks. df -i shows it."
        }
      ]
    },
    {
      "slug": "linux-19-du",
      "titleEn": "du: folder size",
      "titleTh": "du: ขนาดโฟลเดอร์",
      "order": 19,
      "sectionEn": "Processes, Disks and Remote",
      "sectionTh": "โปรเซส ดิสก์ และระยะไกล",
      "contentEn": "`du` (disk usage) measures how much space files and directories use. Where `df` looks at a whole disk, `du` finds *what* is filling it.\n\n```bash\ndu -sh .               # total size of current directory\ndu -sh *               # size of each item here\ndu -h --max-depth=1 /var   # one level of subfolders\ndu -sh * | sort -h     # sorted, smallest to largest\ndu -ah . | sort -rh | head -20   # 20 biggest files and folders\ndu -sh --exclude=node_modules .  # skip a folder\n```\n\n## Key flags\n\n`-s` summary (one total per argument), `-h` human units, `-a` include files not just directories, `-c` add a grand total, and `--max-depth=N` (or `-d N`) limits depth.\n\n## Sorting by size\n\n`sort -h` understands units like 4.0K and 1.2G. `sort -rh` puts the largest first. Together with `head` this is the standard \"what is eating my disk?\" recipe.\n\n## Disk usage vs file size\n\n`du` counts blocks actually allocated. Sparse files and many small files can differ from the sizes `ls -l` shows. `du --apparent-size` reports the logical size instead.\n\n## Finding the culprit\n\nStart at the full filesystem (`df -h`), then drill down: `du -h --max-depth=1 /`, pick the biggest folder, repeat. `ncdu` is an interactive tool that does this with a browsable view.\n\n## Conclusion\n\n`du -sh *` shows what is big here, and `du -ah . | sort -rh | head` finds the biggest items. Use it after `df` shows a full disk.",
      "contentTh": "`du` (disk usage) วัดว่าไฟล์และไดเรกทอรีใช้พื้นที่เท่าไร ขณะที่ `df` ดูทั้งดิสก์ `du` หาว่า *อะไร* ทำให้มันเต็ม\n\n```bash\ndu -sh .               # ขนาดรวมของไดเรกทอรีปัจจุบัน\ndu -sh *               # ขนาดของแต่ละรายการที่นี่\ndu -h --max-depth=1 /var   # โฟลเดอร์ย่อยหนึ่งระดับ\ndu -sh * | sort -h     # เรียงจากเล็กไปใหญ่\ndu -ah . | sort -rh | head -20   # 20 ไฟล์และโฟลเดอร์ที่ใหญ่สุด\ndu -sh --exclude=node_modules .  # ข้ามโฟลเดอร์\n```\n\n## flag สำคัญ\n\n`-s` สรุป (หนึ่งผลรวมต่ออาร์กิวเมนต์) `-h` หน่วยที่อ่านง่าย `-a` รวมไฟล์ ไม่ใช่แค่ไดเรกทอรี `-c` เพิ่มผลรวมทั้งหมด และ `--max-depth=N` (หรือ `-d N`) จำกัดความลึก\n\n## เรียงตามขนาด\n\n`sort -h` เข้าใจหน่วยอย่าง 4.0K และ 1.2G `sort -rh` วางตัวใหญ่สุดก่อน ร่วมกับ `head` นี่คือสูตรมาตรฐานของ \"อะไรกินดิสก์ฉัน\"\n\n## การใช้ดิสก์เทียบกับขนาดไฟล์\n\n`du` นับบล็อกที่จัดสรรจริง sparse file และไฟล์เล็กจำนวนมากอาจต่างจากขนาดที่ `ls -l` แสดง `du --apparent-size` รายงานขนาดเชิงตรรกะแทน\n\n## หาตัวการ\n\nเริ่มที่ filesystem เต็ม (`df -h`) แล้วเจาะลง: `du -h --max-depth=1 /` เลือกโฟลเดอร์ที่ใหญ่สุด แล้วทำซ้ำ `ncdu` เป็นเครื่องมือโต้ตอบที่ทำสิ่งนี้ด้วยมุมมองที่เรียกดูได้\n\n## สรุป\n\n`du -sh *` แสดงว่าอะไรใหญ่ที่นี่ และ `du -ah . | sort -rh | head` หารายการที่ใหญ่สุด ใช้หลัง `df` แสดงว่าดิสก์เต็ม",
      "labs": [
        {
          "id": "linux-19-du-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: du",
          "instructions": "Which command shows the total size of the current directory in human-readable form?",
          "starterCode": "",
          "options": [
            "du -sh .",
            "df -h .",
            "ls -S .",
            "du -a ."
          ],
          "answerIndex": 0,
          "explanation": "-s gives one summary total and -h prints human units. df reports whole filesystems, not folders."
        }
      ]
    },
    {
      "slug": "linux-20-ssh",
      "titleEn": "ssh: remote login",
      "titleTh": "ssh: ล็อกอินระยะไกล",
      "order": 20,
      "sectionEn": "Processes, Disks and Remote",
      "sectionTh": "โปรเซส ดิสก์ และระยะไกล",
      "contentEn": "`ssh` (Secure Shell) opens an encrypted shell on another machine. It is how you administer servers, and it also carries file copies and tunnels.\n\n```bash\nssh ann@server.example.com        # log in as ann\nssh -p 2222 ann@server            # non-default port\nssh -i ~/.ssh/mykey ann@server    # choose a key\nssh ann@server 'df -h'            # run one command and exit\nscp file.txt ann@server:/tmp/     # copy a file over ssh\nssh -L 8080:localhost:80 ann@server   # forward a local port\n```\n\n## Keys beat passwords\n\nCreate a key pair with `ssh-keygen -t ed25519`. The **private** key stays on your machine and must never be shared (`chmod 600`). Put the **public** key (`.pub`) on the server with `ssh-copy-id ann@server`. Login then needs no password, and you can disable password logins entirely.\n\n## The config file\n\n`~/.ssh/config` saves typing:\n\n```\nHost prod\n  HostName server.example.com\n  User ann\n  IdentityFile ~/.ssh/mykey\n```\n\nThen `ssh prod` is enough, and `scp` and `git` use the same alias.\n\n## Host keys\n\nThe first connection asks you to trust the server's fingerprint, stored in `~/.ssh/known_hosts`. A later \"REMOTE HOST IDENTIFICATION HAS CHANGED\" warning means the server was rebuilt or someone is intercepting: investigate before continuing.\n\n## Security basics\n\nDisable root login and passwords on servers, keep keys protected with a passphrase, and use `ssh-agent` to avoid retyping it.\n\n## Conclusion\n\n`ssh user@host` logs in securely. Use key pairs and a config file, protect the private key and heed host-key warnings.",
      "contentTh": "`ssh` (Secure Shell) เปิด shell ที่เข้ารหัสบนเครื่องอื่น เป็นวิธีที่คุณดูแลเซิร์ฟเวอร์ และยังใช้ส่งการคัดลอกไฟล์และ tunnel ได้ด้วย\n\n```bash\nssh ann@server.example.com        # ล็อกอินเป็น ann\nssh -p 2222 ann@server            # พอร์ตที่ไม่ใช่ค่าเริ่มต้น\nssh -i ~/.ssh/mykey ann@server    # เลือกคีย์\nssh ann@server 'df -h'            # รันคำสั่งเดียวแล้วออก\nscp file.txt ann@server:/tmp/     # คัดลอกไฟล์ผ่าน ssh\nssh -L 8080:localhost:80 ann@server   # ส่งต่อพอร์ตในเครื่อง\n```\n\n## คีย์ดีกว่ารหัสผ่าน\n\nสร้างคู่คีย์ด้วย `ssh-keygen -t ed25519` คีย์ **ส่วนตัว** อยู่บนเครื่องคุณและห้ามแชร์ (`chmod 600`) วางคีย์ **สาธารณะ** (`.pub`) บนเซิร์ฟเวอร์ด้วย `ssh-copy-id ann@server` จากนั้นล็อกอินไม่ต้องใช้รหัสผ่าน และคุณปิดการล็อกอินด้วยรหัสผ่านได้เลย\n\n## ไฟล์ config\n\n`~/.ssh/config` ประหยัดการพิมพ์:\n\n```\nHost prod\n  HostName server.example.com\n  User ann\n  IdentityFile ~/.ssh/mykey\n```\n\nจากนั้น `ssh prod` ก็พอ และ `scp` กับ `git` ใช้ alias เดียวกัน\n\n## host key\n\nการเชื่อมต่อครั้งแรกขอให้คุณเชื่อลายนิ้วมือของเซิร์ฟเวอร์ ซึ่งเก็บใน `~/.ssh/known_hosts` คำเตือน \"REMOTE HOST IDENTIFICATION HAS CHANGED\" ภายหลังหมายถึงเซิร์ฟเวอร์ถูกสร้างใหม่หรือมีคนดักข้อมูล: สืบสวนก่อนทำต่อ\n\n## พื้นฐานความปลอดภัย\n\nปิดการล็อกอิน root และรหัสผ่านบนเซิร์ฟเวอร์ ป้องกันคีย์ด้วย passphrase และใช้ `ssh-agent` เพื่อไม่ต้องพิมพ์ซ้ำ\n\n## สรุป\n\n`ssh user@host` ล็อกอินอย่างปลอดภัย ใช้คู่คีย์และไฟล์ config ปกป้องคีย์ส่วนตัวและใส่ใจคำเตือน host key",
      "labs": [
        {
          "id": "linux-20-ssh-quiz",
          "kind": "quiz",
          "level": "intermediate",
          "title": "Check: ssh",
          "instructions": "Which file should you NEVER share or copy to a server when setting up key-based ssh login?",
          "starterCode": "",
          "options": [
            "The private key (e.g. id_ed25519)",
            "The public key (id_ed25519.pub)",
            "~/.ssh/config",
            "known_hosts"
          ],
          "answerIndex": 0,
          "explanation": "Only the public key goes on the server. The private key proves your identity and must stay secret (chmod 600)."
        }
      ]
    }
  ]
};

export default course;
