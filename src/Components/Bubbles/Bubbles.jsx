import React from "react";
import "./Bubbles.css";

const Bubbles = () => {
  return (
    <div className="sticky left-0 top-0 w-full   z-1  pointer-events-none">
      <div className="bubbles_wrap absolute left-0 right-0 h-screen">
        <div className="bubble x1"></div>
        <div className="bubble x2"></div>
        <div className="bubble x3"></div>
        <div className="bubble x4"></div>
        <div className="bubble x5"></div>
        <div className="bubble x6"></div>
        <div className="bubble x7"></div>
        <div className="bubble x8"></div>
        <div className="bubble x9"></div>
        <div className="bubble x10"></div>
      </div>
    </div>
  );
};

export default Bubbles;
