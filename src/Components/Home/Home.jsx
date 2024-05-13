import React from "react";
import "./Home.css";
// import Bubbles from "../Bubbles/Bubbles";
import Cube from "../../assets/cube2.png";
import { Typewriter } from "react-simple-typewriter";

const Home = () => {
  return (
    <div className="relative min-h-screen flex justify-center md:block">
      <div className="flex flex-col-reverse md:flex-row  justify-around items-center">
        <div className="flex flex-col justify-center text-center sm:text-start ">
          <h1 className="text-4xl lg:text-5xl text-white">Welcome to</h1>
          {/* <h3 className="text-6xl" style={{ color: "var(--color-nav)" }}>
            Boost Fluence
          </h3> */}

          <h1 className="text-6xl lg:text-[85px] text-[var(--color-nav)]">
            Boost Fluence
          </h1>

          <h1 className="text-4xl lg:text-5xl w-[100%] text-[#afafaf]">
            {/* Style will be inherited from the parent element */}
            <Typewriter
              words={[
                "Web Development",
                "Design & Branding",
                "Social Media Marketing",
                "Content Creation",
                "Media Buying",
                "Media Design",
                "Media Production",
              ]}
              //   loop={true}
              cursor
              loop={true}
              cursorStyle="_"
              typeSpeed={170}
              deleteSpeed={150}
              delaySpeed={1000}
            />
          </h1>
        </div>
        <div className="right-cubes opacity-5  md:opacity-30 lg:opacity-80 absolute left-[10%] right-[10%] sm:left-auto sm:right-auto overflow-hidden md:relative">
          <img src={Cube} className="right-cube w-60 ml-32" alt="cube1" />
          <img src={Cube} className="right-cube w-40 mt-[-50px]" alt="cube2" />
          <img
            src={Cube}
            className="right-cube w-52 ml-24 mt-[-25px]"
            alt="cube3"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
