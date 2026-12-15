import express from "express";
import cors from "cors";
// npm i --save-dev @types/cors

const port = process.env.PORT || 8000;

// Beskriver formen av ett objekt
interface Task {
  id: number,
  name: string,
  completed: boolean
}

const app = express();

app.use(express.json());

// Backend kommer nu att skicka med 
// header Access-Control-Allow-Origin till
// klinenten som förmodligen kommer se ut
// så här
// Access-Control-Allow-Origin: http://localhost:4000
// app.use(cors({
//     origin: '*'
// }));
const tasks: Task[] = [
  { id: 1, name: "Plugga React", completed: true },
  { id: 2, name: "Städa", completed: false },
  { id: 3, name: "Gå på bio", completed: true }
];


// GET http://localhost:3000/api/tasks
app.get("/api/tasks", (req, res) => {

  // Serialisera arrayn "tasks" till JSON (alltså en textsträng som är formaterad som JSON)
  res.json(tasks);
});


// GET http://localhost:3000/api/tasks/:id
app.get("/api/tasks/:id", (req, res) => {

  const id = Number(req.params.id);

  const task = tasks.find(x => x.id === id);

  if (!task) {
    res.sendStatus(404);
    return;
  }

  // Serialisera arrayn "tasks" till JSON (alltså en textsträng som är formaterad som JSON)
  res.json(task);
});

// GET http://localhost:3000/api/tasks
app.post("/api/tasks", (req, res) => {

  const {
    name
  } = req.body;

  const newTask = {
    id: tasks.length + 1,
    name,
    completed: false
  };

  tasks.push(newTask);

  // Serialisera arrayn "tasks" till JSON (alltså en textsträng som är formaterad som JSON)
  res.status(201).json(newTask);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
