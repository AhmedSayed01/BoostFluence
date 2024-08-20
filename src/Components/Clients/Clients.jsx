import React, { useEffect, useState } from "react";
import client1mob from "../../assets/client1phoneBG.png";
import client2mob from "../../assets/client2phoneBG.png";
import client3mob from "../../assets/client3phoneBG.png";
import client4mob from "../../assets/client4phoneBG.png";
import "./Clients.css";

const Clients = () => {

  return (
    <div className="Clients">
      <div className="ClientsHeader text-center mt-32 mb-12">
        <h1 className="text-4xl sm:text-5xl md:text-6xl text-center mb-20 text-[var(--color-nav)] font-semibold">
          Our Clients
        </h1>
      </div>
      <div className="clients-grid md:grid md:grid-cols-4">
        <div className="client client1">
          <img src={client1mob} alt="" />
        </div>
        <div className="client client2">
          <img src={client2mob} alt="" />
        </div>
        <div className="client client3">
          <img src={client3mob} alt="" />
        </div>
        <div className="client client4">
          <img src={client4mob} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Clients;
