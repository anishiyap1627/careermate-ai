# CareerMate AI: Resume to Interview Assistant

Hackathon project for Problem Statement 01: AI-Powered Education & Career Intelligence Platform
(AI Resume Analyzer + AI Interview Preparation Assistant).

## Features
- Resume (PDF) and job description matching with a score
- Matched skills, missing skills and improvement tips
- 5 interview questions based on the resume and job
- AI feedback on your answers

## Tech stack
Python, Flask, pypdf, HTML/CSS/JavaScript, Gemini API

## Run
1. `pip install -r requirements.txt`
2. Copy `.env.example` to `.env` and add your Gemini API key
3. `python app.py`
4. Open http://127.0.0.1:5000

Note: resume text is sent to the Gemini API for analysis. The app does not save it.
