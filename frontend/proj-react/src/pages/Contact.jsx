import { useState } from "react";

export default function Contact() {

  const [form, setForm] = useState({name:"", email:"", issue:"", type:""});

  const handleChange=(e)=>{
    setForm({...form, [e.target.name]:e.target.value});
  };

  const handleSubmit=(e)=>{
    e.preventDefault();
    alert("Your problem has been submitted! Our team will respond soon.");
    console.log("User Query → ", form);
    setForm({name:"", email:"", issue:"", type:""});
  };

  return (
    <div style={box}>
      <h2>Contact Support</h2>
      <p>Facing issues or need help? Submit your concern 👇</p>

      <form style={{textAlign:"left"}} onSubmit={handleSubmit}>
        
        <label>Name:</label><br/>
        <input name="name" value={form.name} onChange={handleChange} style={input} required/><br/>

        <label>Email:</label><br/>
        <input type="email" name="email" value={form.email} onChange={handleChange} style={input} required/><br/>

        <label>Select Issue Type:</label><br/>
        <select name="type" value={form.type} onChange={handleChange} style={input} required>
          <option value="">Choose</option>
          <option value="App Issue">App Issue</option>
          <option value="Login Problem">Login Problem</option>
          <option value="Right Violation">Right Violation</option>
          <option value="General Query">General Query</option>
        </select><br/>

        <label>Your Issue:</label><br/>
        <textarea name="issue" value={form.issue} onChange={handleChange} style={textBox} required></textarea><br/>

        <button type="submit" style={btn}>Submit</button>
      </form>
    </div>
  );
}

// STYLE
const box = {width:"450px",margin:"50px auto",background:"#fff",
padding:"25px",borderRadius:"10px",textAlign:"center",
boxShadow:"0 0 10px rgba(0,0,0,0.1)"};

const input = {width:"100%",padding:"10px",margin:"6px 0 14px",
borderRadius:"6px",border:"1px solid #999"};

const textBox = {...input,height:"100px"};

const btn = {width:"100%",padding:"10px",background:"#1976D2",
color:"#fff",border:"none",borderRadius:"6px",marginTop:"10px"};
