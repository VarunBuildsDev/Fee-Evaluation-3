# Student Survival Kit — REST API Documentation

**Base URL:** `http://localhost:5000/api`  
**Authentication:** Bearer JWT (`Authorization: Bearer <token>`) returned by `/auth/login` or `/auth/register`.  
All private endpoints automatically restrict data to the logged-in student (`WHERE student_id = ?`).

---

## 1. Health Check

| Method | Endpoint | Auth | Description | Status Codes |
|---|---|---|---|---|
| `GET` | `/api/health` | Public | Pings the MySQL 8.0 connection pool and confirms backend status. | `200`, `503` |

---

## 2. Student Authentication & Profile (`/api/auth`)

| Method | Endpoint | Auth | Request Body | Response | Status Codes |
|---|---|---|---|---|---|
| `POST` | `/api/auth/register` | Public | `{ name, email, password, branch, semester, rollNo, goal }` | `{ user, token }` | `201`, `400`, `409` |
| `POST` | `/api/auth/login` | Public | `{ email, password }` | `{ user, token }` | `200`, `400`, `401` |
| `GET` | `/api/auth/profile` | Bearer JWT | — | `{ user }` | `200`, `401`, `404` |
| `PUT` | `/api/auth/profile` | Bearer JWT | `{ name, branch, semester, rollNo, goal }` | `{ user }` | `200`, `400`, `401`, `409` |

---

## 3. Tasks & Deadlines (`/api/tasks`)

| Method | Endpoint | Auth | SQL / Stored Program Used | Description | Status Codes |
|---|---|---|---|---|---|
| `GET` | `/api/tasks` | Bearer JWT | `LEFT JOIN Subjects` + `idx_tasks_student_status` | List logged-in student's tasks (`?status=`, `?category=`, `?search=`). | `200`, `401` |
| `POST` | `/api/tasks` | Bearer JWT | `CALL sp_add_task(...)` + `trg_task_insert_log` | Validate and insert a new task via Stored Procedure. | `201`, `400`, `401` |
| `PUT` | `/api/tasks/:id` | Bearer JWT | `UPDATE Tasks ... WHERE task_id = ? AND student_id = ?` | Update task title, category, priority, deadline, or status. | `200`, `400`, `404` |
| `PATCH` | `/api/tasks/:id/toggle` | Bearer JWT | `CALL sp_update_task_status(...)` + `trg_task_status_change_log` | Toggle task between `Pending` and `Completed` and auto-log via Trigger. | `200`, `404` |
| `DELETE` | `/api/tasks/:id` | Bearer JWT | `DELETE FROM Tasks WHERE task_id = ? AND student_id = ?` | Delete a task owned by the logged-in student. | `200`, `404` |

---

## 4. Personal Notes (`/api/notes`)

| Method | Endpoint | Auth | SQL / Trigger Used | Description | Status Codes |
|---|---|---|---|---|---|
| `GET` | `/api/notes` | Bearer JWT | `idx_notes_student_pinned` | Fetch student's notes sorted with pinned notes first. | `200`, `401` |
| `POST` | `/api/notes` | Bearer JWT | Parameterized `INSERT INTO Notes` | Create a new study note. | `201`, `400` |
| `PUT` | `/api/notes/:id` | Bearer JWT | `UPDATE Notes ... WHERE note_id = ? AND student_id = ?` | Edit note title, subject, content, or pin state. | `200`, `400`, `404` |
| `PATCH` | `/api/notes/:id/pin` | Bearer JWT | `UPDATE Notes SET is_pinned = ?` | Toggle pinned status on a note. | `200`, `404` |
| `DELETE` | `/api/notes/:id` | Bearer JWT | `DELETE FROM Notes` + `trg_note_delete_log` | Delete note and record audit log via Trigger. | `200`, `404` |

---

## 5. Study Planner Sessions (`/api/study-sessions`)

| Method | Endpoint | Auth | Description | Status Codes |
|---|---|---|---|---|
| `GET` | `/api/study-sessions` | Bearer JWT | View student's weekly study sessions ordered Monday–Sunday. | `200`, `401` |
| `POST` | `/api/study-sessions` | Bearer JWT | Add a new study session (`day`, `subject`, `topic`, `duration`). | `201`, `400` |
| `PUT` | `/api/study-sessions/:id` | Bearer JWT | Update an existing study session owned by the student. | `200`, `400`, `404` |
| `PATCH` | `/api/study-sessions/:id/toggle` | Bearer JWT | Mark a study session completed or incomplete. | `200`, `404` |
| `DELETE` | `/api/study-sessions/:id` | Bearer JWT | Remove a study session. | `200`, `404` |

---

## 6. Analytics, Views, Triggers & Transactions (`/api/analytics`)

| Method | Endpoint | Auth | DBMS Feature Demonstrated | Description |
|---|---|---|---|---|
| `GET` | `/api/analytics/subjects` | Public | `Subjects` catalog table | Returns B.Tech CSE (AI/ML) subject codes, credits, and semesters. |
| `GET` | `/api/analytics/summary` | Bearer JWT | Views + Stored Functions | Queries `Student_Task_Summary`, `Study_Hours_Summary`, `fn_get_completed_task_count()`, and `fn_get_total_study_hours()`. |
| `GET` | `/api/analytics/activity-log` | Bearer JWT | Database Triggers | Returns rows inserted automatically into `Activity_Log` by triggers. |
| `POST` | `/api/analytics/complete-task-with-session` | Bearer JWT | `START TRANSACTION` / `COMMIT` / `ROLLBACK` | Atomically marks a task completed and inserts a linked study session. |
