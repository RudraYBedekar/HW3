import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createSurvey } from '../services/api';

const SurveyForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    street_address: '',
    city: '',
    state: '',
    zip: '',
    telephone_number: '',
    email: '',
    date_of_survey: '',
    liked_most: [],
    interested_in: '',
    likelihood_to_recommend: '',
  });

  const likedMostOptions = ['students', 'location', 'campus', 'atmosphere', 'dorm rooms', 'sports'];
  const interestedInOptions = ['friends', 'television', 'Internet', 'other'];
  const likelihoodOptions = ['Very Likely', 'Likely', 'Unlikely'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (option) => {
    setFormData((prev) => {
      const likedMost = prev.liked_most.includes(option)
        ? prev.liked_most.filter((item) => item !== option)
        : [...prev.liked_most, option];
      return {
        ...prev,
        liked_most: likedMost,
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    // Validation
    if (!formData.first_name || !formData.last_name || !formData.street_address ||
        !formData.city || !formData.state || !formData.zip || !formData.telephone_number ||
        !formData.email || !formData.date_of_survey) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }

    if (formData.liked_most.length === 0) {
      setError('Please select at least one option for "What did you like most about the campus?"');
      setLoading(false);
      return;
    }

    if (!formData.interested_in) {
      setError('Please select an option for "How did you become interested in the university?"');
      setLoading(false);
      return;
    }

    if (!formData.likelihood_to_recommend) {
      setError('Please select an option for "Likelihood to recommend"');
      setLoading(false);
      return;
    }

    try {
      const response = await createSurvey(formData);
      if (!response.ok && response.status !== 201) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || 'Failed to submit survey');
      }
      setSuccess('Survey submitted successfully!');
      // Reset form
      setFormData({
        first_name: '',
        last_name: '',
        street_address: '',
        city: '',
        state: '',
        zip: '',
        telephone_number: '',
        email: '',
        date_of_survey: '',
        liked_most: [],
        interested_in: '',
        likelihood_to_recommend: '',
      });
      // Redirect to surveys list after 2 seconds
      setTimeout(() => {
        navigate('/surveys');
      }, 2000);
    } catch (err) {
      setError(err.message || 'Failed to submit survey. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="form-container">
        <h2>Student Survey Form</h2>
        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>First Name *</label>
            <input
              type="text"
              name="first_name"
              value={formData.first_name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Last Name *</label>
            <input
              type="text"
              name="last_name"
              value={formData.last_name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Street Address *</label>
            <input
              type="text"
              name="street_address"
              value={formData.street_address}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>City *</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>State *</label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>ZIP Code *</label>
            <input
              type="text"
              name="zip"
              value={formData.zip}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Telephone Number *</label>
            <input
              type="tel"
              name="telephone_number"
              value={formData.telephone_number}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Date of Survey *</label>
            <input
              type="date"
              name="date_of_survey"
              value={formData.date_of_survey}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>What did you like most about the campus? * (Select all that apply)</label>
            <div className="checkbox-group">
              {likedMostOptions.map((option) => (
                <div key={option} className="checkbox-item">
                  <input
                    type="checkbox"
                    id={`liked_${option}`}
                    checked={formData.liked_most.includes(option)}
                    onChange={() => handleCheckboxChange(option)}
                  />
                  <label htmlFor={`liked_${option}`}>{option}</label>
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>How did you become interested in the university? *</label>
            <div className="radio-group">
              {interestedInOptions.map((option) => (
                <div key={option} className="radio-item">
                  <input
                    type="radio"
                    id={`interested_${option}`}
                    name="interested_in"
                    value={option}
                    checked={formData.interested_in === option}
                    onChange={handleInputChange}
                  />
                  <label htmlFor={`interested_${option}`}>{option}</label>
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Likelihood to recommend *</label>
            <div className="radio-group">
              {likelihoodOptions.map((option) => (
                <div key={option} className="radio-item">
                  <input
                    type="radio"
                    id={`likelihood_${option}`}
                    name="likelihood_to_recommend"
                    value={option}
                    checked={formData.likelihood_to_recommend === option}
                    onChange={handleInputChange}
                  />
                  <label htmlFor={`likelihood_${option}`}>{option}</label>
                </div>
              ))}
            </div>
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Survey'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SurveyForm;

