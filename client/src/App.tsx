// @ts-nocheck
import Home from "./pages/Home";
import TaskDetails from "./pages/TaskDetails";

import { useEffect, useState } from 'react';
import './App.css';
import About from "./pages/About";
import { Link, NavLink, Route, Routes, useNavigate } from "react-router";
import NotFound from "./pages/NotFound";

// "Mountas"
// 1 - MOUNT (händer 1 gång under en kompontents livstid)
//    komponent läggs till i Reacts komponentträd och att dess tillhörande DOM-element tas bort från webbläsarens DOM.
// 2 - UPDATE (i samband med att state förändras, eller props förändras, etc. - finns flera olika anledningar)
// 3 - UNMOUNT (händer 1 gång under en kompontents livstid)
//    komponent tas bort från Reacts komponentträd och att dess tillhörande DOM-element tas bort från webbläsarens DOM.
function App() {

  // Hur kan jag få App att omrenderas?
  // Vi använder en state-variabel

  const navigate = useNavigate();

  console.log("Rendering <App>");

  return (
    <>
      <header>
        <h1>TODO</h1>
        <nav>
          <ul>
            <li><NavLink to="/">Hem</NavLink></li>
            <li><NavLink to="/about">Om oss</NavLink></li>
          </ul>
        </nav>
      
    <button onClick={() => { 
      navigate("/about");

    }}>Gå till om oss!</button>

      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/tasks/:id" element={<TaskDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App;