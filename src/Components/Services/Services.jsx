// import React, { useEffect, useState } from "react";
// import "./Services.css";
// import circle from "../../assets/Circle.png";
// import vector2 from "../../assets/Vector2.png";
// import vector3 from "../../assets/Vector3.png";
// import vector4 from "../../assets/Vector4.png";

// const Services = () => {
//   useEffect(() => {
//     const handleScroll = () => {
//       const scrollValue = window.scrollY;
//       const shapeImage1 = document.querySelectorAll(".circleImage1");
//       shapeImage1.forEach((shape1) => {
//         shape1.style.transform = `translateX(calc(${scrollValue}px - 1460px)) rotate(${scrollValue}deg)`;
//       });
//       const shapeImage2 = document.querySelectorAll(".circleImage2");
//       shapeImage2.forEach((shape2) => {
//         shape2.style.transform = `translateX(calc(${scrollValue}px - 1460px))`;
//       });
//       const shapeImage3 = document.querySelectorAll(".circleImage3");
//       shapeImage3.forEach((shape3) => {
//         shape3.style.transform = `translateX(calc(${scrollValue}px - 1460px)) rotate(${scrollValue}deg)`;
//       });

//       const shapeImage4 = document.querySelectorAll(".circleImage4");
//       shapeImage4.forEach((shape4) => {
//         shape4.style.transform = `translateX(calc(${scrollValue}px - 1460px))`;
//       });
//     };
//     window.addEventListener("scroll", handleScroll);

//     window.onscroll = () => {
//       if (window.scrollY >= 1100 && window.scrollY <= 1700) {
//         const card = document.querySelectorAll(".Card");
//         card.forEach((card) => {
//           card.style.background = "var(--color-nav)";
//           card.style.opacity = "0.7";
//         });
//         const cardH1 = document.querySelectorAll(".Card h1");
//         cardH1.forEach((cardH1) => {
//           cardH1.style.opacity = "1";
//         });
//       } else {
//         const card = document.querySelectorAll(".Card");
//         card.forEach((card) => {
//           card.style.background = "transparent";
//         });
//         const cardH1 = document.querySelectorAll(".Card h1");
//         cardH1.forEach((cardH1) => {
//           cardH1.style.opacity = "0";
//         });
//       }
//     };

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);
//   return (
//     <div id="Services" className="Services mb-[106.6px] w-3/4 m-auto">
//       <h1 className="text-3xl sm:text-4xl md:text-5xl text-center mb-[53.3px] text-[var(--color-nav)] font-semibold">
//         OUR SERVICES
//       </h1>
//       <div className="Cards-Container relative overflow-hidden mx-4">
//         <img
//           src={circle}
//           className="circleImage circleImage1 z-[-1] w-64 absolute left-[0rem] sm:left-[-20%] lg:left-0 top-[25%] "
//           alt=""
//         />
//         <img
//           src={vector2}
//           className="circleImage circleImage2 z-[-1] w-48 absolute left-[-20rem] sm:left-[50%] lg:left-[27%] top-[30%] sm:top-[14%] md:top-[35%]"
//           alt=""
//         />
//         <img
//           src={vector3}
//           className="circleImage circleImage3 z-[-1] w-52 absolute left-[-40rem] sm:left-[-20%] lg:left-[51.5%] top-[53%] md:top-[55%] lg:top-[25%]"
//           alt=""
//         />
//         <img
//           src={vector4}
//           className="circleImage circleImage4 z-[-1] w-52 absolute left-[-60rem] sm:left-[50%] lg:left-[77%] top-[76%] sm:top-[53%] md:top-[55%] lg:top-[30%] "
//           alt=""
//         />
//         <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4">
//           <div className="Card mb-4 lg:mb-0 mx-0 sm:me-2 lg:m-3 lg:ml-0 h-60">
//             <h1>Web Development</h1>
//           </div>
//           <div className="Card mb-4 lg:mb-0 mx-0 sm:ms-2 lg:m-3  h-60 lg:mt-5">
//             <h1>Design</h1>
//           </div>
//           <div className="Card mb-4 lg:mb-0 mx-0 sm:me-2 lg:m-3  h-60 ">
//             <h1>Branding</h1>
//           </div>
//           <div className="Card mb-4 lg:mb-0 mx-0 sm:ms-2 lg:m-3 lg:mr-0 h-60 lg:mt-5">
//             <h1>Social Media Marketing</h1>
//           </div>
//         </div>
//       </div>
//       <div className="Cards-Container relative overflow-hidden  w-[-webkit-fill-available]  mx-4">
//         <img
//           src={circle}
//           className="circleImage circleImage1 z-[-1] w-64 absolute left-[0rem] sm:left-[-20%] lg:left-0 top-[10%] "
//           alt=""
//         />
//         <img
//           src={vector2}
//           className="circleImage circleImage2 z-[-1] w-48 absolute left-[-20rem] sm:left-[50%] lg:left-[27%] top-[30%] sm:top-[14%] md:top-[20%]"
//           alt=""
//         />
//         <img
//           src={vector3}
//           className="circleImage circleImage3 z-[-1] w-52 absolute left-[-40rem] sm:left-[-20%] lg:left-[51.5%] top-[53%] md:top-[55%] lg:top-[13%] "
//           alt=""
//         />
//         <img
//           src={vector4}
//           className="circleImage circleImage4 z-[-1] w-52 absolute left-[-60rem] sm:left-[50%] lg:left-[77%] top-[76%] sm:top-[53%] md:top-[55%] lg:top-[20%] "
//           alt=""
//         />
//         <div className=" mb-20 grid sm:grid-cols-2 lg:grid-cols-4 ">
//           <div className="Card mb-4 lg:mb-0 mx-0 sm:me-2 lg:m-3 lg:ml-0 h-60">
//             <h1>Marketing</h1>
//           </div>
//           <div className="Card mb-4 lg:mb-0 mx-0 sm:ms-2 lg:m-3  h-60 lg:mt-5">
//             <h1>Development</h1>
//           </div>
//           <div className="Card mb-4 lg:mb-0 mx-0 sm:me-2 lg:m-3  h-60 ">
//             <h1>Design</h1>
//           </div>
//           <div className="Card mb-4 lg:mb-0 mx-0 sm:ms-2 lg:m-3 lg:mr-0 h-60 lg:mt-5">
//             <h1>Production</h1>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Services;
