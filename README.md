# Student Survey Application

A full-stack application for managing student surveys with FastAPI backend and React frontend.

## Project Structure

```
HW3625/
├── app/                    # Backend FastAPI application
│   ├── main.py            # FastAPI app entry point
│   ├── config.py          # Configuration settings
│   ├── database.py        # Database connection
│   ├── models.py          # SQLModel database models
│   ├── schemas.py         # Pydantic schemas
│   └── routers/
│       └── surveys.py     # Survey CRUD endpoints
├── frontend/              # React frontend application
│   ├── src/
│   │   ├── App.js        # Main app component with routing
│   │   ├── index.js      # React entry point
│   │   ├── index.css     # Global styles
│   │   ├── pages/        # Page components
│   │   │   ├── SurveyForm.js
│   │   │   ├── SurveyList.js
│   │   │   └── SurveyEdit.js
│   │   └── services/
│   │       └── api.js    # API service layer
│   ├── public/
│   │   └── index.html
│   └── package.json
├── requirements.txt       # Python dependencies
└── README.md
```

## Backend Setup

### Prerequisites
- Python 3.8+
- MySQL server installed and running
- pip (Python package manager)

### Installation

1. **Create a virtual environment** (recommended):
```bash
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

2. **Install dependencies**:
```bash
pip install -r requirements.txt
```

3. **Configure database**:
   - Create a MySQL database named `survey_db` (or update the name in `.env`)
   - Copy `.env.example` to `.env` and update with your MySQL credentials:
   ```
   MYSQL_HOST=localhost
   MYSQL_PORT=3306
   MYSQL_USER=root
   MYSQL_PASSWORD=your_password
   MYSQL_DATABASE=survey_db
   ```

4. **Run the backend server**:
```bash
uvicorn app.main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`
- API docs: `http://localhost:8000/docs`
- Health check: `http://localhost:8000/health`

## Frontend Setup

### Prerequisites
- Node.js 14+ and npm

### Installation

1. **Navigate to frontend directory**:
```bash
cd frontend
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start the development server**:
```bash
npm start
```

The frontend will be available at `http://localhost:3000`

## API Endpoints

All endpoints are under `/api/surveys`:

- `POST /api/surveys` - Create a new survey
- `GET /api/surveys` - Get all surveys
- `GET /api/surveys/{id}` - Get a single survey by ID
- `PUT /api/surveys/{id}` - Update a survey
- `DELETE /api/surveys/{id}` - Delete a survey

## Survey Model Fields

**Required fields:**
- `first_name` (string)
- `last_name` (string)
- `street_address` (string)
- `city` (string)
- `state` (string)
- `zip` (string)
- `telephone_number` (string)
- `email` (email string)
- `date_of_survey` (date)

**Survey options:**
- `liked_most` (array): ["students", "location", "campus", "atmosphere", "dorm rooms", "sports"]
- `interested_in` (string): "friends", "television", "Internet", "other"
- `likelihood_to_recommend` (string): "Very Likely", "Likely", "Unlikely"

**Auto-generated:**
- `id` (integer, primary key)
- `created_at` (datetime)
- `updated_at` (datetime)

## Frontend Routes

- `/` - Survey form (create new survey)
- `/surveys` - List all surveys
- `/surveys/:id/edit` - Edit existing survey

## Development Notes

- The backend uses SQLModel (built on SQLAlchemy) for ORM
- CORS is enabled for `http://localhost:3000`
- Database tables are automatically created on first run
- The `liked_most` field is stored as JSON in the database
- All form fields are validated on both frontend and backend

## Troubleshooting

1. **Database connection errors**: Ensure MySQL is running and credentials in `.env` are correct
2. **CORS errors**: Verify the frontend is running on `http://localhost:3000`
3. **Port conflicts**: Change ports in `uvicorn` command or `package.json` scripts if needed

