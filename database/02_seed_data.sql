-- ============================================================================
-- Student Survival Kit - Initial Sample Data (Seed Script)
-- Password for all sample demo accounts is: student123 (hashed with bcryptjs)
-- ============================================================================

USE student_survival_kit;

-- 1. Students (4 accounts; Student 4 intentionally has 0 tasks for LEFT JOIN / NOT EXISTS demos)
INSERT INTO Students (student_id, name, email, password_hash, branch, semester, roll_no, goal) VALUES
(1, 'Aarav Sharma', 'demo@college.edu', '$2a$10$lMMPjo.toErveoqPlJ3kuOwzt98yGIOCTC7.0KYbPb8Bv4bE86Eoy', 'B.Tech CSE (AI/ML)', 3, '24CSE-AIML-042', 'Maintain 8.5+ CGPA & build full-stack React + MySQL projects'),
(2, 'Riya Verma', 'riya@college.edu', '$2a$10$lMMPjo.toErveoqPlJ3kuOwzt98yGIOCTC7.0KYbPb8Bv4bE86Eoy', 'B.Tech CSE (AI/ML)', 3, '24CSE-AIML-019', 'Master SQL Joins, Normalization, and DSA graphs'),
(3, 'Kabir Mehta', 'kabir@college.edu', '$2a$10$lMMPjo.toErveoqPlJ3kuOwzt98yGIOCTC7.0KYbPb8Bv4bE86Eoy', 'B.Tech CSE (AI/ML)', 3, '24CSE-AIML-027', 'Prepare for mid-sem exams and hackathon'),
(4, 'Ananya Singh', 'ananya@college.edu', '$2a$10$lMMPjo.toErveoqPlJ3kuOwzt98yGIOCTC7.0KYbPb8Bv4bE86Eoy', 'B.Tech CSE (Core)', 3, '24CSE-CORE-055', 'Explore DBMS and UI design');

-- 2. Subjects (Strong entity normalized out of Tasks/Notes/Sessions)
INSERT INTO Subjects (subject_id, subject_code, subject_name, credits, semester) VALUES
(1, 'CS-201', 'Front End Engineering-II', 4, 3),
(2, 'CS-202', 'Data Structures & Algorithms', 4, 3),
(3, 'CS-203', 'Database Management Systems', 4, 3),
(4, 'CS-204', 'AI & Machine Learning Basics', 3, 3),
(5, 'MA-201', 'Engineering Mathematics III', 4, 3),
(6, 'CS-205', 'Java Programming', 4, 3);

-- 3. Student_Subjects (M:N enrollment & attendance counts)
INSERT INTO Student_Subjects (student_id, subject_id, total_classes, attended_classes) VALUES
(1, 1, 24, 20),
(1, 2, 26, 21),
(1, 3, 22, 19),
(1, 4, 18, 15),
(2, 1, 24, 22),
(2, 3, 22, 18),
(3, 2, 26, 17);

-- 4. Tasks (1:N with Students; N:1 optional with Subjects)
INSERT INTO Tasks (student_id, subject_id, title, category, priority, deadline, status) VALUES
(1, 1, 'Submit Web Development Lab File (React Hooks)', 'Assignment', 'High', CURDATE(), 'Pending'),
(1, 2, 'Prepare DSA Unit 3 Trees & Graphs Quiz', 'Test', 'High', DATE_ADD(CURDATE(), INTERVAL 3 DAY), 'Pending'),
(1, 3, 'Design ER Diagram & 3NF Schema for DBMS Viva', 'Assignment', 'High', DATE_ADD(CURDATE(), INTERVAL 2 DAY), 'Completed'),
(1, NULL, 'Register team for CodeStorm Hackathon', 'Deadline', 'Medium', DATE_ADD(CURDATE(), INTERVAL 7 DAY), 'Completed'),
(2, 3, 'Practice SQL Joins, Views & Triggers Worksheet', 'Assignment', 'High', DATE_ADD(CURDATE(), INTERVAL 1 DAY), 'Completed'),
(2, 2, 'Solve 10 Binary Tree Problems', 'Personal', 'Medium', DATE_ADD(CURDATE(), INTERVAL 4 DAY), 'Completed'),
(2, 1, 'Deploy React Portfolio on Vercel', 'Deadline', 'Low', DATE_ADD(CURDATE(), INTERVAL 6 DAY), 'Pending'),
(3, 4, 'Revise Linear Regression Cost Function', 'Test', 'Medium', DATE_ADD(CURDATE(), INTERVAL 2 DAY), 'Pending');

