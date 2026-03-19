from django.urls import path
from . import views

urlpatterns = [
    path("resume/upload/",       views.upload_resume,      name="upload_resume"),
    path("skills/",              views.get_skills,         name="get_skills"),
    path("roles/match/",         views.match_roles,        name="match_roles"),
    path("gaps/<str:role>/",     views.skill_gaps,         name="skill_gaps"),
    path("interview/generate/",  views.generate_questions, name="generate_questions"),
    path("interview/feedback/",  views.get_feedback,       name="get_feedback"),
]
