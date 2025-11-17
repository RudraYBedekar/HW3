import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSurveys, deleteSurvey } from '../services/api';

const SurveyList = () => {
  const navigate = useNavigate();
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSurveys();
  }, []);

  const fetchSurveys = async () => {
    try {
      setLoading(true);
      const response = await getSurveys();
      if (!response.ok) {
        throw new Error('Failed to fetch surveys');
      }
      const data = await response.json();
      setSurveys(data);
      setError('');
    } catch (err) {
      setError('Failed to load surveys. Please try again.');
      console.error('Error fetching surveys:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this survey?')) {
      try {
        const response = await deleteSurvey(id);
        if (!response.ok && response.status !== 204) {
          throw new Error('Failed to delete survey');
        }
        // Refresh the list
        fetchSurveys();
      } catch (err) {
        setError('Failed to delete survey. Please try again.');
        console.error('Error deleting survey:', err);
      }
    }
  };

  const handleEdit = (id) => {
    navigate(`/surveys/${id}/edit`);
  };

  if (loading) {
    return (
      <div className="container">
        <div className="form-container">
          <p>Loading surveys...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="table-container">
        <h2>All Surveys</h2>
        {error && <div className="error">{error}</div>}
        
        {surveys.length === 0 ? (
          <p>No surveys found. <a href="/">Create one now</a></p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>City</th>
                <th>State</th>
                <th>Date of Survey</th>
                <th>Liked Most</th>
                <th>Interested In</th>
                <th>Recommend</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {surveys.map((survey) => (
                <tr key={survey.id}>
                  <td>{survey.id}</td>
                  <td>{survey.first_name} {survey.last_name}</td>
                  <td>{survey.email}</td>
                  <td>{survey.city}</td>
                  <td>{survey.state}</td>
                  <td>{survey.date_of_survey}</td>
                  <td>{Array.isArray(survey.liked_most) ? survey.liked_most.join(', ') : survey.liked_most}</td>
                  <td>{survey.interested_in}</td>
                  <td>{survey.likelihood_to_recommend}</td>
                  <td>
                    <div className="actions">
                      <button
                        className="btn btn-secondary"
                        onClick={() => handleEdit(survey.id)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleDelete(survey.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default SurveyList;

