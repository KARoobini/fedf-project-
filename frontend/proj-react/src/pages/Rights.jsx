export default function Rights() {
  const rights = [
    {
      title: "Right to Equality (Article 14-18)",
      desc: "Ensures equality before law and prohibits discrimination based on religion, race, caste, gender or place of birth."
    },
    {
      title: "Right to Freedom (Article 19-22)",
      desc: "Includes freedom of speech, expression, assembly, movement, residence & profession."
    },
    {
      title: "Right Against Exploitation (Article 23-24)",
      desc: "Prohibits human trafficking, forced labour and child labour below 14 years."
    },
    {
      title: "Right to Freedom of Religion (Article 25-28)",
      desc: "Allows individuals to freely profess, practice and propagate religion."
    },
    {
      title: "Cultural & Educational Rights (Article 29-30)",
      desc: "Protects rights of minorities to conserve culture and establish educational institutions."
    },
    {
      title: "Right to Constitutional Remedies (Article 32)",
      desc: "Allows citizens to move Supreme Court/High Court for protection of Fundamental Rights."
    }
  ];

  return (
    <div style={container}>
      <h1>Fundamental Rights of an Indian Citizen 🇮🇳</h1>

      {rights.map((r,i)=>(
        <div key={i} style={rightBox}>
          <h3>{r.title}</h3>
          <p>{r.desc}</p>
        </div>
      ))}
    </div>
  );
}

const container = {
  textAlign:"center",
  padding:"30px"
};

const rightBox = {
  width:"650px",
  background:"#fff",
  padding:"18px",
  margin:"15px auto",
  borderRadius:"10px",
  boxShadow:"0 0 10px rgba(0,0,0,0.1)",
  textAlign:"left"
};
