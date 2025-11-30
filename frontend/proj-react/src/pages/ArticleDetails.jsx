import { useParams, Link } from "react-router-dom";

export default function ArticleDetails() {
  const { id } = useParams();

  const articles = {
    1: {
      title: "Importance of the Preamble",
      content: `The Preamble of the Indian Constitution outlines the guiding principles, ideals, and the purpose of the Constitution.
It reflects the vision of justice, liberty, equality, and fraternity and acts as the guiding spirit of the Constitution.
It describes India as a Sovereign, Socialist, Secular, and Democratic Republic.
The Preamble was inspired by the American Constitution and was amended only once during the 42nd Constitutional Amendment (1976), adding the words Socialism, Secularism and Integrity.`,
    },
    2: {
      title: "Fundamental Rights Explained",
      content: `Fundamental Rights protect the basic liberties of Indian citizens.
They ensure equality, freedom of speech and expression, freedom of religion, and protection from exploitation.
There are 6 main Fundamental Rights today:
1. Right to Equality
2. Right to Freedom
3. Right Against Exploitation
4. Right to Freedom of Religion
5. Cultural and Educational Rights
6. Right to Constitutional Remedies (called the "Heart and Soul of the Constitution" by Dr. Ambedkar)
These rights act as a shield against misuse of power by the government.`,
    },
    3: {
      title: "Evolution of the Indian Constitution",
      content: `The Indian Constitution evolved through nearly 3 years of discussion (1946-1949) in the Constituent Assembly.
It is the longest written Constitution in the world, containing over 448 Articles.
It borrowed features from many global constitutions — including the US, UK, Ireland, Canada, Australia, and Japan.
Dr. B.R. Ambedkar played a major role in its drafting and is known as the 'Father of the Constitution of India'.
The Constitution came into effect on 26 January 1950, celebrated as Republic Day.`,
    },
    4: {
      title: "Directive Principles of State Policy",
      content: `The DPSPs serve as guidelines for the government while creating new laws and policies.
They aim to build a welfare state based on social and economic justice.
Some key goals of DPSPs include:
• Providing equal pay for equal work
• Promoting free legal aid
• Ensuring proper nutrition, health and education
• Protecting environment and wildlife
Although DPSPs are not legally enforceable, they are fundamental in the governance of the country.`,
    },
    5: {
      title: "Structure of Indian Parliament",
      content: `The Indian Parliament consists of 3 major components — Lok Sabha, Rajya Sabha, and the President.
Lok Sabha represents the citizens directly, while Rajya Sabha represents the states.
It holds the power to make laws, amend the Constitution, approve budgets, and monitor the government's functioning.
The Lok Sabha elects the Prime Minister, who heads the government.
Parliament acts as the backbone of Indian democracy ensuring accountability and transparency.`,
    },
    6: {
      title: "Emergency Provisions in India",
      content: `The Constitution empowers the President to declare an emergency to safeguard the nation in extreme situations.
There are three types of emergencies:
1. National Emergency (Article 352)
2. State Emergency / President’s Rule (Article 356)
3. Financial Emergency (Article 360)
During an emergency, certain Fundamental Rights can be restricted for national safety.
The most notable emergency in India was declared in 1975, lasting 21 months.`,
    },
    7: {
      title: "Amendment Procedure of Constitution",
      content: `The Constitution can be amended to meet the needs of changing society.
Article 368 explains the amendment process.
Some amendments require a simple majority, some a special majority, and others the consent of at least half the states.
To date, more than 105 amendments have been made.
Amendments help in balancing stability and flexibility while protecting the basic structure of the Constitution.`,
    },
  };

  const article = articles[id];

  if (!article) {
    return <h2 style={{ textAlign: "center" }}>Article not found</h2>;
  }

  return (
    <div style={detailsBox}>
      <h2>{article.title}</h2>
      <p style={{ fontSize: "18px", whiteSpace: "pre-line" }}>{article.content}</p>

      <Link to="/articles" style={backBtn}>
        ← Back to Articles
      </Link>
    </div>
  );
}

const detailsBox = {
  width: "650px",
  margin: "60px auto",
  backgroundColor: "#fff",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 0 12px rgba(0,0,0,0.15)",
  textAlign: "center",
};

const backBtn = {
  display: "inline-block",
  marginTop: "20px",
  textDecoration: "none",
  backgroundColor: "#1976D2",
  color: "white",
  padding: "10px 20px",
  borderRadius: "6px",
};
