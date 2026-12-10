# Student Survival Kit — Complete DBMS & MySQL 8.0 Project Documentation

**Course:** B.Tech CSE (AI/ML) — Database Management Systems (DBMS)  
**Architecture:** React 18 (Vite) + Node.js / Express.js + MySQL 8.0  

---

## 1. Project Database Introduction
**Student Survival Kit** is a full-stack web application built for college students to manage their daily academic life — tasks, deadlines, study notes, weekly study planner, attendance, subjects, and campus events. Previously, the app only saved data inside browser `localStorage`, which disappears if browser data is cleared or a different device is used. Integrating **MySQL 8.0** turns it into a multi-user relational database system where each student's records are permanently saved, normalized, secured, and queried via SQL.

## 2. Why MySQL Is Used
1. **Structured & Relational Data:** Students own Tasks, Notes, Study Sessions, Subjects, and Event Registrations with clear relationships.
2. **Data Integrity & Constraints:** Primary keys, foreign keys (`ON DELETE CASCADE` / `SET NULL`), `CHECK`, `UNIQUE`, and `NOT NULL` prevent invalid or orphan records automatically.
3. **ACID Transactions:** Related operations (like completing a task and logging a study session together) are guaranteed to either succeed completely (`COMMIT`) or undo safely (`ROLLBACK`).
4. **Rich SQL Capabilities:** Supports Views, B-Tree Indexes, Stored Procedures, Stored Functions, Triggers, and Cursors natively.
5. **Industry Standard & Easy Setup:** Works cleanly with **MySQL Workbench**, MySQL CLI, and Node.js `mysql2` parameterized queries.

## 3. Database Architecture (3-Tier Architecture)
```text
+--------------------------+       HTTP / JSON        +-------------------------------+      Parameterized SQL      +---------------------------+
|   React 18 Frontend      |  <--  (Fetch API +   --> |   Node.js + Express Backend   |  <--    (mysql2/promise   --> |      MySQL 8.0 Server     |
|   (Vite @ Port 5173)     |       Bearer JWT)        |        (Port 5000)            |         Pool + SQL)         |   (student_survival_kit)  |
+--------------------------+                          +-------------------------------+                             +---------------------------+
```

## 4. Entity-Relationship (ER) Diagram
```text
                         +-------------------+
                         |     Students      | (Strong Entity)
                         +-------------------+
                         | PK student_id     |
                         |    name           |
                         | UQ email          |
                         |    password_hash  |
                         |    branch, sem    |
                         | UQ roll_no, goal  |
                         +---------+---------+
                                   |
       +---------------+-----------+-----------+---------------+-------------------+
       | 1             | 1                     | 1             | 1                 | 1
       |               |                       |               |                   |
       v N             v N                     v N             v N                 v M (via associative)
+-------------+ +-------------+         +---------------+ +--------------+  +--------------------+
|    Tasks    | |    Notes    |         |Study_Sessions | | Activity_Log |  |  Student_Subjects  |
+-------------+ +-------------+         +---------------+ +--------------+  +--------------------+
| PK task_id  | | PK note_id  |         | PK session_id | | PK log_id    |  | PK,FK student_id   |
| FK student  | | FK student  |         | FK student    | | FK student   |  | PK,FK subject_id   |
| FK subject? | | FK subject? |         | FK subject?   | | entity_type  |  | total_classes      |
| title,status| | title,body  |         | day, topic    | | action_type  |  | attended_classes   |
| deadline    | | is_pinned   |         | duration_hrs  | | details      |  +---------+----------+
+------+------+ +------+------+         +------+--------+ +--------------+            |
       | N             | N                     | N             (Weak/Audit            | N
       +---------------+-----------+-----------+                Entity)               |
                                   |                                                  |
                                   v 0..1 / 1                                         |
                         +-------------------+                                        |
                         |     Subjects      | <--------------------------------------+
                         +-------------------+
                         | PK subject_id     |
                         | UQ subject_code   |
                         | UQ subject_name   |
                         | credits, semester |
                         +-------------------+

  Students (M) ----< [ Event_Registrations (student_id, event_id, registered_at) ] >---- (N) Events
```

