USE student_survival_kit;

UPDATE Students
SET password_hash = '$2a$10$xG1nRXlRABsACp6J3IZTZeW7LR1jr7gHo7Da2LXFGKE.tWNPsXrnS'
WHERE email IN (
    'riya@college.edu',
    'kabir@college.edu',
    'ananya@college.edu'
);