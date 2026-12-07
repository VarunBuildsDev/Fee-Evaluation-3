import { createContext, useContext, useMemo, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { calculateAttendance, calculateBudget, calculateCgpa } from '../utils/calculations';

const StudentDataContext = createContext(null);

const todayStr = new Date().toISOString().slice(0, 10);

function getOffsetDate(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

const INITIAL_TODOS = [
  {
    id: 'td-1',
    title: 'Submit Web Development Lab File (React Hooks)',
    category: 'Assignment',
    priority: 'High',
    deadline: todayStr,
    completed: false,
  },
  {
    id: 'td-2',
    title: 'Prepare DSA Unit 3 Trees & Graphs Quiz',
    category: 'Test',
    priority: 'High',
    deadline: getOffsetDate(3),
    completed: false,
  },
  {
    id: 'td-3',
    title: 'Register team for CodeStorm Hackathon',
    category: 'Deadline',
    priority: 'Medium',
    deadline: getOffsetDate(7),
    completed: true,
  },
];

const INITIAL_ASSIGNMENTS = [
  {
    id: 'asg-1',
    subject: 'Front End Engineering-II',
    title: 'React Router & Context API Mini Project',
    type: 'Assignment',
    deadline: getOffsetDate(2),
    completed: false,
    notes: 'Include protected routes, lazy loading, and Jest unit tests.',
  },
  {
    id: 'asg-2',
    subject: 'Data Structures & Algorithms',
    title: 'Binary Trees & Graph Traversal Lab Sheet',
    type: 'Lab',
    deadline: getOffsetDate(-2),
    completed: false,
    notes: 'Upload code + complexity analysis PDF.',
  },
  {
    id: 'asg-3',
    subject: 'Engineering Mathematics III',
    title: 'Mid-Sem Unit 2 Probability Quiz',
    type: 'Exam',
    deadline: getOffsetDate(5),
    completed: true,
    notes: 'Revise Bayes Theorem and Random Variables.',
  },
];

const INITIAL_NOTES = [
  {
    id: 'note-1',
    title: 'React Hooks Quick Revision',
    subject: 'Front End Engineering-II',
    content: 'useState manages local UI state, useEffect runs side effects with cleanup, useRef persists mutable references, useMemo caches derived calculations, and useCallback stabilizes callbacks.',
    pinned: true,
    updatedAt: todayStr,
  },
  {
    id: 'note-2',
    title: '75% Attendance Formula',
    subject: 'General',
    content: 'If below 75%, consecutive classes needed = 3 * Total - 4 * Attended. Keep buffer before mid-sems!',
    pinned: false,
    updatedAt: todayStr,
  },
  {
    id: 'note-3',
    title: 'DFS vs BFS Complexity',
    subject: 'DSA',
    content: 'Both BFS (Queue) and DFS (Stack/Recursion) run in O(V + E) time for adjacency lists.',
    pinned: false,
    updatedAt: todayStr,
  },
];

const INITIAL_STUDY_SESSIONS = [
  { id: 'sp-1', day: 'Monday', subject: 'Web Development', topic: 'React Hooks & Router', duration: '1.5 hrs', done: false },
  { id: 'sp-2', day: 'Tuesday', subject: 'DSA', topic: 'Binary Trees & BFS', duration: '2 hrs', done: true },
  { id: 'sp-3', day: 'Wednesday', subject: 'AI/ML Basics', topic: 'Linear Regression Lab', duration: '1 hr', done: true },
];

const INITIAL_SEMESTERS = [
  { id: 'sem-1', semester: 'Semester 1', credits: 20, sgpa: 8.4 },
  { id: 'sem-2', semester: 'Semester 2', credits: 22, sgpa: 8.7 },
];

const INITIAL_BUDGET = {
  income: 15000,
  rent: 6000,
  food: 3500,
  travel: 1200,
  misc: 1300,
};

export function StudentDataProvider({ children }) {
  const [todos, setTodos] = useLocalStorage('ssk_todos', INITIAL_TODOS);
  const [assignments, setAssignments] = useLocalStorage('ssk_assignments', INITIAL_ASSIGNMENTS);
  const [notes, setNotes] = useLocalStorage('ssk_personal_notes', INITIAL_NOTES);
  const [studySessions, setStudySessions] = useLocalStorage('ssk_study_planner', INITIAL_STUDY_SESSIONS);
  const [recentModules, setRecentModules] = useLocalStorage('ssk_recent_modules', [
    { path: '/app/study-hub', label: 'Study Hub', icon: 'study' },
    { path: '/app/attendance', label: 'Attendance Calc', icon: 'attendance' },
  ]);
  const [attendanceSummary, setAttendanceSummary] = useLocalStorage('ssk_attendance_overall', {
    total: 80,
    attended: 64,
  });
  const [semesters, setSemesters] = useLocalStorage('ssk_cgpa_semesters', INITIAL_SEMESTERS);
  const [budget, setBudget] = useLocalStorage('ssk_budget', INITIAL_BUDGET);
  const [registeredEvents, setRegisteredEvents] = useLocalStorage('ssk_event_registrations', []);

  const computedStats = useMemo(() => {
    const attResult = calculateAttendance(attendanceSummary.total, attendanceSummary.attended);
    const cgpaResult = calculateCgpa(semesters);
    const budgetResult = calculateBudget(budget);
    const completedTasks = todos.filter((t) => t.completed).length;
    const pendingTasks = todos.length - completedTasks;
    const pendingAssignments = assignments.filter((a) => !a.completed).length;
    const overdueAssignments = assignments.filter(
      (a) => !a.completed && a.deadline && a.deadline < todayStr
    ).length;
    const completedStudySessions = studySessions.filter((s) => s.done).length;
    const totalStudySessions = studySessions.length;
    const studyProgressPercent =
      totalStudySessions > 0 ? Math.round((completedStudySessions / totalStudySessions) * 100) : 0;

    return {
      attendancePercentage: attResult.valid ? attResult.percentage : 0,
      attendanceSafe: attResult.valid ? attResult.isSafe : false,
      cgpa: cgpaResult.cgpa,
      monthlySavings: budgetResult.remainingSavings,
      completedTasks,
      pendingTasks,
      pendingAssignments,
      overdueAssignments,
      completedStudySessions,
      totalStudySessions,
      studyProgressPercent,
      notesCount: notes.length,
    };
  }, [attendanceSummary, semesters, budget, todos, assignments, studySessions, notes]);

  // Todo CRUD
  const toggleTodo = useCallback(
    (id) => {
      setTodos((prev) =>
        prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
      );
    },
    [setTodos]
  );

  const addTodo = useCallback(
    (todo) => {
      setTodos((prev) => [{ ...todo, id: `td-${Date.now()}` }, ...prev]);
    },
    [setTodos]
  );

  const updateTodo = useCallback(
    (id, updatedFields) => {
      setTodos((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...updatedFields } : item))
      );
    },
    [setTodos]
  );

  const deleteTodo = useCallback(
    (id) => {
      setTodos((prev) => prev.filter((item) => item.id !== id));
    },
    [setTodos]
  );

  // Assignment & Exam Tracker CRUD
  const addAssignment = useCallback(
    (assignment) => {
      setAssignments((prev) => [{ ...assignment, id: `asg-${Date.now()}` }, ...prev]);
    },
    [setAssignments]
  );

  const updateAssignment = useCallback(
    (id, updatedFields) => {
      setAssignments((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...updatedFields } : item))
      );
    },
    [setAssignments]
  );

  const deleteAssignment = useCallback(
    (id) => {
      setAssignments((prev) => prev.filter((item) => item.id !== id));
    },
    [setAssignments]
  );

  const toggleAssignmentStatus = useCallback(
    (id) => {
      setAssignments((prev) =>
        prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
      );
    },
    [setAssignments]
  );

  // Personal Notes CRUD
  const addNote = useCallback(
    (note) => {
      const today = new Date().toISOString().slice(0, 10);
      setNotes((prev) => [
        { ...note, id: `note-${Date.now()}`, updatedAt: today },
        ...prev,
      ]);
    },
    [setNotes]
  );

  const updateNote = useCallback(
    (id, updatedFields) => {
      const today = new Date().toISOString().slice(0, 10);
      setNotes((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, ...updatedFields, updatedAt: today } : item
        )
      );
    },
    [setNotes]
  );

  const deleteNote = useCallback(
    (id) => {
      setNotes((prev) => prev.filter((item) => item.id !== id));
    },
    [setNotes]
  );

  const togglePinNote = useCallback(
    (id) => {
      setNotes((prev) =>
        prev.map((item) => (item.id === id ? { ...item, pinned: !item.pinned } : item))
      );
    },
    [setNotes]
  );

  // Event & Recent Modules helpers
  const registerForEvent = useCallback(
    (registration) => {
      setRegisteredEvents((prev) => [
        { ...registration, id: `reg-${Date.now()}`, registeredAt: new Date().toISOString() },
        ...prev,
      ]);
    },
    [setRegisteredEvents]
  );

  const recordModuleVisit = useCallback(
    (moduleInfo) => {
      if (!moduleInfo?.path || moduleInfo.path === '/app/dashboard') return;
      setRecentModules((prev) => {
        if (prev[0]?.path === moduleInfo.path) return prev;
        const filtered = prev.filter((m) => m.path !== moduleInfo.path);
        return [moduleInfo, ...filtered].slice(0, 5);
      });
    },
    [setRecentModules]
  );

  return (
    <StudentDataContext.Provider
      value={{
        todos,
        addTodo,
        updateTodo,
        deleteTodo,
        toggleTodo,
        assignments,
        addAssignment,
        updateAssignment,
        deleteAssignment,
        toggleAssignmentStatus,
        notes,
        addNote,
        updateNote,
        deleteNote,
        togglePinNote,
        studySessions,
        setStudySessions,
        recentModules,
        recordModuleVisit,
        attendanceSummary,
        setAttendanceSummary,
        semesters,
        setSemesters,
        budget,
        setBudget,
        registeredEvents,
        registerForEvent,
        computedStats,
      }}
    >
      {children}
    </StudentDataContext.Provider>
  );
}

export function useStudentData() {
  const ctx = useContext(StudentDataContext);
  if (!ctx) throw new Error('useStudentData must be used inside StudentDataProvider');
  return ctx;
}