## 5. Relational Schema
- `Students(<u>student_id</u>, name, email, password_hash, branch, semester, roll_no, goal, created_at, updated_at)`
- `Subjects(<u>subject_id</u>, subject_code, subject_name, credits, semester)`
- `Student_Subjects(<u>student_id (FK)</u>, <u>subject_id (FK)</u>, total_classes, attended_classes)`
- `Tasks(<u>task_id</u>, student_id (FK), subject_id (FK), title, category, priority, deadline, status, created_at, updated_at)`
- `Notes(<u>note_id</u>, student_id (FK), subject_id (FK), subject_label, title, content, is_pinned, updated_at, created_at)`
- `Study_Sessions(<u>session_id</u>, student_id (FK), subject_id (FK), subject_label, day_of_week, topic, duration_hours, duration_label, is_completed, created_at)`
- `Events(<u>event_id</u>, title, category, event_date, venue, organizer)`
- `Event_Registrations(<u>student_id (FK)</u>, <u>event_id (FK)</u>, registered_at)`
- `Activity_Log(<u>log_id</u>, student_id (FK), entity_type, entity_id, action_type, details, logged_at)`

## 6. Table Descriptions
| Table | Entity Type | Purpose |
|---|---|---|
| `Students` | Strong Entity | Stores registered student profiles and bcrypt-hashed passwords. |
| `Subjects` | Strong Entity | Stores university subjects (`subject_code`, `credits`, `semester`) once without duplication. |
| `Student_Subjects` | Associative (M:N) | Maps students to enrolled subjects and tracks subject-wise attendance. |
| `Tasks` | Strong / Dependent | Stores daily to-dos, assignments, tests, and deadlines per student. |
| `Notes` | Strong / Dependent | Stores personal study notes with subject label and pinned status. |
| `Study_Sessions` | Strong / Dependent | Stores weekly Study Planner sessions and study duration in hours. |
| `Events` | Strong Entity | Stores college workshops, hackathons, and coding competitions. |
| `Event_Registrations` | Associative (M:N) | Links students to the campus events they registered for. |
| `Activity_Log` | Weak / Audit Entity | Automatically stores logs created by database Triggers (`TASK_CREATED`, `STATUS_CHANGED`, `NOTE_DELETED`). |

## 7. Primary Keys and Foreign Keys
- **Primary Keys (`PK`):** Uniquely identify every row (`student_id`, `subject_id`, `task_id`, `note_id`, `session_id`, `event_id`, `log_id`), plus composite primary keys `(student_id, subject_id)` and `(student_id, event_id)`.
- **Foreign Keys (`FK`):**
  - `Tasks.student_id -> Students.student_id` (`ON DELETE CASCADE ON UPDATE CASCADE`): Deleting a student deletes their tasks cleanly.
  - `Tasks.subject_id -> Subjects.subject_id` (`ON DELETE SET NULL ON UPDATE CASCADE`): Deleting a subject does not wipe out a student's personal task; it safely sets `subject_id` to `NULL`.
  - Same `CASCADE` / `SET NULL` rules apply across `Notes`, `Study_Sessions`, `Student_Subjects`, `Event_Registrations`, and `Activity_Log`.

## 8. Relationships and Cardinality
| Relationship | Cardinality | Participation |
|---|---|---|
| `Students` creates `Tasks` | **1 : N** (One-to-Many) | Partial on Students (new student may have 0 tasks — e.g. Ananya), Total on Tasks. |
| `Students` writes `Notes` | **1 : N** (One-to-Many) | Partial on Students, Total on Notes. |
| `Students` logs `Study_Sessions` | **1 : N** (One-to-Many) | Partial on Students, Total on Study_Sessions. |
| `Students` generates `Activity_Log` | **1 : N** (One-to-Many) | Partial on Students, Total on Activity_Log (Weak Entity). |
| `Subjects` linked to `Tasks` / `Notes` / `Study_Sessions` | **1 : N** (Optional) | Partial on both sides (general tasks may have `subject_id = NULL`). |
| `Students` enrolls in `Subjects` (`Student_Subjects`) | **M : N** (Many-to-Many) | A student studies many subjects; a subject has many students. |
| `Students` joins `Events` (`Event_Registrations`) | **M : N** (Many-to-Many) | A student registers for many events; an event has many student participants. |

