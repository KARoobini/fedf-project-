import { Link } from "react-router-dom";

export default function Articles() {
  const articles = [
    { id: 1, title: "Importance of the Preamble", author: "Dr. Sharma" },
    { id: 2, title: "Fundamental Rights Explained", author: "Prof. Mehta" },
    { id: 3, title: "Evolution of the Indian Constitution", author: "Justice Rao" },
    { id: 4, title: "Directive Principles of State Policy", author: "Dr. Iyer" },
    { id: 5, title: "Structure of Indian Parliament", author: "Prof. Kulkarni" },
    { id: 6, title: "Emergency Provisions in India", author: "Dr. Verma" },
    { id: 7, title: "Amendment Procedure of Constitution", author: "Dr. Sen" },
  ];

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Articles on Indian Constitution</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {articles.map((a) => (
          <li key={a.id} style={listStyle}>
            <Link
              to={`/articles/${a.id}`}
              style={{ textDecoration: "none", color: "#333" }}
            >
              <strong>{a.title}</strong>
              <br />
              <small>by {a.author}</small>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const listStyle = {
  backgroundColor: "#fff",
  margin: "15px auto",
  padding: "15px",
  borderRadius: "10px",
  width: "400px",
  boxShadow: "0 0 8px rgba(0,0,0,0.1)",
};
