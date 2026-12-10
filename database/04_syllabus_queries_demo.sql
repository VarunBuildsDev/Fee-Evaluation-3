-- ============================================================================
-- Student Survival Kit - DBMS Syllabus SQL Queries Demonstration
-- Covers: SELECT, WHERE, ORDER BY, DISTINCT, LIMIT, Aggregates, GROUP BY,
--         HAVING, JOINS (INNER/LEFT/RIGHT/FULL OUTER via UNION), Subqueries,
--         Set Operations (UNION, UNION ALL, INTERSECT/MINUS equivalents),
--         Views, Functions, Procedures, Cursor, and Index Inspection.
-- ============================================================================

USE student_survival_kit;

-- ----------------------------------------------------------------------------
-- 1. Basic SQL Queries (SELECT, WHERE, ORDER BY, DISTINCT, LIMIT)
-- ----------------------------------------------------------------------------

-- 1a. Distinct task categories created across the platform
SELECT DISTINCT category FROM Tasks;

-- 1b. Top 3 urgent pending tasks ordered by earliest deadline
SELECT task_id, title, category, priority, deadline, status
FROM Tasks
WHERE status = 'Pending'
ORDER BY deadline ASC
LIMIT 3;

-- ----------------------------------------------------------------------------
-- 2. Aggregate Functions (COUNT, SUM, AVG, MIN, MAX, GROUP BY, HAVING)
-- ----------------------------------------------------------------------------

-- 2a. Total, completed, and pending tasks per student
SELECT
  st.student_id,
  st.name,
  COUNT(t.task_id) AS total_tasks,
  SUM(CASE WHEN t.status = 'Completed' THEN 1 ELSE 0 END) AS completed_count,
  SUM(CASE WHEN t.status = 'Pending' THEN 1 ELSE 0 END) AS pending_count
FROM Students st
LEFT JOIN Tasks t ON st.student_id = t.student_id
GROUP BY st.student_id, st.name
ORDER BY total_tasks DESC;

-- 2b. Study sessions & hours aggregated by subject (with AVG, MIN, MAX)
SELECT
  COALESCE(sb.subject_name, ss.subject_label) AS subject_name,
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

-- ----------------------------------------------------------------------------
-- 3. SQL Joins (INNER, LEFT, RIGHT, FULL OUTER JOIN equivalent via UNION)
-- ----------------------------------------------------------------------------

-- 3a. INNER JOIN: Tasks matched with Student and Subject names
SELECT t.task_id, st.name AS student_name, sb.subject_code, t.title, t.status
FROM Tasks t
INNER JOIN Students st ON t.student_id = st.student_id
INNER JOIN Subjects sb ON t.subject_id = sb.subject_id;

-- 3b. LEFT JOIN: Show ALL students including students with 0 tasks
SELECT st.student_id, st.name, t.task_id, t.title, t.status
FROM Students st
LEFT JOIN Tasks t ON st.student_id = t.student_id
ORDER BY st.student_id;

-- 3c. RIGHT JOIN: Show ALL subjects including subjects that have 0 tasks yet
SELECT sb.subject_code, sb.subject_name, t.task_id, t.title
FROM Tasks t
RIGHT JOIN Subjects sb ON t.subject_id = sb.subject_id
ORDER BY sb.subject_id;

-- 3d. FULL OUTER JOIN Equivalent in MySQL (LEFT JOIN UNION RIGHT JOIN)
SELECT st.name AS student_name, sb.subject_name, ss.topic
FROM Students st
LEFT JOIN Study_Sessions ss ON st.student_id = ss.student_id
LEFT JOIN Subjects sb ON ss.subject_id = sb.subject_id
UNION
SELECT st.name AS student_name, sb.subject_name, ss.topic
FROM Study_Sessions ss
RIGHT JOIN Subjects sb ON ss.subject_id = sb.subject_id
LEFT JOIN Students st ON ss.student_id = st.student_id;

