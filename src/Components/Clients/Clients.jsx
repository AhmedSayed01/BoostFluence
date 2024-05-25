import React, { useEffect, useState } from "react";
// import cir from "../../assets/Circle.png";
import client1 from "../../assets/client1.png";
import client2 from "../../assets/client2.png";
import client3 from "../../assets/client3.png";
import client4 from "../../assets/client4.png";
import client1mob from "../../assets/client1phoneBG.png";
import client2mob from "../../assets/client2phoneBG.png";
import client3mob from "../../assets/client3phoneBG.png";
import client4mob from "../../assets/client4phoneBG.png";
import "./Clients.css";

const Clients = () => {
  // const [img1, setimg1] = useState(client1);
  // const [img2, setimg2] = useState(client2);
  // const [img3, setimg3] = useState(client3);
  // const [img4, setimg4] = useState(client4);

  // window.addEventListener("resize", () => {
  //   if (window.innerWidth < 768) {
  //     setimg1(client1mob);
  //     setimg2(client2mob);
  //     setimg3(client3mob);
  //     setimg4(client4mob);
  //   } else {
  //     setimg1(client1);
  //     setimg2(client2);
  //     setimg3(client3);
  //     setimg4(client4);
  //   }
  // });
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
