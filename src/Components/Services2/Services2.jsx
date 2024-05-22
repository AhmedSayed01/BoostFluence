import React, { useEffect } from "react";
import "./Services2.css";
import circle from "../../assets/Circle.png";
import vector2 from "../../assets/Vector2.png";
import vector3 from "../../assets/Vector3.png";
import vector4 from "../../assets/Vector4.png";

const Services2 = () => {
  return (
    <div id="Services" className="mb-[162.6px]">
      <h1 className=" text-3xl sm:text-4xl md:text-5xl text-center mb-[73.3px] text-[var(--color-nav)] font-semibold">
        SERVICES
      </h1>
      <div className="Cards grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-5 text-center">
        <div className="Card relative h-60 flex items-center justify-center m-3 ">
          <img src={circle} className="absolute w-72" alt="" />
          <h1 className="text-2xl sm:text-3xl md:text-4xl text-center  text-white z-10 font-semibold">
            Web Development
          </h1>
        </div>
        <div className="Card relative h-60 flex items-center justify-center m-3 ">
          <img src={vector2} className="absolute w-52" alt="" />
          <h1 className="text-2xl sm:text-3xl md:text-4xl text-center  text-white z-10 font-semibold">
            Design
          </h1>
        </div>
        <div className="Card relative h-60 flex items-center justify-center m-3 ">
          <img src={vector3} className="absolute w-52" alt="" />
          <h1 className="text-2xl sm:text-3xl md:text-4xl text-center  text-white z-10 font-semibold">
            Branding
          </h1>
        </div>
        <div className="Card relative h-60 flex items-center justify-center m-3 ">
          <img src={vector4} className="absolute w-52" alt="" />
          <h1 className="text-2xl sm:text-3xl md:text-4xl text-center  text-white z-10 font-semibold">
            Social Media Marketing
          </h1>
        </div>
      </div>
      <br />
      <br />
      <div className="Cards grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-5 text-center">
        <div className="Card relative h-60 flex items-center justify-center m-3 ">
          <img src={vector4} className="absolute w-52" alt="" />
          <h1 className="text-2xl sm:text-3xl md:text-4xl text-center  text-white z-10 font-semibold">
            Content Creation
          </h1>
        </div>
        <div className="Card relative h-60 flex items-center justify-center m-3 ">
          <img src={vector3} className="absolute w-52" alt="" />
          <h1 className="text-2xl sm:text-3xl md:text-4xl text-center  text-white z-10 font-semibold">
            Media Buying
          </h1>
        </div>
        <div className="Card relative h-60 flex items-center justify-center m-3 ">
          <img src={vector2} className="absolute w-52" alt="" />
          <h1 className="text-2xl sm:text-3xl md:text-4xl text-center  text-white z-10 font-semibold">
            Media Design
          </h1>
        </div>
        <div className="Card relative h-60 flex items-center justify-center m-3 ">
          <img src={circle} className="absolute w-72" alt="" />
          <h1 className="text-2xl sm:text-3xl md:text-4xl text-center  text-white z-10 font-semibold">
            Media Production
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Services2;
