from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import pdfplumber
import os

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Home Route
@app.get("/")
def home():
    return {
        "message": "Resume Analyzer Backend Running"
    }

# Upload Resume Route
@app.post("/upload")
async def upload_resume(file: UploadFile = File(...)):

    # Create uploads folder
    os.makedirs("uploads", exist_ok=True)

    # Save uploaded file
    file_path = os.path.join(
        "uploads",
        file.filename
    )

    with open(file_path, "wb") as f:
        f.write(await file.read())

    # Extract text from PDF
    text = ""

    try:
        with pdfplumber.open(file_path) as pdf:
            for page in pdf.pages:
                page_text = page.extract_text()

                if page_text:
                    text += page_text

    except Exception as e:
        return {
            "error": str(e)
        }

    # Skills Database
    skills_db = [
        "python",
        "java",
        "c",
        "c++",
        "html",
        "css",
        "javascript",
        "react",
        "node.js",
        "express",
        "mongodb",
        "sql",
        "mysql",
        "fastapi",
        "machine learning",
        "artificial intelligence",
        "git",
        "github",
        "wordpress",
        "seo",
        "elementor",
        "woocommerce",
        "excel"
    ]

    # Detect Skills
    found_skills = []

    for skill in skills_db:
        if skill.lower() in text.lower():
            found_skills.append(skill)

    # Required Skills
    required_skills = [
        "python",
        "react",
        "javascript",
        "git",
        "github"
    ]

    matched = 0
    missing_skills = []

    for skill in required_skills:
        if skill in found_skills:
            matched += 1
        else:
            missing_skills.append(skill)

    # ATS Score
    score = (
        matched / len(required_skills)
    ) * 100

    # Optional: delete uploaded file after analysis
    # os.remove(file_path)

    return {
        "filename": file.filename,
        "resume_text": text[:2000],
        "skills": found_skills,
        "missing_skills": missing_skills,
        "ats_score": round(score, 2)
    }