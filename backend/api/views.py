import json, random
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .skills_data import extract_skills, JOB_ROLES

_store = {}

# ── Upload ────────────────────────────────────────────────────────────────────
@api_view(["POST"])
def upload_resume(request):
    text = ""
    if "file" in request.FILES:
        f = request.FILES["file"]
        raw = f.read()
        if f.name.endswith(".pdf"):
            try:
                import io
                from pypdf import PdfReader
                reader = PdfReader(io.BytesIO(raw))
                text = "".join(page.extract_text() or "" for page in reader.pages)
            except Exception as e:
                return Response({"error": f"PDF read error: {str(e)}"}, status=400)
        else:
            text = raw.decode("utf-8", errors="ignore")
    elif "text" in request.data:
        text = request.data["text"]
    else:
        return Response({"error": "Provide a file or text."}, status=400)

    skills = extract_skills(text)
    _store["text"] = text
    _store["skills"] = skills
    return Response({"message": "Resume uploaded.", "skills": skills, "char_count": len(text)})

# ── Skills ────────────────────────────────────────────────────────────────────
@api_view(["GET"])
def get_skills(request):
    skills = _store.get("skills", [])
    return Response({"skills": skills, "total": len(skills)})

# ── Role matching ─────────────────────────────────────────────────────────────
@api_view(["GET"])
def match_roles(request):
    skills = _store.get("skills", [])
    results = []
    for role, required in JOB_ROLES.items():
        matched = [s for s in required if s in skills]
        results.append({
            "role": role,
            "match_percent": round(len(matched) / len(required) * 100),
            "matched_skills": matched,
            "total_required": len(required),
        })
    results.sort(key=lambda x: x["match_percent"], reverse=True)
    return Response({"matches": results})

# ── Skill gaps ────────────────────────────────────────────────────────────────
@api_view(["GET"])
def skill_gaps(request, role):
    if role not in JOB_ROLES:
        return Response({"error": "Unknown role."}, status=404)
    skills = _store.get("skills", [])
    required = JOB_ROLES[role]
    return Response({
        "role": role,
        "have":    [s for s in required if s in skills],
        "missing": [s for s in required if s not in skills],
    })

