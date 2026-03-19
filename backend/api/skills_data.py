ALL_SKILLS = [
    "Python","JavaScript","TypeScript","React","Node.js","SQL","HTML","CSS",
    "Git","Docker","Kubernetes","AWS","Machine Learning","TensorFlow","PyTorch",
    "REST APIs","GraphQL","MongoDB","PostgreSQL","Linux","Terraform","CI/CD",
    "NumPy","Pandas","Scikit-learn","Statistics","Data Visualization",
    "Authentication","Responsive Design","Testing","Shell Scripting",
    "Cloud Platforms","Monitoring","Databases","Agile","Java","C++",
    "Django","Flask","Spring Boot","Redis",
]

JOB_ROLES = {
    "Frontend Developer":    ["React","JavaScript","TypeScript","CSS","HTML","Git","REST APIs","Responsive Design","Testing"],
    "Backend Developer":     ["Python","Node.js","SQL","REST APIs","Git","Docker","Linux","Authentication","Databases"],
    "Data Scientist":        ["Python","Machine Learning","SQL","Statistics","NumPy","Pandas","Scikit-learn","Data Visualization","TensorFlow"],
    "DevOps Engineer":       ["Docker","Kubernetes","CI/CD","AWS","Linux","Git","Terraform","Monitoring","Shell Scripting"],
    "Full Stack Developer":  ["React","Node.js","JavaScript","SQL","REST APIs","Git","Docker","CSS","Authentication"],
    "ML Engineer":           ["Python","TensorFlow","PyTorch","Machine Learning","Docker","Git","SQL","Statistics","Cloud Platforms"],
}

def extract_skills(text):
    upper = text.upper()
    return [s for s in ALL_SKILLS if s.upper() in upper or s.replace(".","").upper() in upper]
