import React from "react";
import ProgressBar from "../components/ProgressBar";
import { JOB_ROLES } from "../utils/skills";
export default function GapsView({ skills, selectedRole, setSelectedRole }) {
  const role = JOB_ROLES[selectedRole];
  const missing = role ? role.required.filter(s => !skills.includes(s)) : [];
  const matched = role ? role.required.filter(s => skills.includes(s)) : [];
  return (
    <div style={{ padding:"40px 32px", maxWidth:700 }}>
      <h1 style={{ fontSize:28, fontWeight:800, color:"#0F172A", margin:"0 0 6px" }}>Skill Gap Analysis</h1>
      <p style={{ color:"#64748B", fontSize:14, margin:"0 0 24px" }}>See exactly what to learn for your target role.</p>
      <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:32 }}>
        {Object.entries(JOB_ROLES).map(([r,d]) => (
          <button key={r} onClick={()=>setSelectedRole(r)} style={{ padding:"7px 14px", borderRadius:8, border:"1.5px solid", borderColor:selectedRole===r?d.color:"#E2E8F0", background:selectedRole===r?d.bg:"#fff", color:selectedRole===r?d.text:"#64748B", fontWeight:selectedRole===r?600:400, fontSize:12, cursor:"pointer" }}>
            {d.icon} {r}
          </button>
        ))}
      </div>
      {selectedRole && (
        <>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:24 }}>
            <div style={{ background:"#F0FDF4", border:"1px solid #BBF7D0", borderRadius:12, padding:"20px" }}>
              <p style={{ margin:"0 0 12px", fontWeight:700, color:"#15803D", fontSize:13 }}>✓ You have ({matched.length})</p>
              <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                {matched.map(s => <span key={s} style={{ padding:"3px 10px", borderRadius:99, fontSize:12, background:"#DCFCE7", color:"#166534", fontWeight:500 }}>{s}</span>)}
              </div>
            </div>
            <div style={{ background:"#FFF1F2", border:"1px solid #FECDD3", borderRadius:12, padding:"20px" }}>
              <p style={{ margin:"0 0 12px", fontWeight:700, color:"#BE123C", fontSize:13 }}>✗ You need ({missing.length})</p>
              <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                {missing.map(s => <span key={s} style={{ padding:"3px 10px", borderRadius:99, fontSize:12, background:"#FFE4E6", color:"#9F1239", fontWeight:500 }}>{s}</span>)}
              </div>
            </div>
          </div>
          <div style={{ background:"#F8FAFC", borderRadius:12, padding:"20px", border:"1px solid #E2E8F0" }}>
            <p style={{ margin:"0 0 10px", fontWeight:600, color:"#1E293B", fontSize:14 }}>Readiness for {selectedRole}</p>
            <ProgressBar value={matched.length} max={role.required.length} color={role.color} />
            <p style={{ margin:"8px 0 0", fontSize:12, color:"#64748B" }}>
              {Math.round((matched.length/role.required.length)*100)}% match —{" "}
              {missing.length===0 ? "You're ready to apply!" : `Focus on: ${missing.slice(0,3).join(", ")}`}
            </p>
          </div>
        </>
      )}
    </div>
  );
}
