# 📄 AIJAIA Docs – Full Stack Document Editor

A lightweight full-stack document editor built with Next.js, Prisma, and TipTap.

Users can create, edit, upload, and share documents through a simple and intuitive interface.

---

## 🚀 Features

### 📝 Document Creation & Editing
- Create and rename documents
- Rich-text editing (TipTap):
  - Bold, Italic, Underline
  - Headings
  - Bullet & Numbered lists
- Save and reopen documents
- Formatting preserved using HTML storage

### 📂 File Upload
- Upload `.txt` files
- Automatically converts uploaded files into editable documents
- File content is pre-filled in the editor

### 🔗 Sharing
- Each document has an owner
- Share documents via email
- Clear separation:
  - **My Documents**
  - **Shared With Me**

### 💾 Persistence
- Data is stored using Prisma + SQLite
- Documents persist after refresh
- Sharing relationships are stored and retrieved

---

## 🧑‍💻 Simulated User Model

Authentication is mocked for simplicity.

**Current user:** `karthik@ajaia.com`

Sharing works by storing email addresses as a comma-separated string.

---

## 🛠️ Tech Stack

- **Frontend:** Next.js (App Router), React  
- **Editor:** TipTap  
- **Backend:** Next.js API Routes  
- **Database:** Prisma + SQLite  
- **Styling:** Tailwind CSS  

---

## ⚙️ Setup Instructions
```bash
git clone <your-repo-url>
cd ajaia-docs
npm install
npx prisma migrate dev
npm run dev
```
---

## 🧪 Automated Test

A basic Jest test is included to validate:

- Document structure (title + content)
- Sharing logic (email validation)

Run tests:

```bash
npm test