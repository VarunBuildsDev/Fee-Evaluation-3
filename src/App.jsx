import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import AppLayout from './components/AppLayout';
import LoadingSpinner from './components/LoadingSpinner';
import ToastNotification from './components/ToastNotification';

// Eager-loaded public pages for fast initial load
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotFoundPage from './pages/NotFoundPage';

// Lazy-loaded authenticated module pages (Code Splitting)
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const StudentProfilePage = lazy(() => import('./pages/StudentProfilePage'));
const StudyHubPage = lazy(() => import('./pages/StudyHubPage'));
const AssignmentTrackerPage = lazy(() => import('./pages/AssignmentTrackerPage'));
const NotesPage = lazy(() => import('./pages/NotesPage'));
const BudgetCalculatorPage = lazy(() => import('./pages/BudgetCalculatorPage'));
const CampusFoodGuidePage = lazy(() => import('./pages/CampusFoodGuidePage'));
const TransportPage = lazy(() => import('./pages/TransportPage'));
const EventsClubsPage = lazy(() => import('./pages/EventsClubsPage'));
const EventDetailPage = lazy(() => import('./pages/EventDetailPage'));
const EmergencyPage = lazy(() => import('./pages/EmergencyPage'));
const CampusNavigationPage = lazy(() => import('./pages/CampusNavigationPage'));
const CgpaCalculatorPage = lazy(() => import('./pages/CgpaCalculatorPage'));
const AttendanceCalculatorPage = lazy(() => import('./pages/AttendanceCalculatorPage'));
const TodoListPage = lazy(() => import('./pages/TodoListPage'));
const PackingChecklistPage = lazy(() => import('./pages/PackingChecklistPage'));
const CareerResourcesPage = lazy(() => import('./pages/CareerResourcesPage'));
const AiAssistantPage = lazy(() => import('./pages/AiAssistantPage'));
const WeatherPage = lazy(() => import('./pages/WeatherPage'));
const GitHubViewerPage = lazy(() => import('./pages/GitHubViewerPage'));
const LostFoundPage = lazy(() => import('./pages/LostFoundPage'));
const StudentReviewsPage = lazy(() => import('./pages/StudentReviewsPage'));
const FunCornerPage = lazy(() => import('./pages/FunCornerPage'));

export default function App() {
  return (
    <>
      <Suspense fallback={<LoadingSpinner fullPage text="Loading module..." />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route
            path="/app"
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/app/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="profile" element={<StudentProfilePage />} />
            <Route path="study-hub" element={<StudyHubPage />} />
            <Route path="assignments" element={<AssignmentTrackerPage />} />
            <Route path="notes" element={<NotesPage />} />
            <Route path="budget" element={<BudgetCalculatorPage />} />
            <Route path="food-guide" element={<CampusFoodGuidePage />} />
            <Route path="transport" element={<TransportPage />} />
            <Route path="events" element={<EventsClubsPage />} />
            <Route path="events/:eventId" element={<EventDetailPage />} />
            <Route path="emergency" element={<EmergencyPage />} />
            <Route path="campus-map" element={<CampusNavigationPage />} />
            <Route path="cgpa" element={<CgpaCalculatorPage />} />
            <Route path="attendance" element={<AttendanceCalculatorPage />} />
            <Route path="todo" element={<TodoListPage />} />
            <Route path="packing" element={<PackingChecklistPage />} />
            <Route path="career" element={<CareerResourcesPage />} />
            <Route path="assistant" element={<AiAssistantPage />} />
            <Route path="weather" element={<WeatherPage />} />
            <Route path="github" element={<GitHubViewerPage />} />
            <Route path="lost-found" element={<LostFoundPage />} />
            <Route path="reviews" element={<StudentReviewsPage />} />
            <Route path="fun" element={<FunCornerPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>

      <ToastNotification />
    </>
  );
}
