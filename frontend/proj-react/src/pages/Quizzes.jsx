import { useState } from "react";

export default function Quizzes() {
  // login state inside quiz page
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (username.trim() === "admin" && password.trim() === "1234") {
      setIsLoggedIn(true);
    } else {
      alert("Invalid Quiz Login! Use admin / 1234");
    }
  };

  const quizzes = [
    {
      id: 1,
      question: "When was the Indian Constitution adopted?",
      options: ["1947", "1949", "1950", "1952"],
      answer: "1949",
    },
    {
      id: 2,
      question: "Who is known as the Father of the Indian Constitution?",
      options: ["Mahatma Gandhi", "Dr. B.R. Ambedkar", "Jawaharlal Nehru", "Sardar Patel"],
      answer: "Dr. B.R. Ambedkar",
    },
    {
      id: 3,
      question: "When did the Indian Constitution come into force?",
      options: ["26 January 1950", "15 August 1947", "26 January 1949", "1 March 1950"],
      answer: "26 January 1950",
    },
    {
      id: 4,
      question: "Which part of the Constitution deals with Fundamental Rights?",
      options: ["Part II", "Part III", "Part IV", "Part V"],
      answer: "Part III",
    },
    {
      id: 5,
      question: "How many schedules were originally in the Constitution?",
      options: ["7", "8", "10", "12"],
      answer: "8",
    },
  ];

  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [score, setScore] = useState(null);

  const handleOptionClick = (qid, option) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [qid]: option,
    }));
  };

  const handleSubmit = () => {
    let sc = 0;
    quizzes.forEach((q) => {
      if (selectedAnswers[q.id] === q.answer) sc++;
    });
    setScore(sc);
  };

  // QUIZ LOGIN SCREEN
  if (!isLoggedIn) {
    return (
      <div style={loginBox}>
        <h2>Quiz Login</h2>
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={inputStyle}
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />
        <button onClick={handleLogin} style={loginBtn}>
          Start Quiz
        </button>
      </div>
    );
  }

  // QUIZ SCREEN
  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Constitution Quiz</h2>

      {quizzes.map((quiz) => (
        <div key={quiz.id} style={quizBox}>
          <p>
            <strong>
              {quiz.id}. {quiz.question}
            </strong>
          </p>

          {quiz.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleOptionClick(quiz.id, opt)}
              style={{
                ...btnStyle,
                backgroundColor:
                  selectedAnswers[quiz.id] === opt ? "green" : "#1976D2",
              }}
            >
              {opt}
            </button>
          ))}
        </div>
      ))}

      <button style={submitBtn} onClick={handleSubmit}>
        Submit
      </button>

      {score !== null && (
        <div style={{ marginTop: "30px" }}>
          <h2>
            Your Score: {score} / {quizzes.length}
          </h2>

          <h3>Review Answers</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {quizzes.map((q) => (
              <li key={q.id} style={{ margin: "10px 0" }}>
                <b>{q.question}</b>
                <br />
                <span
                  style={{
                    color:
                      selectedAnswers[q.id] === q.answer ? "green" : "red",
                  }}
                >
                  Your answer: {selectedAnswers[q.id] || "Not answered"}
                </span>
                <br />
                Correct answer: <b>{q.answer}</b>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

const quizBox = {
  backgroundColor: "#fff",
  borderRadius: "10px",
  boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  margin: "20px auto",
  padding: "15px",
  width: "450px",
};

const btnStyle = {
  margin: "5px",
  padding: "10px 15px",
  border: "none",
  borderRadius: "6px",
  color: "white",
  cursor: "pointer",
  fontWeight: "bold",
  transition: "0.2s",
};

const submitBtn = {
  marginTop: "20px",
  padding: "12px 30px",
  backgroundColor: "#4CAF50",
  color: "white",
  border: "none",
  borderRadius: "6px",
  fontWeight: "bold",
  cursor: "pointer",
};

const loginBox = {
  width: "350px",
  margin: "80px auto",
  padding: "20px",
  textAlign: "center",
  borderRadius: "10px",
  backgroundColor: "#fff",
  boxShadow: "0 0 10px rgba(0,0,0,0.2)",
};

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "5px",
  border: "1px solid #aaa",
};

const loginBtn = {
  padding: "10px 20px",
  backgroundColor: "#1976D2",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
};
