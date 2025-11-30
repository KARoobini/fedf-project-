// Classes.jsx
import { Link } from "react-router-dom";

export default function Classes() {
  const classes = [
    { id: 1, name: "Indian Constitution Basics" },
    { id: 2, name: "Fundamental Rights" },
    { id: 3, name: "Duties of a Citizen" },
    { id: "his", name: "History" }
  ];

  return (
    <div style={{textAlign:"center", marginTop:"40px"}}>
      <h2>Available Classes</h2>
      <ul style={{listStyle:"none", padding:0}}>
        {classes.map(c => (
          <li key={c.id} style={classBox}>
            <Link to={`/classes/${c.id}`} style={linkStyle}>{c.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const classBox = {
  margin:"10px auto", width:"350px", padding:"12px",
  background:"#fff", borderRadius:"10px",
  boxShadow:"0 0 8px rgba(0,0,0,0.1)", fontSize:"18px",
};
const linkStyle = { textDecoration:"none", color:"#000", fontWeight:"600" };
