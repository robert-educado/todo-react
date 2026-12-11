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

  const [updateTaskCount, setUpdateTaskCount] = useState(0);

  const [test, setTest] = useState(0);


  function addTask(task) { 
    
    // Skicka uppgiften till backend - om backend
    // svarar med 201, lägg till nya uppgiften till
    // listan för att "synka" tillståndet i webbläsaren med
    // tillståndet på backend

    // task kommer från TaskForm - vad gör vi nu?
    const newTask = { name: task.name };

    fetch("/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newTask)
    }).then(resp => {

      if (resp.status != 201) {
        throw new Error();
      }

      return resp.json(); // returnera Promise

    }).then(createdTask => {
      setTaskList([...taskList, createdTask]);
    }).catch(error => {

    })
  }

  // useEffect
  // Alt 1: mount + update
  // Alt 2: mount
  // Alt 3: mount + update av specifikt state
  // Alt 4: ovan + vid unmount

  // Variant 1: anropa vid mount
  // useEffect kommer anropa en callback-funktion (vår "effekt")
  useEffect(() => {

    console.log("Hämtar data från backend...");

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
    
  }, [updateTaskCount]);



  // Returnera JSX (JavaScript XML)
  return (
    <>
      <h1>TODO</h1>
      <button onClick={function () {
        setUpdateTaskCount(updateTaskCount + 1);
      }}>Uppdatera</button>
      <button onClick={function () {
        setTest(test + 1);
      }}>Test</button>
      <TaskForm addTask={addTask}/>
      <TaskList tasks={taskList} />
    </>
  )
}

export default App;