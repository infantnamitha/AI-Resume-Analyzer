import React, { useState } from "react";
import Spinner from "../components/Spinner";
import { generateQuestions, getFeedback } from "../utils/api";
import { JOB_ROLES } from "../utils/skills";

const DIFF_COLOR = {
  Easy:   { bg:"#F0FDF4", c:"#166534" },
  Medium: { bg:"#FFFBEB", c:"#92400E" },
  Hard:   { bg:"#FFF1F2", c:"#9F1239" },
};

export default function InterviewView({ skills, selectedRole }) {
  const [questions, setQuestions]   = useState([]);
  const [loading, setLoading]       = useState(false);
  const [activeRole, setActiveRole] = useState(selectedRole || "Frontend Developer");
  const [answers, setAnswers]       = useState({});
  const [feedback, setFeedback]     = useState({});
  const [loadingFb, setLoadingFb]   = useState({});

  const generate = async () => {
    setLoading(true); setQuestions([]); setAnswers({}); setFeedback({});
    const data = await generateQuestions(activeRole);
    setQuestions(data.questions || []);
    setLoading(false);
  };

  const handleFeedback = async (i, q) => {
    setLoadingFb(p => ({ ...p, [i]: true }));
    const data = await getFeedback(q.question, answers[i], activeRole);
    setFeedback(p => ({ ...p, [i]: data.feedback }));
    setLoadingFb(p => ({ ...p, [i]: false }));
  };

  return (
    <div style={{ padding:"40px 32px", maxWidth:760 }}>
      <h1 style={{ fontSize:28, fontWeight:800, color:"#0F172A", margin:"0 0 6px" }}>Interview Preparation</h1>
      <p style={{ color:"#64748B", fontSize:14, margin:"0 0 24px" }}>Generate AI-powered questions tailored to your skills.</p>

      <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:28, flexWrap:"wrap" }}>
        <select value={activeRole} onChange={e => setActiveRole(e.target.value)}
          style={{ padding:"10px 16px", borderRadius:9, border:"1.5px solid #E2E8F0", fontSize:13, color:"#1E293B", background:"#fff", fontFamily:"inherit" }}>
          {Object.keys(JOB_ROLES).map(r => <option key={r}>{r}</option>)}
        </select>
        <button onClick={generate} disabled={loading}
          style={{ padding:"10px 22px", borderRadius:9, background:"#4F7FFA", color:"#fff", fontWeight:600, fontSize:13, border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:8 }}>
          {loading ? <><Spinner /> Generating...</> : "✦ Generate Questions"}
        </button>
      </div>

      {questions.length === 0 && !loading && (
        <div style={{ textAlign:"center", padding:"60px 32px", background:"#F8FAFC", borderRadius:16, border:"1px dashed #CBD5E1" }}>
          <div style={{ fontSize:40, marginBottom:12 }}>✦</div>
          <p style={{ fontWeight:600, color:"#475569", margin:"0 0 4px" }}>No questions yet</p>
          <p style={{ color:"#94A3B8", fontSize:13, margin:0 }}>Select a role and click Generate to start</p>
        </div>
      )}

      {questions.length > 0 && (
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          {questions.map((q, i) => {
            const dc = DIFF_COLOR[q.difficulty] || DIFF_COLOR.Easy;
            return (
              <div key={i} style={{ background:"#fff", border:"1px solid #E2E8F0", borderRadius:14, padding:"20px" }}>
                <div style={{ display:"flex", gap:8, marginBottom:12, flexWrap:"wrap", alignItems:"center" }}>
                  <span style={{ padding:"2px 8px", borderRadius:99, fontSize:11, background:dc.bg, color:dc.c, fontWeight:600 }}>{q.difficulty}</span>
                  <span style={{ padding:"2px 8px", borderRadius:99, fontSize:11, background:"#F1F5F9", color:"#475569" }}>{q.topic}</span>
                  <span style={{ marginLeft:"auto", fontSize:11, color:"#CBD5E1" }}>Q{i+1}</span>
                </div>
                <p style={{ margin:"0 0 14px", fontWeight:600, color:"#1E293B", fontSize:14, lineHeight:1.5 }}>{q.question}</p>
                <textarea
                  value={answers[i] || ""}
                  onChange={e => setAnswers(p => ({ ...p, [i]: e.target.value }))}
                  placeholder="Type your answer to get AI feedback..."
                  style={{ width:"100%", minHeight:80, padding:"10px 12px", borderRadius:8, border:"1.5px solid #E2E8F0", fontSize:13, lineHeight:1.5, resize:"vertical", fontFamily:"inherit", boxSizing:"border-box", background:"#F8FAFC" }}
                />
                {answers[i] && answers[i].length > 10 && (
                  <button onClick={() => handleFeedback(i, q)} disabled={loadingFb[i]}
                    style={{ marginTop:8, padding:"7px 16px", borderRadius:7, border:"1px solid #4F7FFA", background:"#EEF3FF", color:"#2A4FA8", fontSize:12, fontWeight:600, cursor:"pointer", display:"flex", alignItems:"center", gap:6 }}>
                    {loadingFb[i] ? <><Spinner /> Getting feedback...</> : "Get AI Feedback"}
                  </button>
                )}
                {feedback[i] && (
                  <div style={{ marginTop:12, padding:"12px 16px", borderRadius:8, background:"#F0F9FF", border:"1px solid #BAE6FD" }}>
                    <p style={{ margin:"0 0 4px", fontSize:11, fontWeight:600, color:"#0369A1" }}>AI FEEDBACK</p>
                    <p style={{ margin:0, fontSize:13, color:"#0C4A6E", lineHeight:1.6 }}>{feedback[i]}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
