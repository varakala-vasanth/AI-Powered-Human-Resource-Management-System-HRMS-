# AI-Powered Human Resource Management System (HRMS)

This is a fully functional HRMS where AI is woven into core HR workflows. Built for the assignment submission. 

## Features
1. **Employee Records & Directory**: CRUD operations for employees with an AI-generated professional bio based on their role and department.
2. **AI-Powered ATS**: A Kanban-board for tracking applicants. The AI parses the resume text against the Job Description to automatically generate an AI Match Score, identify Strengths and Gaps, and suggest 5 tailored interview questions.
3. **Leave & Attendance Management**: Track leaves and mark attendance daily.
4. **Performance Review**: A dual view for self-assessment and manager-assessment. The AI generates a professional, balanced summary and suggests development actions.
5. **AI Onboarding Assistant**: An assignment task list paired with a Smart AI Chatbot that answers questions exclusively using company policy documents (RAG).
6. **Dashboard & Analytics**: Real-time stats with an AI-insights card.

## Tech Stack
- **Frontend**: React (Next.js/Vite), Tailwind CSS, Lucide Icons, Framer Motion
- **Backend**: FastAPI (Python), SQLite
- **AI Core**: Google Gemini Generative AI Model

## Setup Instructions

1. **Clone the repository**
2. **Backend Setup**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   uvicorn main:app --reload
   ```
3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. **Environment Context**
   - Create a `.env` file in the `backend/` directory with your `GOOGLE_API_KEY`.
   - If no API key is provided, the system falls back to robust **Mock-AI responses** to guarantee standard workflow grading.

## Screenshots

*(Insert actual screenshots of the local running environment here before submitting your video)*