-- 5. Notes
INSERT INTO Notes (student_id, subject_id, subject_label, title, content, is_pinned, updated_at) VALUES
(1, 1, 'Front End Engineering-II', 'React Hooks Quick Revision', 'useState manages local UI state, useEffect runs side effects with cleanup, useMemo caches derived calculations, and useCallback stabilizes callbacks.', TRUE, CURDATE()),
(1, 3, 'Database Management Systems', '1NF, 2NF, 3NF & BCNF Summary', '1NF removes repeating groups (atomic values). 2NF removes partial dependencies. 3NF removes transitive dependencies. BCNF requires every determinant to be a candidate key.', TRUE, CURDATE()),
(1, 2, 'Data Structures & Algorithms', 'DFS vs BFS Complexity', 'Both BFS (Queue) and DFS (Stack/Recursion) run in O(V + E) time for adjacency lists.', FALSE, CURDATE()),
(2, 3, 'Database Management Systems', 'ACID Properties Cheat Sheet', 'Atomicity (all or nothing), Consistency (rules intact), Isolation (concurrent safety), Durability (committed changes survive crashes).', TRUE, CURDATE());

-- 6. Study_Sessions (Powers Weekly Study Planner)
INSERT INTO Study_Sessions (student_id, subject_id, subject_label, day_of_week, topic, duration_hours, duration_label, is_completed) VALUES
(1, 1, 'Front End Engineering-II', 'Monday', 'React Hooks & Express Fetch API', 1.50, '1.5 hrs', FALSE),
(1, 2, 'Data Structures & Algorithms', 'Tuesday', 'Binary Trees & BFS Traversal', 2.00, '2 hrs', TRUE),
(1, 3, 'Database Management Systems', 'Wednesday', 'SQL Joins, Views, Triggers & Cursors', 2.50, '2.5 hrs', TRUE),
(1, 4, 'AI & Machine Learning Basics', 'Thursday', 'Linear Regression Lab', 1.00, '1 hr', TRUE),
(2, 3, 'Database Management Systems', 'Monday', 'Normalization 1NF to BCNF', 2.00, '2 hrs', TRUE),
(2, 2, 'Data Structures & Algorithms', 'Friday', 'Dijkstra Shortest Path', 1.50, '1.5 hrs', FALSE),
(3, 4, 'AI & Machine Learning Basics', 'Saturday', 'Gradient Descent Practice', 1.50, '1.5 hrs', TRUE);

-- 7. Events & Event_Registrations (M:N Campus Events)
INSERT INTO Events (event_id, title, category, event_date, venue, organizer) VALUES
(1, 'CodeStorm 24-Hour AI & Web Hackathon', 'Hackathon', DATE_ADD(CURDATE(), INTERVAL 10 DAY), 'Innovation Auditorium, Block B', 'ACM & AI/ML Club'),
(2, 'Hands-on React & MySQL Full-Stack Bootcamp', 'Workshop', DATE_ADD(CURDATE(), INTERVAL 14 DAY), 'CSE Seminar Hall 204', 'Web Dev Society'),
(3, 'SQL Query Optimization & DBMS Quiz Bowl', 'Competition', DATE_ADD(CURDATE(), INTERVAL 18 DAY), 'MB LH-504', 'Database Coding Cell');

INSERT INTO Event_Registrations (student_id, event_id) VALUES
(1, 1),
(1, 2),
(2, 2),
(2, 3);

-- 8. Initial Activity_Log sample entry
INSERT INTO Activity_Log (student_id, entity_type, entity_id, action_type, details) VALUES
(1, 'Student', 1, 'ACCOUNT_SEEDED', 'Demo student account initialized in MySQL database');
