-- ============================================================================
-- Student Survival Kit - Views, Stored Functions, Procedures, Triggers & Cursor
-- ============================================================================

USE student_survival_kit;

-- ============================================================================
-- A. VIEWS
-- ============================================================================

CREATE OR REPLACE VIEW Completed_Tasks_View AS
SELECT
  t.task_id,
  t.student_id,
  st.name AS student_name,
  COALESCE(sb.subject_name, 'General') AS subject_name,
  t.title,
  t.category,
  t.priority,
  t.deadline,
  t.updated_at
FROM Tasks t
INNER JOIN Students st ON t.student_id = st.student_id
LEFT JOIN Subjects sb ON t.subject_id = sb.subject_id
WHERE t.status = 'Completed';

CREATE OR REPLACE VIEW Pending_Tasks_View AS
SELECT
  t.task_id,
  t.student_id,
  st.name AS student_name,
  COALESCE(sb.subject_name, 'General') AS subject_name,
  t.title,
  t.category,
  t.priority,
  t.deadline,
  DATEDIFF(t.deadline, CURDATE()) AS days_remaining
FROM Tasks t
INNER JOIN Students st ON t.student_id = st.student_id
LEFT JOIN Subjects sb ON t.subject_id = sb.subject_id
WHERE t.status = 'Pending';

CREATE OR REPLACE VIEW Student_Task_Summary AS
SELECT
  st.student_id,
  st.name AS student_name,
  st.roll_no,
  COUNT(t.task_id) AS total_tasks,
  SUM(CASE WHEN t.status = 'Completed' THEN 1 ELSE 0 END) AS completed_tasks,
  SUM(CASE WHEN t.status = 'Pending' THEN 1 ELSE 0 END) AS pending_tasks
FROM Students st
LEFT JOIN Tasks t ON st.student_id = t.student_id
GROUP BY st.student_id, st.name, st.roll_no;

CREATE OR REPLACE VIEW Study_Hours_Summary AS
SELECT
  st.student_id,
  st.name AS student_name,
  COALESCE(sb.subject_name, ss.subject_label) AS subject_name,
  COUNT(ss.session_id) AS total_sessions,
  COALESCE(SUM(ss.duration_hours), 0.00) AS total_hours,
  COALESCE(SUM(CASE WHEN ss.is_completed = TRUE THEN ss.duration_hours ELSE 0 END), 0.00) AS completed_hours
FROM Students st
INNER JOIN Study_Sessions ss ON st.student_id = ss.student_id
LEFT JOIN Subjects sb ON ss.subject_id = sb.subject_id
GROUP BY st.student_id, st.name, COALESCE(sb.subject_name, ss.subject_label);

-- ============================================================================
-- B. STORED FUNCTIONS
-- ============================================================================

DROP FUNCTION IF EXISTS fn_get_completed_task_count;
DROP FUNCTION IF EXISTS fn_get_total_study_hours;

DELIMITER $$

CREATE FUNCTION fn_get_completed_task_count(p_student_id INT)
RETURNS INT
DETERMINISTIC
READS SQL DATA
BEGIN
  DECLARE v_count INT DEFAULT 0;
  SELECT COUNT(*)
    INTO v_count
    FROM Tasks
   WHERE student_id = p_student_id
     AND status = 'Completed';
  RETURN IFNULL(v_count, 0);
END $$

CREATE FUNCTION fn_get_total_study_hours(p_student_id INT)
RETURNS DECIMAL(6,2)
DETERMINISTIC
READS SQL DATA
BEGIN
  DECLARE v_hours DECIMAL(6,2) DEFAULT 0.00;
  SELECT IFNULL(SUM(duration_hours), 0.00)
    INTO v_hours
    FROM Study_Sessions
   WHERE student_id = p_student_id;
  RETURN v_hours;
END $$

-- ============================================================================
-- C. STORED PROCEDURES (with Error Handling)
-- ============================================================================

DROP PROCEDURE IF EXISTS sp_add_task $$
CREATE PROCEDURE sp_add_task(
  IN p_student_id INT,
  IN p_subject_id INT,
  IN p_title VARCHAR(200),
  IN p_category VARCHAR(30),
  IN p_priority VARCHAR(20),
  IN p_deadline DATE
)
BEGIN
  DECLARE EXIT HANDLER FOR SQLEXCEPTION
  BEGIN
    RESIGNAL;
  END;

  IF p_title IS NULL OR CHAR_LENGTH(TRIM(p_title)) = 0 THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Task title cannot be empty.';
  END IF;

  INSERT INTO Tasks (student_id, subject_id, title, category, priority, deadline, status)
  VALUES (
    p_student_id,
    p_subject_id,
    TRIM(p_title),
    IFNULL(p_category, 'Assignment'),
    IFNULL(p_priority, 'Medium'),
    p_deadline,
    'Pending'
  );

  SELECT
    t.task_id,
    t.student_id,
    t.subject_id,
    t.title,
    t.category,
    t.priority,
    DATE_FORMAT(t.deadline, '%Y-%m-%d') AS deadline,
    t.status,
    (t.status = 'Completed') AS completed
  FROM Tasks t
  WHERE t.task_id = LAST_INSERT_ID();
END $$

