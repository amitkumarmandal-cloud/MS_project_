const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 Fake Database (Array)
let deadlines = [
  { id: 1, title: "DBMS Assignment", date: "2025-01-05" },
  { id: 2, title: "AI Project", date: "2025-01-03" }
];

// 🔹 Test API
app.get("/", (req, res) => {
  res.send("Deadline Reminder Bot Backend Running ✅");
});

// 🔹 Get all deadlines
app.get("/api/deadlines", (req, res) => {
  res.json(deadlines);
});

// 🔹 Add new deadline
app.post("/api/deadlines", (req, res) => {
  const { title, date } = req.body;

  const newDeadline = {
    id: deadlines.length + 1,
    title,
    date
  };

  deadlines.push(newDeadline);
  res.json({
    message: "Deadline added successfully",
    data: newDeadline
  });
});

// 🔹 Get next deadline (for chatbot)
app.get("/api/next-deadline", (req, res) => {
  if (deadlines.length === 0) {
    return res.json({ message: "No deadlines found" });
  }

  res.json(deadlines[0]);
});

// 🔹 Start Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});
