import React from "react";
// import cir from "../../assets/Circle.png";
import client1 from "../../assets/client1.png";
import client2 from "../../assets/client2.png";
import client3 from "../../assets/client3.png";
import "./Clients.css";

const Clients = () => {
  return (
    <div className="Clients">
      <div className="ClientsHeader text-center mt-32 mb-12">
        <h1 className="text-4xl sm:text-5xl md:text-6xl text-center mb-20 text-[var(--color-nav)] font-semibold">
          Our Clients
        </h1>
      </div>
      <div className="clients-grid bg-[var(--color-sec)]">
        {/* <div className="client client1 flex items-center w-full overflow-hidden justify-center bg-contain ">
          <img src={cir} alt="" />
        </div>
        <div className="client client2">
          <img src={cir} alt="" />
        </div> */}
        <div className="client client1">
          <img src={client1} alt="" />
        </div>
        <div className="client client2">
          <img src={client2} alt="" />
        </div>
        <div className="client client3">
          <img src={client3} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Clients;
