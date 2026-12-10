-- ============================================================================
-- Student Survival Kit - MySQL 8.0 Database Schema (Normalized up to 3NF/BCNF)
-- Syllabus Concepts: DDL, Constraints (PK, FK, UNIQUE, CHECK, DEFAULT, NOT NULL),
--                    ER Model (Strong/Weak/M:N Entities), B-Tree Indexing
-- ============================================================================

CREATE DATABASE IF NOT EXISTS student_survival_kit
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE student_survival_kit;

-- Drop in reverse foreign-key order so script can be re-run safely during setup
DROP TABLE IF EXISTS Activity_Log;
DROP TABLE IF EXISTS Event_Registrations;
DROP TABLE IF EXISTS Events;
DROP TABLE IF EXISTS Study_Sessions;
DROP TABLE IF EXISTS Notes;
DROP TABLE IF EXISTS Tasks;
DROP TABLE IF EXISTS Student_Subjects;
DROP TABLE IF EXISTS Subjects;
DROP TABLE IF EXISTS Students;

-- ----------------------------------------------------------------------------
-- 1. Students (Strong Entity)
-- Holds core student account credentials & academic profile.
-- ----------------------------------------------------------------------------
CREATE TABLE Students (
  student_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  branch VARCHAR(100) NOT NULL DEFAULT 'B.Tech CSE (AI/ML)',
  semester TINYINT NOT NULL DEFAULT 3,
  roll_no VARCHAR(40) UNIQUE,
  goal TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT chk_student_semester CHECK (semester BETWEEN 1 AND 8)
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 2. Subjects (Strong Entity)
-- Independent catalog of university subjects (prevents repeating subject info in 3NF).
-- ----------------------------------------------------------------------------
CREATE TABLE Subjects (
  subject_id INT AUTO_INCREMENT PRIMARY KEY,
  subject_code VARCHAR(20) NOT NULL UNIQUE,
  subject_name VARCHAR(120) NOT NULL UNIQUE,
  credits TINYINT NOT NULL DEFAULT 4,
  semester TINYINT NOT NULL DEFAULT 3,
  CONSTRAINT chk_subject_credits CHECK (credits BETWEEN 1 AND 6),
  CONSTRAINT chk_subject_semester CHECK (semester BETWEEN 1 AND 8)
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 3. Student_Subjects (Associative Table for M:N Relationship + Attendance)
-- Connects Students <-> Subjects and stores per-subject class attendance.
-- ----------------------------------------------------------------------------
CREATE TABLE Student_Subjects (
  student_id INT NOT NULL,
  subject_id INT NOT NULL,
  total_classes INT NOT NULL DEFAULT 0,
  attended_classes INT NOT NULL DEFAULT 0,
  PRIMARY KEY (student_id, subject_id),
  CONSTRAINT fk_ss_student
    FOREIGN KEY (student_id) REFERENCES Students(student_id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_ss_subject
    FOREIGN KEY (subject_id) REFERENCES Subjects(subject_id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT chk_ss_nonnegative CHECK (total_classes >= 0 AND attended_classes >= 0),
  CONSTRAINT chk_ss_attended_lte_total CHECK (attended_classes <= total_classes)
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 4. Tasks (1:N with Students, Optional N:1 with Subjects)
-- Stores To-Do tasks, assignments, tests, and deadlines.
-- ----------------------------------------------------------------------------
CREATE TABLE Tasks (
  task_id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  subject_id INT NULL,
  title VARCHAR(200) NOT NULL,
  category ENUM('Assignment', 'Test', 'Deadline', 'Personal') NOT NULL DEFAULT 'Assignment',
  priority ENUM('High', 'Medium', 'Low') NOT NULL DEFAULT 'Medium',
  deadline DATE NOT NULL,
  status ENUM('Pending', 'Completed') NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_tasks_student
    FOREIGN KEY (student_id) REFERENCES Students(student_id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_tasks_subject
    FOREIGN KEY (subject_id) REFERENCES Subjects(subject_id)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 5. Notes (1:N with Students, Optional N:1 with Subjects)
-- Stores personal lecture notes & pinned quick revision cards.
-- ----------------------------------------------------------------------------
CREATE TABLE Notes (
  note_id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  subject_id INT NULL,
  subject_label VARCHAR(100) NOT NULL DEFAULT 'General',
  title VARCHAR(200) NOT NULL,
  content TEXT NOT NULL,
  is_pinned BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at DATE NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_notes_student
    FOREIGN KEY (student_id) REFERENCES Students(student_id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_notes_subject
    FOREIGN KEY (subject_id) REFERENCES Subjects(subject_id)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 6. Study_Sessions (1:N with Students, Optional N:1 with Subjects)
-- Powers the Weekly Study Planner tab inside Study Hub.
-- ----------------------------------------------------------------------------
CREATE TABLE Study_Sessions (
  session_id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  subject_id INT NULL,
  subject_label VARCHAR(100) NOT NULL,
  day_of_week ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday') NOT NULL,
  topic VARCHAR(200) NOT NULL,
  duration_hours DECIMAL(4,2) NOT NULL DEFAULT 1.00,
  duration_label VARCHAR(40) NOT NULL DEFAULT '1 hr',
  is_completed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_sessions_student
    FOREIGN KEY (student_id) REFERENCES Students(student_id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_sessions_subject
    FOREIGN KEY (subject_id) REFERENCES Subjects(subject_id)
    ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT chk_session_hours CHECK (duration_hours > 0 AND duration_hours <= 16.00)
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 7. Events & Event_Registrations (M:N Campus Events Relationship)
-- ----------------------------------------------------------------------------
CREATE TABLE Events (
  event_id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  category VARCHAR(60) NOT NULL,
  event_date DATE NOT NULL,
  venue VARCHAR(150) NOT NULL,
  organizer VARCHAR(120) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE Event_Registrations (
  student_id INT NOT NULL,
  event_id INT NOT NULL,
  registered_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (student_id, event_id),
  CONSTRAINT fk_er_student
    FOREIGN KEY (student_id) REFERENCES Students(student_id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_er_event
    FOREIGN KEY (event_id) REFERENCES Events(event_id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ----------------------------------------------------------------------------
-- 8. Activity_Log (Audit / Weak Entity dependent on Students)
-- Automatically populated by Triggers whenever tasks change or notes are deleted.
-- ----------------------------------------------------------------------------
CREATE TABLE Activity_Log (
  log_id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  entity_type ENUM('Task', 'Note', 'Study_Session', 'Student') NOT NULL,
  entity_id INT NOT NULL,
  action_type VARCHAR(60) NOT NULL,
  details VARCHAR(255) NOT NULL,
  logged_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_log_student
    FOREIGN KEY (student_id) REFERENCES Students(student_id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ============================================================================
-- B-Tree Indexes on Frequently Filtered / Joined Columns
-- ============================================================================
CREATE INDEX idx_tasks_student_status ON Tasks (student_id, status);
CREATE INDEX idx_tasks_deadline ON Tasks (deadline);
CREATE INDEX idx_notes_student_pinned ON Notes (student_id, is_pinned);
CREATE INDEX idx_sessions_student_subject ON Study_Sessions (student_id, subject_id);
CREATE INDEX idx_activity_student_time ON Activity_Log (student_id, logged_at);
