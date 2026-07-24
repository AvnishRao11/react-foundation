import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Card from "./components/Card";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1 className="text-4xl p-3 font-bold underline mb-5">hello</h1>
      <Card sbzi="bhindi" pasta="whitesauce" />
      <Card />
    </>
  );
}

export default App;
