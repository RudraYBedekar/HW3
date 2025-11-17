const API_BASE = "http://localhost:8000";

export const createSurvey = (data) =>
  fetch(`${API_BASE}/api/surveys`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

export const getSurveys = () =>
  fetch(`${API_BASE}/api/surveys`);

export const getSurveyById = (id) =>
  fetch(`${API_BASE}/api/surveys/${id}`);

export const updateSurvey = (id, data) =>
  fetch(`${API_BASE}/api/surveys/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

export const deleteSurvey = (id) =>
  fetch(`${API_BASE}/api/surveys/${id}`, {
    method: "DELETE",
  });
