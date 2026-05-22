const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const tasks = [
  {
    id: 1,
    title: "Prepare Node.js lab notes",
    status: "Open",
    priority: "High",
    assignee: "Ilias"
  },
  {
    id: 2,
    title: "Create ER diagram for TaskFlow",
    status: "In Progress",
    priority: "Medium",
    assignee: "Team Lead"
  },
  {
    id: 3,
    title: "Review responsive layout",
    status: "Done",
    priority: "Low",
    assignee: "Frontend Reviewer"
  }
];

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    app: "TaskFlow",
    timestamp: new Date().toISOString()
  });
});

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`TaskFlow server started on port ${PORT}`);
});
