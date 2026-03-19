import React, { useState, useRef } from "react";
import Spinner from "../components/Spinner";
export default function UploadView({ onUpload, resumeText, loading }) {
  const [dragging, setDragging] = useState(false);
  const [manualText, setManualText] = useState("");
  const [mode, setMode] = useState("upload");
  const fileRef = useRef();
  const handleFile = (file) => { if (file) onUpload(file, null); };
  const handleDrop = (e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); };
  return (
    <div style={{ maxWidth:640, margin:"0 auto", padding:"40px 32px" }}>
      <h1 style={{ fontSize:28, fontWeight:800, color:"#0F172A", margin:"0 0 6px" }}>Upload Your Resume</h1>
      <p style={{ color:"#64748B", fontSize:14, margin:"0 0 32px" }}>Upload a file or paste resume text to begin analysis.</p>
      <div style={{ display:"flex", gap:8, marginBottom:24 }}>
        {["upload","paste"].map(m => (
          <button key={m} onClick={() => setMode(m)} style={{ padding:"8px 18px", borderRadius:8, border:"1.5px solid", borderColor:mode===m?"#4F7FFA":"#E2E8F0", background:mode===m?"#EEF3FF":"#fff", color:mode===m?"#2A4FA8":"#64748B", fontWeight:mode===m?600:400, fontSize:13, cursor:"pointer" }}>
            {m==="upload" ? "↑ Upload File" : "✎ Paste Text"}
          </button>
        ))}
      </div>
      {mode==="upload" ? (
        <div onDragOver={e=>{e.preventDefault();setDragging(true);}} onDragLeave={()=>setDragging(false)} onDrop={handleDrop} onClick={()=>fileRef.current.click()}
          style={{ border:`2px dashed ${dragging?"#4F7FFA":"#CBD5E1"}`, borderRadius:16, padding:"60px 32px", textAlign:"center", background:dragging?"#EEF3FF":"#F8FAFC", cursor:"pointer" }}>
          <div style={{ fontSize:40, marginBottom:12 }}>📄</div>
          <p style={{ fontWeight:600, color:"#1E293B", margin:"0 0 4px" }}>Drop your resume here</p>
          <p style={{ color:"#94A3B8", fontSize:13, margin:0 }}>PDF, TXT, DOC — or click to browse</p>
          <input ref={fileRef} type="file" accept=".pdf,.txt,.doc" style={{ display:"none" }} onChange={e=>handleFile(e.target.files[0])} />
        </div>
      ) : (
        <div>
          <textarea value={manualText} onChange={e=>setManualText(e.target.value)} placeholder="Paste resume text here..."
            style={{ width:"100%", height:240, padding:"16px", borderRadius:12, border:"1.5px solid #E2E8F0", fontSize:13, lineHeight:1.6, resize:"vertical", fontFamily:"inherit", boxSizing:"border-box", background:"#F8FAFC" }} />
          <button onClick={()=>manualText.trim()&&onUpload(null,manualText)} disabled={!manualText.trim()||loading}
            style={{ marginTop:12, padding:"12px 28px", borderRadius:10, background:"#4F7FFA", color:"#fff", fontWeight:600, fontSize:14, border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:8 }}>
            {loading ? <><Spinner /> Analyzing...</> : "Analyze Resume →"}
          </button>
        </div>
      )}
      {resumeText && (
        <div style={{ marginTop:24, padding:"16px 20px", borderRadius:12, background:"#F0FDF4", border:"1px solid #BBF7D0" }}>
          <p style={{ margin:0, color:"#15803D", fontWeight:600, fontSize:13 }}>✓ Resume loaded successfully</p>
        </div>
      )}
    </div>
  );
}
