import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";   // <--- Import Logo

export default function Navbar() {

  const user = localStorage.getItem("user");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    alert("Logged out successfully");
    navigate("/login");
  };

  return (
    <nav style={navBar}>

      {/* LEFT → Logo + Home */}
      <div style={leftSide}>
        <img src={logo} alt="Constitution Logo" style={logoStyle} />
        <Link to="/" style={homeLink}>Home</Link>
      </div>

      {/* MIDDLE MENUS — only when logged in */}
      {user && (
        <div style={menu}>
          <Link to="/rights" style={link}>Rights</Link>
          <Link to="/classes" style={link}>Classes</Link>
          <Link to="/quizzes" style={link}>Quizzes</Link>
          <Link to="/articles" style={link}>Articles</Link>
          <Link to="/contact" style={link}>Contact</Link>
        </div>
      )}

      {/* RIGHT — Login/Signup or Logout */}
      <div>
        {!user && <Link to="/login" style={authBtn}>Login</Link>}
        {!user && <Link to="/signup" style={authBtn}>Signup</Link>}
        {user && <button onClick={logout} style={logoutBtn}>Logout</button>}
      </div>

    </nav>
  );
}

/* ============== STYLES ============== */

const navBar={
  background:"#02254c",
  padding:"12px 25px",
  display:"flex",
  justifyContent:"space-between",
  alignItems:"center"
};

const leftSide = { display:"flex", alignItems:"center", gap:"10px" };

const logoStyle = {
  width:"40px",
  height:"40px",
  objectFit:"contain",
  borderRadius:"50%"
};

const homeLink={ color:"#fff", fontSize:"18px", textDecoration:"none", fontWeight:"700" };

const menu={ display:"flex", gap:"25px" };

const link={ color:"#fff", fontSize:"16px", textDecoration:"none" };

const authBtn={ marginLeft:"15px", color:"#fff", fontSize:"16px", textDecoration:"none" };

const logoutBtn={
  background:"red", padding:"6px 12px", color:"#fff", border:"none",
  borderRadius:"5px", cursor:"pointer", fontWeight:"600"
};
