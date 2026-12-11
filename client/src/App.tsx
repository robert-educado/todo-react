// @ts-nocheck

import { useEffect, useState } from 'react';
import './App.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

// "Mountas"
// 1 - MOUNT (händer 1 gång under en kompontents livstid)
//    komponent läggs till i Reacts komponentträd och att dess tillhörande DOM-element tas bort från webbläsarens DOM.
// 2 - UPDATE (i samband med att state förändras, eller props förändras, etc. - finns flera olika anledningar)
// 3 - UNMOUNT (händer 1 gång under en kompontents livstid)
//    komponent tas bort från Reacts komponentträd och att dess tillhörande DOM-element tas bort från webbläsarens DOM.
function App() {

  // Hur kan jag få App att omrenderas?
  // Vi använder en state-variabel

  console.log("Rendering <App>");

  // En vanlig variabel som React inte håller koll på - alltså om vi
  // ändrar på denna så uppdateras inte komponenten
  // const tasks = [];

  // Detta är samma variabel - fast nu en state-variable som React
  // håller koll på - om vi uppdaterar den mha dess setter-metod
  // komme react att omrendera komponenten - alltså DOM:en uppdateras
  const [taskList, setTaskList] = useState([]);

  function addTask(task) { 
      
    // task kommer från TaskForm - vad gör vi nu?
    const newTask = { id: taskList.length + 1, name: task.name };
    setTaskList([...taskList, newTask]);
  }

  // Variant 1: anropa vid mount
  // useEffect kommer anropa en callback-funktion (vår "effekt")
  useEffect(() => {

    // Hämta uppgifter från backen (asynkron operation)
    fetch("/api/tasks")
      // Anropa json() - den kommer att returnera
      // en ny promise som kommer att "resolvas" när
      // den har konverterat JSON till ett javascript objekt/array
      .then(resp => resp.json())
      .then(tasks => {
        console.log("Mottog data från backend");
        setTaskList(tasks);
      });
    
  }, []);

  // Returnera JSX (JavaScript XML)
  return (
    <>
      <h1>TODO</h1>
      <TaskForm addTask={addTask}/>
      <TaskList tasks={taskList} />
    </>
  )
}

export default App;