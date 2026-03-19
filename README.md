# AI Resume Analyzer & Job Matcher

Full-stack app with **React** frontend + **Django REST Framework** backend, powered by **Claude Sonnet API**.

## Project Structure

```
resume_analyzer/
├── backend/
│   ├── api/                  (views, urls, skills_data)
│   ├── resume_analyzer/      (settings, urls)
│   ├── manage.py
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    ├── public/index.html
    ├── src/
    │   ├── components/       (Sidebar, ProgressBar, Spinner)
    │   ├── views/            (Upload, Skills, Roles, Gaps, Interview)
    │   ├── utils/            (api.js, skills.js)
    │   ├── App.js
    │   └── index.js
    └── package.json
```

## Quick Start

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env            # Add ANTHROPIC_API_KEY
python manage.py runserver
```

### Frontend (new terminal)
```bash
cd frontend
npm install
npm start
```

Open http://localhost:3000

## API Endpoints

| Method | Endpoint                  | Description                        |
|--------|---------------------------|------------------------------------|
| POST   | /api/resume/upload/       | Upload PDF or paste text           |
| GET    | /api/skills/              | Get extracted skills               |
| GET    | /api/roles/match/         | Match against all job roles        |
| GET    | /api/gaps/{role}/         | Skill gap for a specific role      |
| POST   | /api/interview/generate/  | AI-generated interview questions   |
| POST   | /api/interview/feedback/  | AI feedback on your answer         |

## .env file

```
ANTHROPIC_API_KEY=sk-ant-...
DJANGO_SECRET_KEY=your-random-secret-key
```
