import React from "react";
import ProgressBar from "../components/ProgressBar";
import { JOB_ROLES } from "../utils/skills";
export default function RolesView({ skills, selectedRole, setSelectedRole }) {
  return (
    <div style={{ padding:"40px 32px", maxWidth:900 }}>
      <h1 style={{ fontSize:28, fontWeight:800, color:"#0F172A", margin:"0 0 6px" }}>Job Role Matches</h1>
      <p style={{ color:"#64748B", fontSize:14, margin:"0 0 32px" }}>How your skills stack up against popular roles.</p>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16 }}>
        {Object.entries(JOB_ROLES).map(([role,data]) => {
          const matched = data.required.filter(s => skills.includes(s));
          const pct = Math.round((matched.length/data.required.length)*100);
          const isSelected = selectedRole === role;
          return (
            <div key={role} onClick={()=>setSelectedRole(role)} style={{ background:isSelected?data.bg:"#fff", border:`2px solid ${isSelected?data.color:"#E2E8F0"}`, borderRadius:14, padding:"20px", cursor:"pointer", transition:"all 0.2s" }}>
              <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:14 }}>
                <div>
                  <div style={{ width:36, height:36, borderRadius:9, background:data.bg, color:data.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, marginBottom:8 }}>{data.icon}</div>
                  <p style={{ margin:0, fontWeight:700, color:"#1E293B", fontSize:15 }}>{role}</p>
                  <p style={{ margin:"2px 0 0", fontSize:12, color:"#94A3B8" }}>{matched.length}/{data.required.length} matched</p>
                </div>
                <div style={{ fontSize:22, fontWeight:800, color:pct>=70?"#15803D":pct>=40?"#92400E":"#9F1239" }}>{pct}%</div>
              </div>
              <ProgressBar value={matched.length} max={data.required.length} color={data.color} />
              <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginTop:12 }}>
                {matched.slice(0,4).map(s=><span key={s} style={{ padding:"2px 8px", borderRadius:99, fontSize:11, background:data.bg, color:data.text, fontWeight:500 }}>{s}</span>)}
                {matched.length>4 && <span style={{ fontSize:11, color:"#94A3B8", padding:"2px 4px" }}>+{matched.length-4} more</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
