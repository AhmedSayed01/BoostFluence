import React, { useState, useEffect } from "react";
import Logo1 from "../../assets/Logo1.png";
import "./Navbar.css";
import menu from "../../assets/menu.png";

function Navbar() {
  const [isActive, setIsActive] = useState(false);

  const handleClick = () => {
    setIsActive((current) => !current);
  };

  return (
    <div className="navvbar">
      <div className="leftSide">
        <img className="sm:ml-10" src={Logo1} alt="Logo" />
      </div>
      <div className="centerSide flex lg:hidden items-center justify-evenly">
        <ul className="social-ul">
          <li className="social-logo">
            <a href="https://www.instagram.com/boostfluenceg/" target="_blank">
              <i className="fa-brands fa-instagram icon"></i>
            </a>
          </li>
          <li className="social-logo">
            <a href="https://www.facebook.com/BoostFluence/" target="_blank">
              <i className="fa-brands fa-facebook icon"></i>
            </a>
          </li>
          <li className="social-logo">
            <a href="https://wa.me/+201033981946" target="_blank">
              <i className="fa-brands fa-whatsapp icon"></i>
            </a>
          </li>
        </ul>
      </div>
      <div
        className={
          isActive ? "rightSide rightSideOn" : "rightSide rightSideOff"
        }
      >
        <div className="centerSide hidden lg:flex mr-10 items-center justify-evenly">
          <ul className="social-ul">
            <li className="social-logo">
              <a
                href="https://www.instagram.com/boostfluenceg/"
                target="_blank"
              >
                <i className="fa-brands fa-instagram icon"></i>
              </a>
            </li>
            <li className="social-logo">
              <a href="https://www.facebook.com/BoostFluence/" target="_blank">
                <i className="fa-brands fa-facebook icon"></i>
              </a>
            </li>
            <li className="social-logo" target="_blank">
              <a href="https://wa.me/+201033981946">
                <i className="fa-brands fa-whatsapp icon"></i>
              </a>
            </li>
          </ul>
        </div>
        <a
          className="navv"
          onClick={() => {
            setIsActive(!isActive);
          }}
          href="#About"
        >
          About
        </a>
        <a
          className="navv"
          onClick={() => setIsActive(!isActive)}
          href="#Services"
        >
          Services
        </a>
        <a
          className="navv"
          onClick={() => setIsActive(!isActive)}
          href="#Clients"
        >
          Clients
        </a>
      </div>
      <div className={isActive ? "ham1" : "ham"}>
        <img src={menu} onClick={handleClick} alt="Menu" />
      </div>
    </div>
  );
}

export default Navbar;
