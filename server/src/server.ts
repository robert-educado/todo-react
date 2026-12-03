import express from "express";

const port = process.env.PORT || 8000;

// Beskriver formen av ett objekt
interface Task {
  id: number,
  name: string,
  completed: boolean
}

const app = express();

// GET /api/tasks
app.get("/api/tasks", (req, res) => {

  const tasks: Task[] = [
    { id: 1, name: "Plugga React", completed: true },
    { id: 2, name: "Städa", completed: false },
    { id: 3, name: "Betala räkningar", completed: true }
  ];

  // Serialisera arrayn "tasks" till JSON (alltså en textsträng som är formaterad som JSON)
  res.json(tasks);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
