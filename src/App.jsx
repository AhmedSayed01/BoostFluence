import "./App.css";
import Bubbles from "./Components/Bubbles/Bubbles";
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Components/Home/Home";
// import Services from "./Components/Services/Services";
import Clients from "./Components/Clients/Clients";
import Us from "./Components/Us/Us";
import MissionAndVision from "./Components/MissionAndVision/MissionAndVision";
import Services2 from "./Components/Services2/Services2";
import Footer from "./Components/Footer/Footer";
// import Dots from "./assets/dots.png";

function App() {
  return (
    <div className="App ">
      <Bubbles />
      <div className="top-0 z-20 sticky shadow-md">
        <Navbar />
      </div>
      <div>
        <Home />
      </div>
      <div id="About" className="h-52" />
      <div>
        <Us />
      </div>
      <div>
        <Services2 />
      </div>
      <div>
        <MissionAndVision />
      </div>
      <div id="Clients" className="h-10" />
      <div>
        <Clients />
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
}

export default App;
