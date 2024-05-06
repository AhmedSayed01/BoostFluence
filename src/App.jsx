import { useState } from "react";
import "./App.css";
import circle from "./assets/Circle.png";
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Components/Home/Home";
import Services from "./Components/Services/Services";
// import Dots from "./assets/dots.png";

function App() {
  return (
    <div className="App ">
      <div className="top-0 z-10 sticky shadow-md">
        <Navbar />
      </div>
      <div>
        <Home />
      </div>
      <div>
        <Services></Services>
      </div>
    </div>
  );
}

export default App;
