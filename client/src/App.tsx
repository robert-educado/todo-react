import './App.css'
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Detta är en komponent i React. Komponenter är helt
// vanliga funktioner som retunrerar JSX (JavaScript XML).
function App() { // -> detta ger oss JSX-elementet <App />

  // TODO: Hämta uppgifter (tasks) från backend och använd
  // dessa för att generera en lista dynamiskt.

  // Hur hämtar jag data från servern?
  // Hur genrerar jag en lista dynamiskt?
  // useState, useEffect
  // CORS vs proxy i Vite

  // Hämta uppgifter från backend och skriver ut dessa i konsolen i webbläsarent
  fetch("/api/tasks")
    .then(resp => resp.json())
    .then(data => console.log(data));

  return (
    <ul>
      <li>Städa</li>
      <li>Plugga React</li>
      <li>Betala räkningar</li>
    </ul>
  )
}

export default App
