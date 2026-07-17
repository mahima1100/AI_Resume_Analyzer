from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import fitz
from ats import calculate_ats_score
from fastapi import FastAPI, UploadFile, File, Form

from resume_parser import (
    extract_skills,
    extract_email,
    extract_phone,
    extract_name,
)
app = FastAPI()

# Allow React Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "AI Resume Analyzer Backend Running 🚀"
    }

@app.post("/upload-resume/")
async def upload_resume(file: UploadFile = File(...)):
    # Read uploaded PDF
    pdf = fitz.open(stream=await file.read(), filetype="pdf")

    text = ""

    # Extract text from every page
    for page in pdf:
        text += page.get_text()

    pdf.close()

    # Extract skills

    name = extract_name(text)
    email = extract_email(text)
    phone = extract_phone(text)
    skills = extract_skills(text)

    return {
        "filename": file.filename,
        "skills": skills,
        "name": name,
        "email": email,
        "phone": phone,
    
    }
@app.post("/analyze-resume/")
async def analyze_resume(
    file: UploadFile = File(...),
    job_description: str = Form(...)
):
    pdf = fitz.open(stream=await file.read(), filetype="pdf")

    text = ""

    for page in pdf:
        text += page.get_text()

    pdf.close()

    result = calculate_ats_score(text, job_description)

    return result