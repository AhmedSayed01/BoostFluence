import React from "react";
import cir from "../../assets/Circle.png";
import "./Clients.css";

const Clients = () => {
  return (
    <div className="Clients">
      <div className="ClientsHeader text-center mt-32 mb-12">
        <h1 className="text-4xl sm:text-5xl md:text-6xl text-center mb-20 text-[var(--color-nav)] font-semibold">
          Our Clients
        </h1>
      </div>
      <div className="clients-grid">
        <div className="client client1 flex items-center w-full overflow-hidden justify-center bg-contain ">
          <img src={cir} alt="" />
        </div>
        <div className="client client2">
          <img src={cir} alt="" />
        </div>
        <div className="client client3">
          <img src={cir} alt="" />
        </div>
        <div className="client client4">
          <img src={cir} alt="" />
        </div>
        <div className="client client5">
          <img src={cir} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Clients;