## 9. Normalization Explanation (1NF, 2NF, 3NF, BCNF)
1. **First Normal Form (1NF):** Every column holds atomic (single) values with no repeating groups or comma-separated lists. For example, a student's multiple tasks and subjects are stored as separate rows in `Tasks` and `Student_Subjects`, not inside one column of `Students`.
2. **Second Normal Form (2NF):** In composite-key tables like `Student_Subjects(student_id, subject_id, total_classes, attended_classes)`, every non-key attribute depends on the **entire** composite key `(student_id, subject_id)`, not just `student_id` or `subject_id` alone (student name stays in `Students`; subject credits stay in `Subjects`).
3. **Third Normal Form (3NF):** There are no transitive dependencies (`non-key -> non-key`). Subject details (`subject_code`, `credits`, `semester`) depend only on `Subjects.subject_id`, so changing a subject's name or credit count only requires updating one row in `Subjects` — preventing update, insertion, and deletion anomalies.
4. **Boyce-Codd Normal Form (BCNF):** For every non-trivial functional dependency `X -> Y` in our tables, `X` is a superkey (`student_id`, `email`, `roll_no`, `subject_id`, `subject_code`, `(student_id, subject_id)`).

## 10. Important SQL Queries (Verified Real Outputs)
*(Executed directly against MySQL 8.0.46 using `database/04_syllabus_queries_demo.sql`.)*

### Top 3 Pending Tasks by Earliest Deadline (`SELECT`, `WHERE`, `ORDER BY`, `LIMIT`)
```sql
SELECT task_id, title, category, priority, deadline, status
FROM Tasks WHERE status = 'Pending' ORDER BY deadline ASC LIMIT 3;
```
**Observed Output:**
```text
+---------+-----------------------------------------------+------------+----------+------------+---------+
| task_id | title                                         | category   | priority | deadline   | status  |
+---------+-----------------------------------------------+------------+----------+------------+---------+
|       1 | Submit Web Development Lab File (React Hooks) | Assignment | High     | 2026-12-08 | Pending |
|       8 | Revise Linear Regression Cost Function        | Test       | Medium   | 2026-12-10 | Pending |
|       2 | Prepare DSA Unit 3 Trees & Graphs Quiz        | Test       | High     | 2026-12-11 | Pending |
+---------+-----------------------------------------------+------------+----------+------------+---------+
```

## 11. DDL and DML Examples
- **DDL (`database/01_schema.sql` & `05_transactions_and_ddl_demo.sql`):** `CREATE DATABASE`, `CREATE TABLE`, `ALTER TABLE temp_ddl_demo ADD/MODIFY/DROP COLUMN`, `TRUNCATE TABLE temp_ddl_demo`, `DROP TABLE temp_ddl_demo` (run safely on a temporary demo table so real user data stays safe).
- **DML (`02_seed_data.sql` & Express routes):** `INSERT INTO Tasks/Notes/Study_Sessions`, `UPDATE Tasks SET ...`, `DELETE FROM Notes WHERE ...`.

