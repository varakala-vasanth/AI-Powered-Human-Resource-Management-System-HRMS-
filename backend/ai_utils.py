import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("GOOGLE_API_KEY")

if API_KEY:
    genai.configure(api_key=API_KEY)
    model = genai.GenerativeModel('gemini-1.5-flash')
else:
    model = None

def generate_employee_bio(name: str, designation: str, department: str) -> str:
    prompt = f"Write a professional, 3-sentence company bio for {name}, who just joined the team as a {designation} in the {department} department."
    if model:
        try:
            return model.generate_content(prompt).text
        except Exception as e:
            print(f"AI Error: {e}")
            pass
    return f"{name} is an experienced {designation} joining our {department} team. Providing strong expertise and leadership, {name} is dedicated to driving impact. We're excited to have {name} on board!"

def score_resume_against_jd(resume_text: str, jd: str) -> dict:
    prompt = f"""
    Analyze the following resume against this job description.
    Job Description: {jd}
    Resume: {resume_text}
    
    Return EXACTLY a JSON format with NO markdown wrapping, like this:
    {{
        "match_score": 85.5,
        "strengths": "Python, React, System Design",
        "gaps": "No AWS experience, short tenure",
        "questions": "Can you explain your approach to system design? How did you use React in your last role?"
    }}
    """
    if model:
         try:
             response = model.generate_content(prompt).text
             # primitive json parser fallback
             import json
             return json.loads(response.strip().replace('```json','').replace('```',''))
         except Exception as e:
             print(f"AI Error: {e}")
             pass
    
    # Mock Response
    return {
        "match_score": 75.0,
        "strengths": "Strong background, relevant skills",
        "gaps": "Some tool mismatch",
        "questions": "Tell me about your previous experience. How do you handle conflict?"
    }

def summarize_performance_review(self_review: str, manager_review: dict) -> dict:
    prompt = f"""
    Summarize the performance review.
    Employee self assessment: {self_review}
    Manager ratings (1-5): {manager_review}
    
    Return EXACTLY JSON (no markdown):
    {{
        "summary": "Overall good performance with focus on delivery.",
        "development_actions": "Take a leadership course. Improve communication."
    }}
    """
    if model:
         try:
             response = model.generate_content(prompt).text
             import json
             return json.loads(response.strip().replace('```json','').replace('```',''))
         except Exception as e:
             pass
             
    return {
        "summary": "Solid performance in recent cycles with minor areas for improvement based on manager and self-assessment.",
        "development_actions": "Work on taking more initiative in the coming quarter."
    }

def answer_onboarding_question(question: str, policies: str) -> str:
    prompt = f"""
    You are an HR Assistant. Answer the question based ONLY on the policies below.
    If the answer is not in the policies, say "Please contact HR at hr@company.com".
    Policies: {policies}
    Question: {question}
    """
    if model:
        try:
             return model.generate_content(prompt).text
        except Exception:
             pass
    return "Please contact HR at hr@company.com"
