import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={homeContainer}>
      <h1 style={heading}>
        Welcome to Constitution Awareness Portal{" "}
        <span style={{ fontSize: "45px" }}>🇮🇳</span>
      </h1>

      <p style={subtitle}>
        This portal helps citizens, learners, and experts explore and understand
        the core principles of the Indian Constitution through structured
        classes, interactive quizzes, and informative articles.
      </p>

      <h2 style={sectionTitle}>Explore Our Topics</h2>

      <div style={topicsGrid}>
        <Link to="/articles" style={boxStyle}>
          <h3>Citizen Rights</h3>
          <p>Know your rights & duties as an Indian citizen.</p>
        </Link>

        <Link to="/articles" style={boxStyle}>
          <h3>Fundamental Duties</h3>
          <p>Understand your moral responsibilities as a citizen.</p>
        </Link>

        <Link to="/articles" style={boxStyle}>
          <h3>Directive Principles</h3>
          <p>Learn how the state ensures welfare & justice for all.</p>
        </Link>

        <Link to="/articles" style={boxStyle}>
          <h3>Constitutional Values</h3>
          <p>Explore Liberty, Equality, Justice & Fraternity.</p>
        </Link>
      </div>
    </div>
  );
}

const homeContainer = {
  textAlign: "center",
  padding: "50px 20px",
  minHeight: "100vh",
};

const heading = {
  fontSize: "36px",
  fontWeight: "700",
  color: "#222",
};

const subtitle = {
  maxWidth: "650px",
  fontSize: "17px",
  margin: "15px auto",
  lineHeight: "1.6",
  color: "#444",
};

const sectionTitle = {
  marginTop: "40px",
  fontSize: "28px",
  fontWeight: "600",
  color: "#222",
};

const topicsGrid = {
  display: "flex",
  justifyContent: "center",
  flexWrap: "wrap",
  gap: "25px",
  marginTop: "30px",
};

const boxStyle = {
  width: "260px",
  padding: "20px",
  backgroundColor: "#fff",
  borderRadius: "12px",
  textDecoration: "none",
  color: "#222",
  boxShadow: "0 0 12px rgba(0,0,0,0.1)",
  transition: "0.3s",
  fontSize: "16px",
  cursor: "pointer",
};