## 12. Aggregate Functions & `GROUP BY` / `HAVING`
```sql
SELECT COALESCE(sb.subject_name, ss.subject_label) AS subject_name,
       COUNT(ss.session_id) AS session_count,
       SUM(ss.duration_hours) AS total_study_hours,
       ROUND(AVG(ss.duration_hours), 2) AS avg_hours_per_session,
       MIN(ss.duration_hours) AS shortest_session,
       MAX(ss.duration_hours) AS longest_session
FROM Study_Sessions ss
LEFT JOIN Subjects sb ON ss.subject_id = sb.subject_id
GROUP BY COALESCE(sb.subject_name, ss.subject_label)
HAVING SUM(ss.duration_hours) >= 2.00
ORDER BY total_study_hours DESC;
```
**Observed Output:**
```text
+------------------------------+---------------+-------------------+-----------------------+------------------+-----------------+
| subject_name                 | session_count | total_study_hours | avg_hours_per_session | shortest_session | longest_session |
+------------------------------+---------------+-------------------+-----------------------+------------------+-----------------+
| Database Management Systems  |             2 |              4.50 |                  2.25 |             2.00 |            2.50 |
| Data Structures & Algorithms |             2 |              3.50 |                  1.75 |             1.50 |            2.00 |
| AI & Machine Learning Basics |             2 |              2.50 |                  1.25 |             1.00 |            1.50 |
+------------------------------+---------------+-------------------+-----------------------+------------------+-----------------+
```

## 13. SQL Joins
Implemented in `database/04_syllabus_queries_demo.sql`:
- **INNER JOIN:** Matches tasks that have both a Student and a Subject (7 rows).
- **LEFT JOIN (`Students LEFT JOIN Tasks`):** Shows all 4 students including `Ananya Singh` (`task_id = NULL`).
- **RIGHT JOIN (`Tasks RIGHT JOIN Subjects`):** Shows all 6 subjects including `MA-201` and `CS-205` (`task_id = NULL`).
- **FULL OUTER JOIN Equivalent (`LEFT JOIN ... UNION RIGHT JOIN`):** Combines unmatched students (`Ananya Singh`) and unmatched subjects (`MA-201`, `CS-205`) cleanly in MySQL 8.0.

## 14. Nested Queries & Set Operations
- **Subquery > Average:** Returns `Aarav Sharma` and `Riya Verma` (each with `2` completed tasks, above average).
- **`NOT EXISTS` (Students with 0 tasks):** Returns `Ananya Singh (ananya@college.edu)`.
- **`UNION` & `UNION ALL`:** Combines items across `Tasks` & `Notes`, and subject labels across `Notes` & `Study_Sessions`.
- **`INTERSECT` Equivalent (`EXISTS ... AND EXISTS ...`):** Finds students who created both Tasks and Notes (`Aarav Sharma`, `Riya Verma`).
- **`MINUS` Equivalent (`NOT EXISTS`):** Finds students without Tasks (`Ananya Singh`).

## 15. Views & Indexing
- **4 Views (`03_views_procedures_triggers.sql`):**
  1. `Student_Task_Summary` (powers `GET /api/analytics/summary`)
  2. `Completed_Tasks_View`
  3. `Pending_Tasks_View` (calculates `days_remaining` via `DATEDIFF`)
  4. `Study_Hours_Summary`
- **B-Tree Indexes:** `idx_tasks_student_status (student_id, status)`, `idx_tasks_deadline`, `idx_notes_student_pinned`, `idx_sessions_student_subject`, `idx_activity_student_time`.
- **Verified `EXPLAIN` output:** Confirmed MySQL optimizer picks `key = idx_tasks_student_status` (`type = ref`, scanning only `2` matching rows instead of full table scan).

## 16. Stored Procedures & Functions
- **Stored Functions:** `fn_get_completed_task_count(p_student_id)` and `fn_get_total_study_hours(p_student_id)` (e.g., returns `2` completed tasks and `7.00` study hours for Aarav Sharma).
- **Stored Procedures:**
  - `sp_add_task(...)`: Validates non-empty title (`SIGNAL SQLSTATE '45000'`), uses `EXIT HANDLER FOR SQLEXCEPTION`, inserts into `Tasks`, and returns inserted row (used directly by `POST /api/tasks`).
  - `sp_update_task_status(...)`: Checks ownership before updating status (used directly by `PATCH /api/tasks/:id/toggle`).
  - `sp_get_student_task_summary(...)`: Combines `Student_Task_Summary` view + both stored functions.