DROP PROCEDURE IF EXISTS sp_update_task_status $$
CREATE PROCEDURE sp_update_task_status(
  IN p_task_id INT,
  IN p_student_id INT,
  IN p_new_status VARCHAR(20)
)
BEGIN
  DECLARE v_exists INT DEFAULT 0;

  DECLARE EXIT HANDLER FOR SQLEXCEPTION
  BEGIN
    RESIGNAL;
  END;

  SELECT COUNT(*)
    INTO v_exists
    FROM Tasks
   WHERE task_id = p_task_id
     AND student_id = p_student_id;

  IF v_exists = 0 THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Task not found or access denied for this student.';
  END IF;

  UPDATE Tasks
     SET status = p_new_status
   WHERE task_id = p_task_id
     AND student_id = p_student_id;

  SELECT
    t.task_id,
    t.student_id,
    t.subject_id,
    t.title,
    t.category,
    t.priority,
    DATE_FORMAT(t.deadline, '%Y-%m-%d') AS deadline,
    t.status,
    (t.status = 'Completed') AS completed
  FROM Tasks t
  WHERE t.task_id = p_task_id;
END $$

DROP PROCEDURE IF EXISTS sp_get_student_task_summary $$
CREATE PROCEDURE sp_get_student_task_summary(IN p_student_id INT)
BEGIN
  SELECT
    sts.student_id,
    sts.student_name,
    sts.roll_no,
    sts.total_tasks,
    fn_get_completed_task_count(sts.student_id) AS completed_tasks,
    sts.pending_tasks,
    fn_get_total_study_hours(sts.student_id) AS total_study_hours
  FROM Student_Task_Summary sts
  WHERE sts.student_id = p_student_id;
END $$

-- ============================================================================
-- D. CURSOR STORED PROCEDURE
-- Iterates row-by-row through all Students to generate a formatted study report.
-- ============================================================================

DROP PROCEDURE IF EXISTS sp_generate_study_report_cursor $$
CREATE PROCEDURE sp_generate_study_report_cursor()
BEGIN
  DECLARE v_done INT DEFAULT FALSE;
  DECLARE v_sid INT;
  DECLARE v_name VARCHAR(100);
  DECLARE v_hours DECIMAL(6,2);
  DECLARE v_done_tasks INT;

  DECLARE cur_students CURSOR FOR
    SELECT student_id, name FROM Students ORDER BY student_id;

  DECLARE CONTINUE HANDLER FOR NOT FOUND SET v_done = TRUE;

  DROP TEMPORARY TABLE IF EXISTS tmp_study_report;
  CREATE TEMPORARY TABLE tmp_study_report (
    student_id INT PRIMARY KEY,
    student_name VARCHAR(100),
    completed_tasks INT,
    total_study_hours DECIMAL(6,2),
    performance_tag VARCHAR(40)
  );

  OPEN cur_students;

  read_loop: LOOP
    FETCH cur_students INTO v_sid, v_name;
    IF v_done THEN
      LEAVE read_loop;
    END IF;

    SET v_hours = fn_get_total_study_hours(v_sid);
    SET v_done_tasks = fn_get_completed_task_count(v_sid);

    INSERT INTO tmp_study_report (student_id, student_name, completed_tasks, total_study_hours, performance_tag)
    VALUES (
      v_sid,
      v_name,
      v_done_tasks,
      v_hours,
      CASE
        WHEN v_hours >= 3.00 AND v_done_tasks >= 1 THEN 'Consistent Learner'
        WHEN v_hours > 0 OR v_done_tasks > 0 THEN 'Active'
        ELSE 'Needs Engagement'
      END
    );
  END LOOP;

  CLOSE cur_students;

  SELECT * FROM tmp_study_report ORDER BY total_study_hours DESC, student_id ASC;
  DROP TEMPORARY TABLE IF EXISTS tmp_study_report;
END $$

-- ============================================================================
-- E. TRIGGERS (Automatic Audit Logging into Activity_Log)
-- ============================================================================

DROP TRIGGER IF EXISTS trg_task_insert_log $$
CREATE TRIGGER trg_task_insert_log
AFTER INSERT ON Tasks
FOR EACH ROW
BEGIN
  INSERT INTO Activity_Log (student_id, entity_type, entity_id, action_type, details)
  VALUES (
    NEW.student_id,
    'Task',
    NEW.task_id,
    'TASK_CREATED',
    CONCAT('Created task "', LEFT(NEW.title, 120), '" (', NEW.priority, ' Priority)')
  );
END $$

DROP TRIGGER IF EXISTS trg_task_status_change_log $$
CREATE TRIGGER trg_task_status_change_log
AFTER UPDATE ON Tasks
FOR EACH ROW
BEGIN
  IF OLD.status <> NEW.status THEN
    INSERT INTO Activity_Log (student_id, entity_type, entity_id, action_type, details)
    VALUES (
      NEW.student_id,
      'Task',
      NEW.task_id,
      'STATUS_CHANGED',
      CONCAT('Task "', LEFT(NEW.title, 100), '" changed from ', OLD.status, ' to ', NEW.status)
    );
  END IF;
END $$

DROP TRIGGER IF EXISTS trg_note_delete_log $$
CREATE TRIGGER trg_note_delete_log
AFTER DELETE ON Notes
FOR EACH ROW
BEGIN
  INSERT INTO Activity_Log (student_id, entity_type, entity_id, action_type, details)
  VALUES (
    OLD.student_id,
    'Note',
    OLD.note_id,
    'NOTE_DELETED',
    CONCAT('Deleted note "', LEFT(OLD.title, 120), '"')
  );
END $$

DELIMITER ;
