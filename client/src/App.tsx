// @ts-nocheck

import { useState } from 'react';
import './App.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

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