## 17. Triggers & Cursors
- **3 Triggers (`03_views_procedures_triggers.sql`):**
  1. `trg_task_insert_log` (`AFTER INSERT ON Tasks`) -> logs `TASK_CREATED` into `Activity_Log`.
  2. `trg_task_status_change_log` (`AFTER UPDATE ON Tasks`) -> logs `STATUS_CHANGED` (`Pending` to `Completed` or vice versa) into `Activity_Log`.
  3. `trg_note_delete_log` (`AFTER DELETE ON Notes`) -> logs `NOTE_DELETED` into `Activity_Log`.
- **Cursor Procedure (`sp_generate_study_report_cursor`):** Declares `cur_students CURSOR FOR SELECT student_id, name FROM Students`, `CONTINUE HANDLER FOR NOT FOUND`, `OPEN cur_students`, `LOOP` + `FETCH cur_students INTO v_sid, v_name`, computes hours & tasks via functions, inserts into temp table with `performance_tag`, and `CLOSE cur_students`.

## 18. Transactions & ACID Properties
Demonstrated in `POST /api/analytics/complete-task-with-session` (`backend/routes/analyticsRoutes.js`) and `database/05_transactions_and_ddl_demo.sql`:
- **Atomicity:** Updating a task to `Completed` and inserting the linked `Study_Session` succeed together (`COMMIT`) or undo together (`ROLLBACK` verified: `count_before_rollback = 1`, `count_after_rollback = 0`).
- **Consistency:** Foreign keys, `CHECK (semester BETWEEN 1 AND 8)`, and `CHECK (duration_hours > 0)` guarantee valid state before and after every transaction.
- **Isolation:** InnoDB row-level locks prevent two concurrent requests from corrupting each other's updates.
- **Durability:** Once `COMMIT` finishes, changes survive Express or MySQL restarts.

## 19. Database Security
- **SQL Injection Prevention:** 100% parameterized queries (`?` placeholders) via `mysql2/promise`.
- **Password Hashing:** `bcryptjs` (salt rounds = 10) — plain passwords are never stored in `Students`.
- **JWT Authentication & Ownership Checks:** `authenticateStudent` middleware verifies Bearer JWT, and every `GET`/`PUT`/`PATCH`/`DELETE` query includes `WHERE student_id = ?` so students cannot access each other's rows (`404` on cross-student access verified).
- **Environment Variables:** Database host, user, password, and `JWT_SECRET` live only in `backend/.env` (never exposed in React frontend code).

## 20. How React Communicates with MySQL Through Express
1. Student submits a form or toggles a checkbox in React (e.g. `TodoListPage.jsx` calls `addTodo()` or `toggleTodo()`).
2. `StudentDataContext.jsx` calls `src/services/apiService.js`, which sends an HTTP Fetch request (`POST /api/tasks` or `PATCH /api/tasks/1/toggle`) with `Authorization: Bearer <token>`.
3. Express verifies the JWT in `authMiddleware.js`, validates input, and executes parameterized SQL or Stored Procedure (`CALL sp_add_task(...)`) through `mysql2`.
4. MySQL checks constraints, updates tables, fires any Triggers (`Activity_Log`), and returns rows to Express.
5. Express returns clean JSON + HTTP status (`200`/`201`/`400`/`401`/`404`), and React updates state immediately (showing loading spinners or Retry alerts if offline).

---

## 30 Important DBMS Viva Questions & Easy Answers

1. **Q: What database did you use and why?**  
   **A:** I used **MySQL 8.0** because our student data (Students, Tasks, Notes, Study Sessions, Subjects, Events) is structured and relational, and MySQL enforces foreign keys, constraints, ACID transactions, views, stored procedures, and triggers.
2. **Q: Explain your ER diagram briefly.**  
   **A:** `Students` and `Subjects` and `Events` are strong entities. One student can have many `Tasks`, `Notes`, `Study_Sessions`, and `Activity_Log` entries (1:N). `Student_Subjects` and `Event_Registrations` handle M:N relationships.
