import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [counter, setcounter] = useState(0);

  const addValue = () => {
    if (counter >= 20) {
      setcounter(20);
    } else {
      setcounter(counter + 1);
    }
  };
  const subtractValue = () => {
    if (counter <= 0) {
      setcounter(0);
    } else {
      setcounter(counter - 1);
    }
  };
  return (
    <>
      <h1>hie</h1>
      <h2>Counter value : {counter}</h2>
      <button onClick={addValue}>Add value</button>
      <br></br>
      <button onClick={subtractValue}>Remove value</button>
    </>
  );
}

export default App;
