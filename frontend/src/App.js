import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import SurveyForm from './pages/SurveyForm';
import SurveyList from './pages/SurveyList';
import SurveyEdit from './pages/SurveyEdit';

const Navigation = () => {
  const location = useLocation();
  
  return (
    <div className="header">
      <h1>Student Survey Application</h1>
      <nav className="nav">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
          New Survey
        </Link>
        <Link to="/surveys" className={location.pathname === '/surveys' ? 'active' : ''}>
          View Surveys
        </Link>
      </nav>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/" element={<SurveyForm />} />
        <Route path="/surveys" element={<SurveyList />} />
        <Route path="/surveys/:id/edit" element={<SurveyEdit />} />
      </Routes>
    </Router>
  );
}

export default App;