3. **Q: What is a weak entity in your database?**  
   **A:** `Activity_Log` acts as an audit/weak dependent entity because every log entry belongs to a `Student` (`ON DELETE CASCADE`) and has no independent business purpose without its parent student.
4. **Q: What is the difference between a Primary Key and a Foreign Key?**  
   **A:** A Primary Key (`task_id`) uniquely identifies each row in its own table and cannot be `NULL`. A Foreign Key (`Tasks.student_id`) links to a Primary Key in another table (`Students.student_id`) to keep relationships valid.
5. **Q: Why did you use `ON DELETE CASCADE` for `student_id` but `ON DELETE SET NULL` for `subject_id`?**  
   **A:** If a student account is deleted, all their personal tasks and notes should be removed (`CASCADE`). But if a subject is removed from the catalog, we don't want to delete the student's personal task — setting `subject_id = NULL` preserves the task safely.
6. **Q: How is your database normalized to 1NF, 2NF, and 3NF?**  
   **A:** In 1NF, all attributes are atomic (no comma-separated tasks in one cell). In 2NF, non-key columns in `Student_Subjects` depend on the full composite key `(student_id, subject_id)`. In 3NF, subject details (`subject_code`, `credits`) are moved into a separate `Subjects` table so there are no transitive dependencies.
7. **Q: What is BCNF and does your schema satisfy it?**  
   **A:** BCNF is a stronger form of 3NF where for every dependency `X -> Y`, `X` must be a superkey. Yes, in every table of our schema, all non-key columns depend solely on primary or candidate keys.
8. **Q: What constraints did you use in `CREATE TABLE`?**  
   **A:** `PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE` (on `email`, `roll_no`, `subject_code`), `NOT NULL`, `DEFAULT`, `ENUM`, and `CHECK` constraints (`semester BETWEEN 1 AND 8`, `duration_hours > 0`, `attended_classes <= total_classes`).
9. **Q: Difference between `DROP`, `TRUNCATE`, and `DELETE`?**  
   **A:** `DELETE` (DML) removes selected rows with `WHERE` and can be rolled back. `TRUNCATE` (DDL) removes all rows quickly while keeping the table structure. `DROP` (DDL) deletes the entire table and its structure.
10. **Q: Why did you put `DROP`/`TRUNCATE` examples on `temp_ddl_demo`?**  
    **A:** So teachers and students can demonstrate all DDL commands (`CREATE`, `ALTER`, `TRUNCATE`, `DROP`) safely without accidentally deleting real Student Survival Kit data.
11. **Q: Explain `WHERE` vs `HAVING` with an example from your project.**  
    **A:** `WHERE` filters individual rows before grouping (e.g. `WHERE status = 'Pending'`). `HAVING` filters grouped aggregate results (e.g. `GROUP BY subject HAVING SUM(duration_hours) >= 2.00`).
12. **Q: What is the difference between `INNER JOIN`, `LEFT JOIN`, and `RIGHT JOIN`?**  
    **A:** `INNER JOIN` returns only matching rows (tasks with a subject). `LEFT JOIN` returns all rows from the left table (`Students`) even if they have 0 tasks (like Ananya). `RIGHT JOIN` returns all rows from the right table (`Subjects`) even if no task uses them yet.
13. **Q: How do you do `FULL OUTER JOIN` in MySQL?**  
    **A:** MySQL does not have a direct `FULL OUTER JOIN` keyword, so we combine a `LEFT JOIN` and a `RIGHT JOIN` using `UNION`, as shown in `04_syllabus_queries_demo.sql`.
14. **Q: Difference between `UNION` and `UNION ALL`?**  
    **A:** `UNION` merges two query results and removes duplicate rows, while `UNION ALL` keeps all rows including duplicates (and is faster).
15. **Q: How do you demonstrate `INTERSECT` and `MINUS` in MySQL?**  
    **A:** Using `EXISTS ... AND EXISTS ...` for `INTERSECT` (students having both Tasks and Notes) and `NOT EXISTS` for `MINUS` (students with zero tasks).
