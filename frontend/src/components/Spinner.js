import React from "react";
export default function Spinner() {
  return <span style={{ display:"inline-block", width:16, height:16, border:"2px solid #E5E7EB", borderTopColor:"#4F7FFA", borderRadius:"50%", animation:"spin 0.7s linear infinite" }} />;
}
