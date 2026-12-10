-- ============================================================================
-- Student Survival Kit - Transactions (ACID) & Safe DDL Demonstration Script
-- NOTE: All DDL DROP/TRUNCATE commands run on a temporary demo table so real
--       Student Survival Kit tables and user data are NEVER lost.
-- ============================================================================

USE student_survival_kit;

-- ============================================================================
-- 1. TRANSACTIONS & ACID PROPERTIES (COMMIT & ROLLBACK)
-- ============================================================================

-- A) Successful Atomic Transaction (COMMIT):
-- Complete an assignment task AND log a corresponding 1.5 hr study session together.
START TRANSACTION;

UPDATE Tasks
   SET status = 'Completed'
 WHERE task_id = 1
   AND student_id = 1;

INSERT INTO Study_Sessions (student_id, subject_id, subject_label, day_of_week, topic, duration_hours, duration_label, is_completed)
VALUES (1, 1, 'Front End Engineering-II', 'Thursday', 'Completed React Hooks Lab Submission', 1.50, '1.5 hrs', TRUE);

COMMIT;

-- Verify trigger logged the status change + study session saved:
SELECT log_id, entity_type, action_type, details FROM Activity_Log WHERE student_id = 1 ORDER BY log_id DESC LIMIT 3;

-- B) Rolled-back Transaction (ROLLBACK):
-- Demonstrates Atomicity & Consistency: test adding an unintended task and roll it back.
START TRANSACTION;

INSERT INTO Tasks (student_id, subject_id, title, category, priority, deadline, status)
VALUES (1, 1, 'Temporary Accidental Task For Rollback Test', 'Personal', 'Low', CURDATE(), 'Pending');

SELECT COUNT(*) AS count_before_rollback FROM Tasks WHERE title = 'Temporary Accidental Task For Rollback Test';

ROLLBACK;

SELECT COUNT(*) AS count_after_rollback FROM Tasks WHERE title = 'Temporary Accidental Task For Rollback Test';

-- Reset task 1 back to Pending so seeded demo state stays fresh:
UPDATE Tasks SET status = 'Pending' WHERE task_id = 1 AND student_id = 1;

-- ============================================================================
-- 2. SAFE DDL COMMANDS DEMO (CREATE, ALTER, TRUNCATE, DROP)
-- ============================================================================

DROP TABLE IF EXISTS temp_ddl_demo;

-- CREATE
CREATE TABLE temp_ddl_demo (
  demo_id INT AUTO_INCREMENT PRIMARY KEY,
  topic_name VARCHAR(80) NOT NULL
);

-- ALTER (ADD column, MODIFY column, DROP column)
ALTER TABLE temp_ddl_demo ADD COLUMN difficulty VARCHAR(20) DEFAULT 'Medium';
ALTER TABLE temp_ddl_demo MODIFY COLUMN topic_name VARCHAR(120) NOT NULL;
DESCRIBE temp_ddl_demo;

INSERT INTO temp_ddl_demo (topic_name, difficulty) VALUES ('Normalization 3NF', 'Easy'), ('SQL Joins', 'Medium');
SELECT * FROM temp_ddl_demo;

-- TRUNCATE (removes all rows fast while keeping table structure)
TRUNCATE TABLE temp_ddl_demo;
SELECT COUNT(*) AS rows_after_truncate FROM temp_ddl_demo;

ALTER TABLE temp_ddl_demo DROP COLUMN difficulty;

-- DROP (removes demo table completely)
DROP TABLE IF EXISTS temp_ddl_demo;
