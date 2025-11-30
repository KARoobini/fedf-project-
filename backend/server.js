const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

// ---------------- MONGODB CONNECTION ----------------
mongoose.connect("mongodb://127.0.0.1:27017/constitutionApp")
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log("❌ MongoDB Error:", err));

// ---------------- USER MODEL ----------------
const User = mongoose.model("User", new mongoose.Schema({
  email: String,
  password: String,
  role: String
}));

// ---------------- SIGNUP API (POST) ----------------
app.post("/signup", async (req, res) => {
  const { email, password, role } = req.body;

  // prevent duplicate signup
  const exists = await User.findOne({ email });
  if (exists) return res.send("User Already Registered!");

  await User.create({ email, password, role });
  res.send("Signup Successful & Stored in DB!");  // your line included
});

// ---------------- LOGIN API (POST) ----------------
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });
  if (user) res.send("Login Successful!");  // your line included
  else res.send("Login Failed!");
});


// ---------------- DUMMY DATA APIs (still available) ----------------
const classes = [
  { id: 1, name: "Indian Constitution Basics" },
  { id: 2, name: "Fundamental Rights" },
  { id: 3, name: "Duties of a Citizen" }
];

const quizzes = [
  { id: 1, title: "Quiz on Indian Constitution", questions: 10 },
  { id: 2, title: "Fundamental Rights Quiz", questions: 8 }
];

const articles = [
  { id: 1, title: "Role of Citizens in Democracy", content: "Citizens play a key role in maintaining democracy..." },
  { id: 2, title: "Fundamental Duties Explained", content: "The Constitution outlines moral obligations of citizens..." }
];

app.get("/api/classes", (req, res) => res.json(classes));
app.get("/api/quizzes", (req, res) => res.json(quizzes));
app.get("/api/articles", (req, res) => res.json(articles));

app.get("/", (req,res)=>res.send("Backend Running Successfully ✔"));

// ---------------- SERVER START ----------------
app.listen(5000, ()=>console.log("🚀 Server Running on port 5000"));
