# Resume Analyzer

## Project Description
A full-stack web app that analyzes resumes using Google Gemini LLM and provides structured data + improvement feedback.

## Tech Stack
- Frontend: React.js  
- Backend: Node.js + Express.js  
- Database: PostgreSQL  
- AI: Google Gemini API  
- PDF Parsing: pdf-parse  

## Setup Instructions

### Backend
1. `cd backend`  
2. Install dependencies: `npm install`  
3. Setup `.env` file with your config  
4. Start server: `node server.js`

### Frontend
1. `cd frontend`  
2. Install dependencies: `npm install`  
3. Start frontend: `npm start`

## Sample Resumes
Stored in `sample_data/`

## Screenshots
Stored in `screenshots/`

## API Endpoints
- POST `/api/resumes/upload` → Upload PDF  
- GET `/api/resumes` → List history  
- GET `/api/resumes/:id` → Get resume analysis  

## License
MIT
