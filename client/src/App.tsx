import { useState } from 'react';
import './App.css'
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import TaskList from './components/TaskList';



// Detta är en komponent i React. Komponenter är helt
// vanliga funktioner som retunrerar JSX (JavaScript XML).
function App() { // -> detta ger oss JSX-elementet <App />

  console.log("App rendering");

  // TODO: Hämta uppgifter (tasks) från backend och använd
  // dessa för att generera en lista dynamiskt.

  // Hur hämtar jag data från servern?
  // Hur genrerar jag en lista dynamiskt?
  // useState, useEffect
  // CORS vs proxy i Vite

  // GET http://localhost:8000/api/tasks

  // CORS
  // http://localhost:3000 (origin)

  // http  ://   localhost   :3000
  // http://     localhost   :8000 = inte från samma origin!

  // Hämta uppgifter från backend och skriver ut dessa i konsolen i webbläsarent

  // Array destructuring
  const [tasks, setTasks] = useState([]);
  const [loadCount, setLoadCount] = useState(0);

  async function loadTasks() {
    
    setLoadCount(loadCount + 1);
    
    const response = await fetch("/api/tasks");
    const data = await response.json();

    console.log(data);

    setTasks(data);
  }

  return (
    <>
      <h1>TODO</h1>
      <button onClick={loadTasks}>Ladda uppgifter</button>
      Antal gånger laddat: {loadCount}
      <TaskList tasks={tasks} heading="Mina uppgifter! =D" />
    </>
  )
}

export default App
