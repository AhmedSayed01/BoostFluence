import React from "react";

const Footer = () => {
  return (
    <div className="Footer">
      <hr
        className="mt-3"
        style={{ border: "3px solid var(--color-nav)", height: "1px" }}
      ></hr>
      <div className="mb-10 mt-10 h-52 w-[80%] m-auto flex flex-col lg:flex-row gap-14 lg:gap-5">
        <div className="Footer-Left lg:pr-32 text-center lg:text-start">
          <h1 className="text-[var(--color-nav)] text-5xl lg:text-3xl font-semibold">
            Get In Touch
          </h1>
          <p className="text-white text-lg mt-5">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Obcaecati
            eveniet, cupiditate, voluptates adipisci delectus aliquam voluptas
            iusto quis beatae ab ipsam fugit consectetur. Neque quod earum
            veniam et assumenda ad.
          </p>
          <ul className="flex w-fit mx-auto lg:mx-0 mt-5">
            <li className="social-logo">
              <a
                href="https://www.facebook.com/BoostFluence/"
                className=" flex justify-center h-full items-center"
              >
                <i className="fa-brands fa-facebook icon"></i>
              </a>
            </li>
            <li className="social-logo">
              <a
                href="https://www.instagram.com/boostfluenceg/"
                className=" flex justify-center h-full items-center"
              >
                <i className="fa-brands fa-instagram icon"></i>
              </a>
            </li>
          </ul>
        </div>
        {/* ///////////////////////////////////////////////////////////// */}
        <div className="Footer-Right">
          <ul className="flex flex-row m-auto w-fit gap-10">
            <li
              className="bg-[#2c2c2c] rounded-ss-2xl rounded-ee-2xl"
              style={{ boxShadow: "8px 8px 0px var(--color-nav)" }}
            >
              <a href="">
                <section className="w-40 h-40 flex flex-col justify-center items-center">
                  <i className="fa-brands fa-whatsapp icon text-[var(--color-nav)] text-[2.8rem]"></i>
                </section>
              </a>
            </li>
            <li
              className="bg-[#2c2c2c] rounded-ss-2xl rounded-ee-2xl"
              style={{ boxShadow: "8px 8px 0px var(--color-nav)" }}
            >
              <a href="mailto:ahmedsayed2017@hotmail.com">
                <section className=" w-40 h-40 flex flex-col justify-center items-center">
                  <i className="fas fa-envelope icon text-[var(--color-nav)] text-[2.2rem]"></i>
                </section>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Footer;
