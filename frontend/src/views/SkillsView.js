import React from "react";
import ProgressBar from "../components/ProgressBar";
const CATEGORIES = {
  "Languages":      ["Python","JavaScript","TypeScript","Java","C++"],
  "Frameworks":     ["React","Node.js","Django","Flask","Spring Boot","TensorFlow","PyTorch"],
  "Databases":      ["SQL","MongoDB","PostgreSQL","Redis"],
  "DevOps & Cloud": ["Docker","Kubernetes","AWS","Terraform","CI/CD","Linux"],
  "Data & ML":      ["Machine Learning","NumPy","Pandas","Scikit-learn","Statistics","Data Visualization"],
  "Web":            ["HTML","CSS","REST APIs","GraphQL","Responsive Design","Authentication"],
  "Tools":          ["Git","Testing","Shell Scripting","Monitoring","Agile"],
};
export default function SkillsView({ skills }) {
  return (
    <div style={{ padding:"40px 32px", maxWidth:900 }}>
      <h1 style={{ fontSize:28, fontWeight:800, color:"#0F172A", margin:"0 0 6px" }}>Extracted Skills</h1>
      <p style={{ color:"#64748B", fontSize:14, margin:"0 0 32px" }}>{skills.length} skills detected from your resume.</p>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16, marginBottom:32 }}>
        {[{label:"Skills Found",value:skills.length,color:"#4F7FFA"},{label:"Categories",value:Object.keys(CATEGORIES).length,color:"#22C9A0"},{label:"Profile Score",value:`${Math.min(100,Math.round(skills.length*8))}%`,color:"#A855F7"}].map(c=>(
          <div key={c.label} style={{ background:"#F8FAFC", borderRadius:12, padding:"20px", border:"1px solid #E2E8F0" }}>
            <p style={{ margin:"0 0 4px", color:"#94A3B8", fontSize:11, fontWeight:500, textTransform:"uppercase", letterSpacing:"0.5px" }}>{c.label}</p>
            <p style={{ margin:0, fontSize:28, fontWeight:800, color:c.color }}>{c.value}</p>
          </div>
        ))}
      </div>
      {Object.entries(CATEGORIES).map(([cat,catSkills]) => {
        const found = catSkills.filter(s => skills.includes(s));
        if (!found.length) return null;
        return (
          <div key={cat} style={{ marginBottom:24 }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
              <h3 style={{ margin:0, fontSize:13, fontWeight:600, color:"#475569", textTransform:"uppercase", letterSpacing:"0.5px" }}>{cat}</h3>
              <span style={{ fontSize:11, color:"#94A3B8" }}>{found.length}/{catSkills.length}</span>
            </div>
            <ProgressBar value={found.length} max={catSkills.length} />
            <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginTop:10 }}>
              {catSkills.map(s => {
                const has = skills.includes(s);
                return <span key={s} style={{ padding:"4px 12px", borderRadius:99, fontSize:12, fontWeight:500, background:has?"#EEF3FF":"#F8FAFC", color:has?"#2A4FA8":"#CBD5E1", border:`1px solid ${has?"#4F7FFA33":"#E2E8F0"}` }}>{s}</span>;
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
