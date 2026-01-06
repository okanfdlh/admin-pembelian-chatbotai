# 📦 Admin Pembelian & Chatbot AI

Sistem admin sederhana untuk:
- Input data pembelian produk
- Cancel pembelian oleh admin (stok otomatis kembali)
- Monitoring stok produk
- Chatbot AI untuk membantu admin

Project ini dibuat sebagai technical pretest menggunakan stack Node.js.

---

## 🧰 Tech Stack

- Backend: Node.js, Express.js
- Template Engine: EJS
- Database: MySQL
- ORM: Prisma
- UI: Tailwind CSS (CDN)
- AI Integration: OpenAI API
- Tools: Nodemon, dotenv

---

---

## ⚙️ Prasyarat

- Node.js v18+
- MySQL
- npm

---

## 🚀 Cara Install & Menjalankan Project

### 1. Clone Repository
git clone <URL_REPOSITORY_GITHUB>
cd admin-pembelian-ai

---

### 2. Install Dependency
npm install

---

### 3. Setup Database MySQL

Buat database baru:

---

### 4. Setup Environment Variable

Buat file `.env` di root project:
DATABASE_URL="mysql://root:@localhost:3306/admin_pembelian"
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxx

---

### 5. Setup Prisma

Jalankan migration:
npx prisma migrate dev --name init
Isi data awal:
node prisma/seed.js

---

### 6. Jalankan Aplikasi
http://localhost:3000

---

## 🌐 Endpoint Aplikasi

| Fitur | URL |
|------|-----|
| Produk | http://localhost:3000/products |
| Pembelian | http://localhost:3000/purchases |
| Chatbot AI | http://localhost:3000/chatbot |

---

## 📦 Fitur Utama

### Produk
- Menampilkan daftar produk
- Menampilkan stok produk
- Input pembelian

### Pembelian
- Menyimpan data pembelian
- Cancel pembelian
- Stok otomatis kembali

### Chatbot AI
- Terintegrasi OpenAI API
- Berfungsi sebagai asisten admin toko

---

## 🔐 Keamanan
- API Key disimpan di file `.env`
- Jangan commit `.env` ke repository

---

## 📌 Catatan
Project ini dibuat untuk kebutuhan technical test dan pembelajaran backend Node.js + AI integration.