# ── Interview questions (built-in, no AI needed) ──────────────────────────────
QUESTION_BANK = {
    "Frontend Developer": [
        {"question": "What is the difference between var, let, and const in JavaScript?", "difficulty": "Easy", "topic": "JavaScript"},
        {"question": "Explain how the virtual DOM works in React.", "difficulty": "Medium", "topic": "React"},
        {"question": "What are CSS Flexbox and Grid? When do you use each?", "difficulty": "Easy", "topic": "CSS"},
        {"question": "What is event delegation and why is it useful?", "difficulty": "Medium", "topic": "JavaScript"},
        {"question": "How does React's useEffect hook work? Explain cleanup.", "difficulty": "Medium", "topic": "React"},
        {"question": "Design a responsive navbar that collapses on mobile.", "difficulty": "Hard", "topic": "System Design"},
    ],
    "Backend Developer": [
        {"question": "What is the difference between SQL and NoSQL databases?", "difficulty": "Easy", "topic": "Databases"},
        {"question": "Explain RESTful API principles with examples.", "difficulty": "Easy", "topic": "APIs"},
        {"question": "How does Django handle authentication and sessions?", "difficulty": "Medium", "topic": "Django"},
        {"question": "What is database indexing and when should you use it?", "difficulty": "Medium", "topic": "Databases"},
        {"question": "Explain the N+1 query problem and how to fix it.", "difficulty": "Hard", "topic": "Performance"},
        {"question": "Design a rate-limiting system for a public API.", "difficulty": "Hard", "topic": "System Design"},
    ],
    "Data Scientist": [
        {"question": "What is the difference between supervised and unsupervised learning?", "difficulty": "Easy", "topic": "ML Basics"},
        {"question": "Explain bias-variance tradeoff.", "difficulty": "Medium", "topic": "Statistics"},
        {"question": "How do you handle missing data in a dataset?", "difficulty": "Easy", "topic": "Data Cleaning"},
        {"question": "What is cross-validation and why is it important?", "difficulty": "Medium", "topic": "ML"},
        {"question": "Explain how a Random Forest works.", "difficulty": "Medium", "topic": "Algorithms"},
        {"question": "How would you detect and handle outliers in a dataset?", "difficulty": "Hard", "topic": "Statistics"},
    ],
    "DevOps Engineer": [
        {"question": "What is the difference between Docker and a virtual machine?", "difficulty": "Easy", "topic": "Docker"},
        {"question": "Explain CI/CD pipeline with an example.", "difficulty": "Easy", "topic": "CI/CD"},
        {"question": "What is Kubernetes and what problems does it solve?", "difficulty": "Medium", "topic": "Kubernetes"},
        {"question": "How do you roll back a bad deployment in Kubernetes?", "difficulty": "Hard", "topic": "Kubernetes"},
        {"question": "What is Infrastructure as Code? Give an example.", "difficulty": "Medium", "topic": "Terraform"},
        {"question": "Design a zero-downtime deployment strategy.", "difficulty": "Hard", "topic": "System Design"},
    ],
    "Full Stack Developer": [
        {"question": "How does HTTP differ from HTTPS?", "difficulty": "Easy", "topic": "Web"},
        {"question": "Explain the difference between cookies and localStorage.", "difficulty": "Easy", "topic": "Web"},
        {"question": "How would you optimize a slow React application?", "difficulty": "Hard", "topic": "Performance"},
        {"question": "What is JWT and how does token-based authentication work?", "difficulty": "Medium", "topic": "Authentication"},
        {"question": "How do you prevent SQL injection in your backend?", "difficulty": "Medium", "topic": "Security"},
        {"question": "Design a URL shortener system like bit.ly.", "difficulty": "Hard", "topic": "System Design"},
    ],
    "ML Engineer": [
        {"question": "What is the difference between a parameter and a hyperparameter?", "difficulty": "Easy", "topic": "ML Basics"},
        {"question": "Explain backpropagation in simple terms.", "difficulty": "Medium", "topic": "Deep Learning"},
        {"question": "What is transfer learning and when do you use it?", "difficulty": "Medium", "topic": "Deep Learning"},
        {"question": "How do you deploy a machine learning model to production?", "difficulty": "Hard", "topic": "MLOps"},
        {"question": "What is gradient descent and what are its variants?", "difficulty": "Medium", "topic": "Optimization"},
        {"question": "How would you design a recommendation system?", "difficulty": "Hard", "topic": "System Design"},
    ],
}

DEFAULT_QUESTIONS = [
    {"question": "Tell me about a challenging project you worked on.", "difficulty": "Easy", "topic": "General"},
    {"question": "How do you stay updated with new technologies?", "difficulty": "Easy", "topic": "General"},
    {"question": "Explain a time you debugged a difficult bug.", "difficulty": "Medium", "topic": "Problem Solving"},
    {"question": "How do you handle code reviews?", "difficulty": "Easy", "topic": "Teamwork"},
    {"question": "What is your approach to writing clean code?", "difficulty": "Medium", "topic": "Best Practices"},
    {"question": "Design a system you are proud of.", "difficulty": "Hard", "topic": "System Design"},
]

@api_view(["POST"])
def generate_questions(request):
    role = request.data.get("role", "")
    questions = QUESTION_BANK.get(role, DEFAULT_QUESTIONS)
    return Response({"questions": questions})

# ── Feedback (built-in smart feedback, no AI needed) ──────────────────────────
FEEDBACK_TIPS = [
    "Good structure! Try to add a concrete real-world example to make your answer stronger.",
    "Nice answer. Make sure to mention the trade-offs or limitations of the approach you described.",
    "Good start! Adding specific numbers or metrics would make this answer more impressive.",
    "Clear explanation. Consider mentioning edge cases or error handling to show deeper thinking.",
    "Solid response. Try to link this to a project you actually worked on for extra impact.",
    "Well done! Mentioning alternative approaches and why you chose this one shows senior-level thinking.",
]

@api_view(["POST"])
def get_feedback(request):
    answer = request.data.get("answer", "")
    words  = len(answer.split())

    if words < 10:
        feedback = "Your answer is too short. Try to explain your reasoning in at least 3-4 sentences."
    elif words < 30:
        feedback = "Decent start! Expand your answer with an example or more detail to score higher."
    else:
        feedback = random.choice(FEEDBACK_TIPS)

    return Response({"feedback": feedback})
