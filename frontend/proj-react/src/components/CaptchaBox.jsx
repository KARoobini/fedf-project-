import { useState } from "react";

export default function CaptchaBox({ value, setValue }) {

  const generate = () => Math.floor(10000 + Math.random()*90000).toString();

  const [captcha, setCaptcha] = useState(generate());

  const refreshCaptcha = () => setCaptcha(generate());

  return (
    <div style={{ marginTop:"12px" }}>
      <label style={{ fontWeight:"bold" }}>Captcha*</label>
      <div style={{ display:"flex" }}>
        
        {/* Input box */}
        <input
          type="text"
          placeholder="Enter Captcha"
          value={value}
          onChange={(e)=>setValue(e.target.value)}   /** FIXED --- Previously undefined **/
          style={{
            width:"50%", padding:"10px",
            border:"1px solid #bbb", borderRadius:"6px 0 0 6px"
          }}
        />

        {/* Captcha display */}
        <div style={{
          width:"50%", textAlign:"center",
          background:"#d2ffd2",
          border:"1px solid #8f8",
          fontSize:"22px", letterSpacing:"8px",
          fontWeight:"900", padding:"6px",
          borderRadius:"0 6px 6px 0"
        }}>
          {captcha}
        </div>

      </div>

      <button 
        onClick={refreshCaptcha}
        style={{ marginTop:"6px", background:"none", border:"none", color:"blue", cursor:"pointer" }}
      >
        ↻ Refresh
      </button>
    </div>
  );
}
