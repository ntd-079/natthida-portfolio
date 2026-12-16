# Natthida Kueaprajong — เว็บไซต์พอร์ตโฟลิโอส่วนตัว

เว็บไซต์พอร์ตโฟลิโอส่วนตัวของ **ณัฐธิดา เกื้อประจง (อันดา)** นักศึกษาชั้นปีที่ 3 สาขาวิศวกรรมคอมพิวเตอร์ สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง วิทยาเขตชุมพรเขตรอุดมศักดิ์

พัฒนาด้วย **Next.js 16**, **React 19**, **TypeScript** และ **Tailwind CSS** สำหรับนำเสนอผลงานพัฒนาเว็บแบบ Full-Stack ทักษะทางเทคนิค และช่องทางการติดต่อ

---

## ฟีเจอร์หลัก

- **ส่วนแนะนำตัวและโปรไฟล์:** แสดงข้อมูลแนะนำตัว รูปโปรไฟล์ และปุ่มลัดสำหรับดูเรซูเม่หรือเลื่อนไปยังส่วนผลงาน
- **ส่วนแสดงผลงานเด่น (Featured Projects):** แสดงการ์ดโปรเจกพร้อมภาพตัวอย่าง คำอธิบายรายละเอียด และแท็กเทคโนโลยีที่ใช้
- **ส่วนทักษะและเครื่องมือ (Tech & Tools):** แสดงรายการเทคโนโลยีและเครื่องมือ 15 รายการพร้อมไอคอน SVG
- **แถบนำทางและแอนิเมชันลื่นไหล:** แถบเมนูแบบ Sticky ที่ติดตามตำแหน่งการเลื่อนหน้าจอ แอนิเมชันเมื่อเลื่อนหน้า (Scroll Reveal) และรองรับการแสดงผลทั้งบนเดสก์ท็อปและมือถือ
- **ส่วนติดต่อท้ายเว็บ (Footer):** รวมข้อมูลที่อยู่ เบอร์โทร อีเมล พร้อมลิงก์ไปยัง GitHub, LinkedIn และ Facebook

---

## ผลงานเด่น

1. **Project DormHub** — *แพลตฟอร์มเปรียบเทียบและจองหอพัก (สจล. วิทยาเขตชุมพรเขตรอุดมศักดิ์)*  
   เว็บแอปพลิเคชันสำหรับค้นหา เปรียบเทียบ และจองหอพักใกล้มหาวิทยาลัย พร้อมแดชบอร์ดสำหรับเจ้าของหอพักในการจัดการประกาศ สถานะห้องว่าง และคำขอจอง  
   `HTML/CSS` `Next.js 14` `Node.js` `JavaScript` `PostgreSQL`

2. **Project To-Do List**  
   เว็บแอปพลิเคชันจัดการรายการสิ่งที่ต้องทำแบบ Full-Stack รองรับการสร้างและจัดลำดับความสำคัญของงาน กำหนดวันครบกำหนด ติดตามความคืบหน้ารายวัน ดูประวัติงาน พร้อมระบบยืนยันตัวตนด้วย JWT และจัดเก็บข้อมูลบนคลาวด์  
   `HTML5` `CSS3` `JavaScript` `Tailwind CSS` `Node.js` `Express.js` `Supabase`

3. **CE04 Cashflow** — *เว็บแอปพลิเคชันจัดการเงินกองกลางรุ่น*  
   เว็บแอปพลิเคชันสำหรับบันทึกรายรับ-รายจ่ายพร้อมอัปโหลดสลิป ติดตามสถานะการชำระเงินรายบุคคล นำเข้า/ส่งออกไฟล์ Excel และซิงก์ข้อมูลการชำระเงินอัตโนมัติผ่าน Google Forms  
   `Next.js 16` `React 19` `TypeScript` `Tailwind CSS` `Supabase (PostgreSQL & Storage)` `SheetJS (xlsx)` `Google Apps Script`

---