-- ----------------------------------------------------------------------------
-- 4. Nested Queries & Subqueries
-- ----------------------------------------------------------------------------

-- 4a. Students having MORE completed tasks than the average completed tasks
SELECT st.student_id, st.name,
  (SELECT COUNT(*) FROM Tasks t WHERE t.student_id = st.student_id AND t.status = 'Completed') AS completed_tasks
FROM Students st
WHERE (
  SELECT COUNT(*) FROM Tasks t WHERE t.student_id = st.student_id AND t.status = 'Completed'
) > (
  SELECT AVG(cnt) FROM (
    SELECT COUNT(CASE WHEN status = 'Completed' THEN 1 END) AS cnt
    FROM Students s2 LEFT JOIN Tasks t2 ON s2.student_id = t2.student_id
    GROUP BY s2.student_id
  ) AS avg_tbl
);

-- 4b. Subjects whose total study hours are above the average across subjects
SELECT subject_label, SUM(duration_hours) AS total_hours
FROM Study_Sessions
GROUP BY subject_label
HAVING SUM(duration_hours) > (
  SELECT AVG(sub_hours) FROM (
    SELECT SUM(duration_hours) AS sub_hours
    FROM Study_Sessions
    GROUP BY subject_label
  ) AS sub_totals
);

-- 4c. Students who have NOT created any tasks (NOT IN / NOT EXISTS)
SELECT student_id, name, email, roll_no
FROM Students st
WHERE NOT EXISTS (
  SELECT 1 FROM Tasks t WHERE t.student_id = st.student_id
);

-- 4d. Tasks belonging to a selected subject using a scalar subquery
SELECT task_id, title, priority, deadline, status
FROM Tasks
WHERE subject_id = (
  SELECT subject_id FROM Subjects WHERE subject_code = 'CS-202' LIMIT 1
);

-- ----------------------------------------------------------------------------
-- 5. Set Operations (UNION, UNION ALL, INTERSECT equiv, MINUS equiv)
-- ----------------------------------------------------------------------------

-- 5a. UNION (unique list of academic activity items for student 1)
SELECT title AS item_title, 'Task' AS item_source FROM Tasks WHERE student_id = 1
UNION
SELECT title AS item_title, 'Note' AS item_source FROM Notes WHERE student_id = 1;

-- 5b. UNION ALL (keeps all occurrences across Task titles & Study Session topics)
SELECT subject_label AS label, 'Note' AS source_table FROM Notes
UNION ALL
SELECT subject_label AS label, 'Study_Session' AS source_table FROM Study_Sessions;

-- 5c. INTERSECT Equivalent: Students who have BOTH Tasks AND Notes
SELECT st.student_id, st.name
FROM Students st
WHERE EXISTS (SELECT 1 FROM Tasks t WHERE t.student_id = st.student_id)
  AND EXISTS (SELECT 1 FROM Notes n WHERE n.student_id = st.student_id);

-- 5d. MINUS Equivalent: Students who exist in Students MINUS those with Tasks
SELECT st.student_id, st.name
FROM Students st
WHERE NOT EXISTS (SELECT 1 FROM Tasks t WHERE t.student_id = st.student_id);

-- ----------------------------------------------------------------------------
-- 6. Views, Stored Functions, Procedures, Cursor & Index Inspection
-- ----------------------------------------------------------------------------
SELECT * FROM Student_Task_Summary;
SELECT * FROM Completed_Tasks_View;
SELECT * FROM Pending_Tasks_View;
SELECT * FROM Study_Hours_Summary;

SELECT
  student_id,
  name,
  fn_get_completed_task_count(student_id) AS fn_completed_tasks,
  fn_get_total_study_hours(student_id) AS fn_total_hours
FROM Students;

CALL sp_get_student_task_summary(1);
CALL sp_generate_study_report_cursor();

SHOW INDEX FROM Tasks;
EXPLAIN SELECT task_id, title, deadline FROM Tasks WHERE student_id = 1 AND status = 'Pending';
