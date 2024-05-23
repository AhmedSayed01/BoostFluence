// import mainlogo from "../assets/marioblock.png";
import Logo1 from "../../assets/Logo1.png";
import { Link } from "react-router-dom";
import { useState } from "react";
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
        <img className="sm:ml-10" src={Logo1} />
      </div>
      {/*  */}
      <div className="centerSide flex lg:hidden items-center justify-evenly">
        <ul className="social-ul">
          <li className="social-logo">
            <a href="https://www.instagram.com/boostfluenceg/">
              <i className="fa-brands fa-instagram icon"></i>
            </a>
          </li>
          <li className="social-logo">
            <a href="https://www.facebook.com/BoostFluence/">
              <i className="fa-brands fa-facebook icon"></i>
            </a>
          </li>
          <li className="social-logo">
            <a href="#">
              <i className="fa-brands fa-whatsapp icon"></i>
            </a>
          </li>
        </ul>
      </div>
      {/*  */}
      {/* <div className={isActive ? "rightSide" : "rightSideNotActive"}> */}
      <div
        className={
          isActive ? "rightSide rightSideOn" : "rightSide rightSideOff"
        }
      >
        <div className="centerSide hidden lg:flex mr-10 items-center justify-evenly">
          <ul className="social-ul">
            <li className="social-logo">
              <a href="https://www.instagram.com/boostfluenceg/">
                <i className="fa-brands fa-instagram icon"></i>
              </a>
            </li>
            <li className="social-logo">
              <a href="https://www.facebook.com/BoostFluence/">
                <i className="fa-brands fa-facebook icon"></i>
              </a>
            </li>
            <li className="social-logo">
              <a href="#">
                <i className="fa-brands fa-whatsapp icon"></i>
              </a>
            </li>
          </ul>
        </div>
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
        <img src={menu} onClick={handleClick} alt="" />
      </div>
    </div>
  );
}

export default Navbar;
