# Student Survival Kit (Full-Stack React + Express + MySQL) — Setup & Run Guide

Follow these steps in **VS Code** to run the MySQL 8.0 database, Express backend, and React frontend together on your PC.

---

## Prerequisites
- **Node.js** (v18 or newer) and **npm**
- **MySQL 8.0 Server** (and **MySQL Workbench** or MySQL Command Line Client)
- **VS Code**

---

## Step 1: Set Up the MySQL 8.0 Database

You can run the SQL scripts either in **MySQL Workbench** or in **VS Code Terminal**.

### Option A: Using MySQL Workbench (Easiest for Beginners)
1. Open **MySQL Workbench** and connect to your local MySQL 8.0 server (`root`).
2. Open and execute the SQL files in order (**File -> Open SQL Script -> Lightning Bolt Icon**):
   1. `database/01_schema.sql` — Creates `student_survival_kit` database, 9 normalized tables, constraints, and indexes.
   2. `database/02_seed_data.sql` — Inserts sample students (including demo user `demo@college.edu` / `student123`), subjects, tasks, notes, and study sessions.
   3. `database/03_views_procedures_triggers.sql` — Creates all 4 Views, 2 Functions, 4 Stored Procedures (including the Cursor procedure), and 3 Triggers.
   4. *(Optional Viva Demo)* Run queries from `database/04_syllabus_queries_demo.sql` and `database/05_transactions_and_ddl_demo.sql`.

### Option B: Using Command Line / PowerShell
```powershell
cd path\to\student-survival-kit
mysql -u root -p < database\01_schema.sql
mysql -u root -p < database\02_seed_data.sql
mysql -u root -p < database\03_views_procedures_triggers.sql
```

---

## Step 2: Configure & Start the Express Backend (`backend/`)

Open **Terminal 1** inside VS Code:

```powershell
cd backend
npm install
copy .env.example .env
```

Edit `backend/.env` and put your real MySQL `root` password:
```env
PORT=5000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD_HERE
DB_NAME=student_survival_kit
JWT_SECRET=student_survival_kit_dev_jwt_secret_change_me
CORS_ORIGIN=http://localhost:5173
```

Start the Express API server:
```powershell
npm start
```
You should see:
`Student Survival Kit API listening on http://localhost:5000`

Check `http://localhost:5000/api/health` in your browser — it should return `{"status":"ok","database":"student_survival_kit",...}`.

---

## Step 3: Start the React Frontend (`student-survival-kit/`)

Open **Terminal 2** inside VS Code (in the root `student-survival-kit` folder):

```powershell
npm install
copy .env.example .env
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`) in your browser.

### Logging In & Testing MySQL Persistence
1. Click **Demo Student Login** (or go to **Login**).
2. Click **Use Demo Account (`demo@college.edu`)** and **Login to Dashboard**.
3. Open **To-Do List & Deadlines**, **My Notes**, or **Study Hub -> Study Planner**.
4. You will see the **`MySQL Synced`** badge.
5. Add, edit, toggle, or delete a task/note/study session, then **refresh the page** — all changes stay loaded directly from MySQL!
6. Register a second student account on `/register` to verify **multi-user data isolation** (the new student starts with an empty workspace and cannot see Aarav's records).

---

## Step 4: Running Unit Tests & Production Build

```powershell
npm test
npm run build
```
