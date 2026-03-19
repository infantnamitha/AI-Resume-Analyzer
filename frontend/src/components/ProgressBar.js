import React from "react";
export default function ProgressBar({ value, max, color = "#4F7FFA" }) {
  return (
    <div style={{ height:6, background:"#F3F4F6", borderRadius:99, overflow:"hidden" }}>
      <div style={{ height:"100%", width:`${Math.round((value/max)*100)}%`, background:color, borderRadius:99, transition:"width 0.6s" }} />
    </div>
  );
}