16. **Q: What is a Subquery / Nested Query?**  
    **A:** A query inside another SQL query — for example, finding students whose completed task count is greater than the average completed count (`> (SELECT AVG(...))`).
17. **Q: What is a View and which views did you create?**  
    **A:** A View is a saved virtual table based on a `SELECT` query. We created `Student_Task_Summary`, `Completed_Tasks_View`, `Pending_Tasks_View`, and `Study_Hours_Summary`.
18. **Q: What is an Index and how does B-Tree indexing help?**  
    **A:** An index is a fast lookup structure (B-Tree by default in InnoDB) on columns like `(student_id, status)` so MySQL jumps directly to matching rows instead of scanning the entire table row by row.
19. **Q: How did you verify your index actually works?**  
    **A:** Using `EXPLAIN SELECT ... FROM Tasks WHERE student_id = 1 AND status = 'Pending'`, which shows `key: idx_tasks_student_status` and `rows: 2`.
20. **Q: Difference between a Stored Procedure and a Stored Function?**  
    **A:** A Function (`fn_get_total_study_hours`) returns one single value and can be called inside `SELECT`. A Procedure (`sp_add_task`) is executed with `CALL` and can perform inserts, updates, and return full result sets.
21. **Q: What is a Trigger? Give an example from your app.**  
    **A:** A Trigger runs automatically when `INSERT`, `UPDATE`, or `DELETE` happens. Whenever a user toggles a task from `Pending` to `Completed`, our `trg_task_status_change_log` trigger automatically inserts a record into `Activity_Log`.
22. **Q: What is a Cursor and how does `sp_generate_study_report_cursor` use it?**  
    **A:** A Cursor processes `SELECT` rows one by one inside a procedure. We `DECLARE` the cursor for `Students`, `OPEN` it, `FETCH` each student inside a `LOOP`, compute their study hours and completed tasks, and `CLOSE` it at `NOT FOUND`.
23. **Q: What are ACID properties?**  
    **A:** **Atomicity** (all queries in a transaction succeed or all roll back), **Consistency** (constraints remain valid), **Isolation** (concurrent queries don't interfere), and **Durability** (committed data is permanent).
24. **Q: Show how a Transaction (`COMMIT` / `ROLLBACK`) works in your project.**  
    **A:** In `POST /api/analytics/complete-task-with-session`, completing a task and inserting a study session run inside `beginTransaction()`. If both succeed, `commit()` saves both; if an error occurs, `rollback()` cancels everything.
25. **Q: How do you prevent SQL Injection in Express?**  
    **A:** We never concatenate user input into SQL strings. Every `mysql2` query uses `?` placeholders (`pool.query('SELECT * FROM Tasks WHERE student_id = ?', [id])`).
26. **Q: How are student passwords stored securely?**  
    **A:** Using `bcryptjs` one-way hashing with salt rounds = 10 (`password_hash`), never in plain text.
27. **Q: How do you make sure Student A cannot view or delete Student B's tasks?**  
    **A:** Every private API route verifies the JWT token via `authenticateStudent` to extract `req.student.studentId` and checks `WHERE task_id = ? AND student_id = ?` in SQL.
28. **Q: What happens in the React app if the MySQL backend is offline?**  
    **A:** `apiService.js` catches network failures cleanly (`offline: true`), shows a clear status/retry banner, and falls back to browser `localStorage` so existing features never crash.
29. **Q: Why does React talk to Express instead of connecting directly to MySQL?**  
    **A:** Browsers cannot safely hold database passwords or open raw TCP sockets to MySQL. Express acts as a secure middle layer checking JWT tokens, validating inputs, and keeping `DB_PASSWORD` private in `backend/.env`.
30. **Q: How did you verify the whole database and full-stack project?**  
    **A:** We executed all 5 SQL scripts on MySQL 8.0.46, verified CRUD + Triggers + Views + Functions + Transactions + Ownership isolation + FK/Check constraints with Node E2E tests, and ran all Jest unit tests and `vite build`.
