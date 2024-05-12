import "./App.css";
import Bubbles from "./Components/Bubbles/Bubbles";
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Components/Home/Home";
import Services from "./Components/Services/Services";
import Clients from "./Components/Clients/Clients";
import Us from "./Components/Us/Us";
import MissionAndVision from "./Components/MissionAndVision/MissionAndVision";
// import Dots from "./assets/dots.png";

function App() {
  return (
    <div className="App ">
      <Bubbles />
      <div className="top-0 z-10 sticky shadow-md">
        <Navbar />
      </div>
      <div>
        <Home />
      </div>
      <div>
        <Us />
      </div>
      <div>
        <Services></Services>
      </div>
      <div>
        <MissionAndVision />
      </div>
      <div>
        <Clients />
      </div>
    </div>
  );
}

export default App;
