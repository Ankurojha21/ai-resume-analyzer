# AI Resume Analyzer

An AI-powered Resume Analyzer built using React, FastAPI, and Python.

## Features

* Upload PDF Resume
* Extract Resume Text
* Detect Technical Skills
* Calculate ATS Score
* Identify Missing Skills
* Generate Resume Improvement Suggestions

## Tech Stack

### Frontend

* React
* Vite
* Axios

### Backend

* FastAPI
* Python

### PDF Processing

* pdfplumber

## How to Run

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
pip install fastapi uvicorn pdfplumber python-multipart
python -m uvicorn main:app --reload
```

## Future Improvements

* Job Description Matching
* AI Resume Suggestions
* Circular ATS Score Meter
* Dark Mode
* Skill Analytics Dashboard

## Author

Ankur Ojha
