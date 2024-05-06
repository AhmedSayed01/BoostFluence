import React, { useEffect, useState } from "react";
import "./Services.css";
import circle from "../../assets/Circle.png";
import vector2 from "../../assets/Vector2.png";
import vector3 from "../../assets/Vector3.png";
import vector4 from "../../assets/Vector4.png";

const Services = () => {
  useEffect(() => {
    const handleScroll = () => {
      const scrollValue = window.scrollY;
      //   const circleImages = document.querySelectorAll(".circleImage");
      //   circleImages.forEach((circleImage) => {
      //     circleImage.style.transform = ``;
      //   });
      const circleImage1 = document.querySelector(".circleImage1");
      circleImage1.style.transform = `translateX(calc(${scrollValue}px - 675px)) rotate(${scrollValue}deg)`;
      const circleImage2 = document.querySelector(".circleImage2");
      circleImage2.style.transform = `translateX(calc(${scrollValue}px - 675px))`;
      const circleImage3 = document.querySelector(".circleImage3");
      circleImage3.style.transform = `translateX(calc(${scrollValue}px - 675px)) rotate(${scrollValue}deg)`;
      const circleImage4 = document.querySelector(".circleImage4");
      circleImage4.style.transform = `translateX(calc(${scrollValue}px - 675px))`;
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <div id="Services" className="Services">
      <h1 className="text-4xl sm:text-5xl md:text-6xl text-center mb-20 text-[var(--color-nav)] font-semibold">
        OUR SERVICES
      </h1>
      <div className="Cards-Container relative overflow-hidden mx-4">
        {/* <div className="overflow-hidden z-[-1]"> */}
        <img
          src={circle}
          className="circleImage circleImage1 z-[-1] w-64 absolute left-[0rem] sm:left-[-20%] lg:left-0 top-28 "
          alt=""
        />
        <img
          src={vector2}
          className="circleImage circleImage2 z-[-1] w-48 absolute left-[-20rem] sm:left-[50%] lg:left-[27%] top-[30%] sm:top-[14%] md:top-[9rem]"
          alt=""
        />
        <img
          src={vector3}
          className="circleImage circleImage3 z-[-1] w-52 absolute left-[-40rem] sm:left-[-20%] lg:left-[51.5%] top-[53%] md:top-[55%] lg:top-[6.2rem] "
          alt=""
        />
        <img
          src={vector4}
          className="circleImage circleImage4 z-[-1] w-52 absolute left-[-60rem] sm:left-[50%] lg:left-[77%] top-[76%] sm:top-[53%] md:top-[55%] lg:top-[7rem] "
          alt=""
        />
        {/* </div> */}
        <div className="my-10 grid sm:grid-cols-2 lg:grid-cols-4 mb-20">
          <div className="Card mb-4 lg:mb-0 mx-0 sm:me-2 lg:mx-0 h-80">
            <h1>Marketing</h1>
            {/* <p>Our marketing services will help you to grow your business.</p> */}
          </div>
          <div className="Card mb-4 lg:mb-0 mx-0 sm:ms-2 lg:mx-0 h-80 lg:mt-5">
            <h1>Development</h1>
            {/* <p>
            Our development services will help you to develop your business.
          </p> */}
          </div>
          <div className="Card mb-4 lg:mb-0 mx-0 sm:me-2 lg:mx-0 h-80 ">
            <h1>Design</h1>
            {/* <p>Our design services will help you to design your business.</p> */}
          </div>
          <div className="Card mb-4 lg:mb-0 mx-0 sm:ms-2 lg:mx-0 h-80 lg:mt-5">
            <h1>Production</h1>
            {/* <p>Our production services will help you to produce your business.</p> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
