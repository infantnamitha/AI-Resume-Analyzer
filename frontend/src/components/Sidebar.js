import React from "react";
const NAV = [
  { id: "upload",     icon: "↑", label: "Upload Resume"  },
  { id: "skills",     icon: "◎", label: "Skill Analysis"  },
  { id: "roles",      icon: "◈", label: "Job Matches"     },
  { id: "gaps",       icon: "△", label: "Skill Gaps"      },
  { id: "interview",  icon: "✦", label: "Interview Prep"  },
];
export default function Sidebar({ active, setActive, hasResume }) {
  return (
    <aside style={{ width:220, minHeight:"100vh", background:"#0F172A", display:"flex", flexDirection:"column", flexShrink:0 }}>
      <div style={{ padding:"28px 24px 20px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
          <div style={{ width:32, height:32, borderRadius:8, background:"linear-gradient(135deg,#4F7FFA,#9B59FA)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, color:"#fff" }}>◈</div>
          <span style={{ color:"#fff", fontWeight:700, fontSize:15 }}>ResumeAI</span>
        </div>
        <p style={{ color:"#64748B", fontSize:11, margin:"8px 0 0" }}>AI-powered resume analysis</p>
      </div>
      <nav style={{ flex:1, padding:"0 12px" }}>
        {NAV.map(item => {
          const locked = item.id !== "upload" && !hasResume;
          const isActive = active === item.id;
          return (
            <button key={item.id} onClick={() => !locked && setActive(item.id)} style={{
              width:"100%", display:"flex", alignItems:"center", gap:10,
              padding:"10px 12px", borderRadius:8, border:"none",
              cursor: locked ? "not-allowed" : "pointer",
              background: isActive ? "#1E293B" : "transparent",
              color: locked ? "#334155" : isActive ? "#fff" : "#94A3B8",
              fontSize:13, fontWeight: isActive ? 600 : 400, marginBottom:2, textAlign:"left"
            }}>
              <span style={{ fontSize:14, width:18, textAlign:"center" }}>{item.icon}</span>
              {item.label}
              {locked && <span style={{ marginLeft:"auto", fontSize:10, color:"#475569" }}>🔒</span>}
            </button>
          );
        })}
      </nav>
      <div style={{ padding:"16px", margin:"12px", borderRadius:8, background:"#1E293B" }}>
        <p style={{ color:"#64748B", fontSize:10, margin:0, lineHeight:1.5 }}>
          Powered by<br /><span style={{ color:"#4F7FFA", fontWeight:600 }}>Claude Sonnet API</span>
        </p>
      </div>
    </aside>
  );
}
