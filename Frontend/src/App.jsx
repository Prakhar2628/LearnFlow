import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Landing from './pages/Landing';
import Homepage from './pages/Homepage';
import AIRoadmap from './pages/AIRoadmap';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import TaskManager from './pages/TaskManager';
import StudyPlanner from './pages/StudyPlanner';

const App = () => {
  // Simulating authentication state
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [username, setUsername] = React.useState(localStorage.getItem('username') || '');

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername('');
    localStorage.removeItem('username');
  };

  const MainLayout = ({ children }) => (
    <div className="flex min-h-screen bg-gray-900">
      <Sidebar
        username={username} 
        onLogout={handleLogout}
      />
      <main className="flex-1 overflow-auto">
        {React.cloneElement(children, { username })}
      </main>
    </div>
  );

  return (
    <Router>
      <Routes>
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to="/" />
            ) : (
              <Login onLogin={(name) => {
                setUsername(name);
                setIsAuthenticated(true);
              }} />
            )
          }
        />
        <Route
          path="/signup"
          element={
            isAuthenticated ? (
              <Navigate to="/" />
            ) : (
              <Signup />
            )
          }
        />
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <MainLayout>
                <Homepage />
              </MainLayout>
            ) : (
              <Landing />
            )
          }
        />
        <Route
          path="/roadmap"
          element={
            isAuthenticated ? (
              <MainLayout>
                <AIRoadmap />
              </MainLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/about"
          element={
            isAuthenticated ? (
              <MainLayout>
                <AboutUs />
              </MainLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/contact"
          element={
            isAuthenticated ? (
              <MainLayout>
                <ContactUs />
              </MainLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/tasks"
          element={
            isAuthenticated ? (
              <MainLayout>
                <TaskManager />
              </MainLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/study-planner"
          element={
            isAuthenticated ? (
              <MainLayout>
                <StudyPlanner />
              </MainLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </Router>
  );
};

export default App;