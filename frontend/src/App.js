import React, { useState, useCallback } from "react";
import Sidebar from "./components/Sidebar";
import UploadView from "./views/UploadView";
import SkillsView from "./views/SkillsView";
import RolesView from "./views/RolesView";
import GapsView from "./views/GapsView";
import InterviewView from "./views/InterviewView";
import { uploadResume } from "./utils/api";

export default function App() {
  const [view, setView]               = useState("upload");
  const [resumeText, setResumeText]   = useState("");
  const [skills, setSkills]           = useState([]);
  const [loading, setLoading]         = useState(false);
  const [selectedRole, setSelectedRole] = useState("Frontend Developer");

  const handleUpload = useCallback(async (file, text) => {
    setLoading(true);
    const formData = new FormData();
    if (file) formData.append("file", file);
    else      formData.append("text", text);
    const data = await uploadResume(formData);
    setSkills(data.skills || []);
    setResumeText(file ? file.name : text.slice(0, 40));
    setLoading(false);
    setView("skills");
  }, []);

  return (
    <div style={{ display:"flex", minHeight:"100vh", fontFamily:"'DM Sans','Segoe UI',system-ui,sans-serif", background:"#F8FAFC" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
        * { box-sizing: border-box; }
        textarea:focus, select:focus { border-color: #4F7FFA !important; outline: none; }
        button:hover { opacity: 0.88; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 99px; }
      `}</style>
      <Sidebar active={view} setActive={setView} hasResume={!!resumeText} />
      <main style={{ flex:1, overflowY:"auto" }}>
        {view === "upload"    && <UploadView    onUpload={handleUpload} resumeText={resumeText} loading={loading} />}
        {view === "skills"    && resumeText && <SkillsView    skills={skills} />}
        {view === "roles"     && resumeText && <RolesView     skills={skills} selectedRole={selectedRole} setSelectedRole={setSelectedRole} />}
        {view === "gaps"      && resumeText && <GapsView      skills={skills} selectedRole={selectedRole} setSelectedRole={setSelectedRole} />}
        {view === "interview" && resumeText && <InterviewView skills={skills} selectedRole={selectedRole} />}
      </main>
    </div>
  );
}