## เทคโนโลยีที่ใช้พัฒนา

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router & Turbopack)
- **UI Library:** [React 19](https://react.dev/)
- **ภาษาที่ใช้:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **ฟอนต์:** Chakra Petch, IBM Plex Sans Thai, JetBrains Mono (`next/font/google`)
- **ตรวจสอบโค้ด:** ESLint (`eslint-config-next`)

---

## โครงสร้างโปรเจก

```text
my-portfolio/
├── app/
│   ├── globals.css          # สไตล์หลักและค่า Theme ของ Tailwind
│   ├── layout.tsx           # Layout หลัก ฟอนต์ และ Metadata
│   └── page.tsx             # หน้าแรกของเว็บไซต์
├── components/
│   ├── Footer.tsx           # ส่วนท้ายเว็บ ข้อมูลติดต่อ และลิงก์โซเชียล
│   ├── HeroConsole.tsx      # ส่วนแนะนำตัวและโปรไฟล์
│   ├── LoadingScreen.tsx    # หน้าจอโหลดเริ่มต้น
│   ├── Navbar.tsx           # แถบนำทางด้านบนพร้อมระบบติดตาม section
│   ├── PortfolioPage.tsx    # คอมโพเนนต์หลักรวมทุกส่วนของหน้าเว็บ
│   ├── ProjectsSection.tsx  # ส่วนแสดงการ์ดผลงานเด่น
│   ├── RetroModal.tsx       # หน้าต่างป๊อปอัปแสดงเรซูเม่และรายละเอียดโปรเจก
│   ├── ScrollReveal.tsx     # แอนิเมชันแสดงผลเมื่อเลื่อนหน้าจอ
│   └── SkillsSection.tsx    # ส่วนแสดง Tech & Tools พร้อมไอคอน SVG
├── data/
│   └── portfolio.ts         # ศูนย์รวมข้อมูลโปรไฟล์ ผลงาน ทักษะ และช่องทางติดต่อ
├── lib/
│   └── sound.ts             # ยูทิลิตีเสียงตอบรับการกดปุ่มด้วย Web Audio API
├── public/
│   └── images/              # รูปโปรไฟล์ โลโก้ และภาพตัวอย่างผลงาน
├── next.config.ts
└── package.json
```

---

## วิธีการติดตั้งและใช้งานในเครื่อง

### ความต้องการของระบบ

- **Node.js** เวอร์ชัน 20 ขึ้นไป
- **npm**

### ขั้นตอนการรันโปรเจก

1. โคลน Repository:

   ```bash
   git clone https://github.com/ntd-079/natthida-portfolio.git
   cd natthida-portfolio
   ```

2. ติดตั้งแพ็กเกจทั้งหมด:

   ```bash
   npm install
   ```

3. เริ่มรันเซิร์ฟเวอร์สำหรับพัฒนา:

   ```bash
   npm run dev
   ```

4. เปิดเบราว์เซอร์ไปที่ [http://localhost:3002](http://localhost:3002)

### คำสั่งที่ใช้งานได้

| คำสั่ง | คำอธิบาย |
| --- | --- |
| `npm run dev` | รันเซิร์ฟเวอร์สำหรับพัฒนาที่พอร์ต `3002` |
| `npm run build` | สร้างไฟล์ Production Build |
| `npm run start` | รันเซิร์ฟเวอร์โหมด Production ที่พอร์ต `3002` |
| `npm run lint` | ตรวจสอบคุณภาพโค้ดด้วย ESLint |

---

## ช่องทางการติดต่อ

- **ที่อยู่:** Kraburi Ranong Thailand
- **อีเมล:** [natthida45869@gmail.com](mailto:natthida45869@gmail.com)
- **GitHub:** [github.com/ntd-079](https://github.com/ntd-079)
- **LinkedIn:** [linkedin.com/in/natthida-kueaprajong-082a3b456](https://www.linkedin.com/in/natthida-kueaprajong-082a3b456/)
- **Facebook:** [facebook.com/natthida.kueaprajong.2025](https://www.facebook.com/natthida.kueaprajong.2025?locale=th_TH)
