import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import HomePage from './pages/HomePage';
import DestinationsPage from './pages/DestinationsPage';
import DestinationDetailPage from './pages/DestinationDetailPage';
import TripPlannerPage from './pages/TripPlannerPage';
import RecommendationsPage from './pages/RecommendationsPage';
import BudgetEstimatorPage from './pages/BudgetEstimatorPage';
import InteractiveMapPage from './pages/InteractiveMapPage';
import MyTripsPage from './pages/MyTripsPage';
import FieldStudyPage from './pages/FieldStudyPage';
import ResponsibleTourismPage from './pages/ResponsibleTourismPage';
import SurveyPage from './pages/SurveyPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AboutAcademicPage from './pages/AboutAcademicPage';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-amber-500 selection:text-slate-950">
        <Navbar />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/destinations" element={<DestinationsPage />} />
            <Route path="/destination/:slug" element={<DestinationDetailPage />} />
            <Route path="/planner" element={<TripPlannerPage />} />
            <Route path="/recommendations" element={<RecommendationsPage />} />
            <Route path="/budget" element={<BudgetEstimatorPage />} />
            <Route path="/map" element={<InteractiveMapPage />} />
            <Route path="/my-trips" element={<MyTripsPage />} />
            <Route path="/field-study" element={<FieldStudyPage />} />
            <Route path="/responsible-tourism" element={<ResponsibleTourismPage />} />
            <Route path="/survey" element={<SurveyPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/about" element={<AboutAcademicPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
