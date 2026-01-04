import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import SchedulePickup from './pages/SchedulePickup';
import KabariwalaDashboard from './pages/KabariwalaDashboard';

/**
 * Main App Component
 * 
 * This is the root component that sets up:
 * - React Router for navigation between pages
 * - Navbar component (appears on all pages)
 * - Route definitions for all pages
 * 
 * Routes:
 * - / : Home page
 * - /schedule : Schedule Pickup page
 * - /dashboard : Kabariwala Dashboard page
 */

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        {/* Navigation bar appears on all pages */}
        <Navbar />
        
        {/* Page content based on current route */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/schedule" element={<SchedulePickup />} />
          <Route path="/dashboard" element={<KabariwalaDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
