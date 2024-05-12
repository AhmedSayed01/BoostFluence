import React from "react";
import "./Us.css";

const Us = () => {
  return (
    <div>
      <h1 className="text-3xl sm:text-4xl md:text-5xl text-center mb-[53.3px] text-[var(--color-nav)] font-semibold">
        WHO WE ARE
      </h1>
      <div className="Us mb-[106.6px] ">
        <div className="UsHeader text-center"></div>
        <div className="UsContent flex flex-wrap justify-center lg:flex-nowrap ">
          <div className="UsContentLeft p-10">
            {/* <p className="text-5xl text-[var(--color-nav)] font-semibold mb-6">
              Who We Are
            </p> */}
            <p className="text-[1.7rem] text-center leading-[3.2rem] w-full lg:w-3/4 m-auto text-white">
              We are a group of fresh innovators looking to evolve the digital
              landscape by leveraging cutting-edge technology and novel
              strategies.
            </p>
            {/* <br />
            <hr className="w-[80%] text-center m-auto" />
            <br />
            <hr className="w-[50%] text-center m-auto" />
            <br />
            <hr className="w-[80%] text-center m-auto" />
            <br />
            <hr className="w-[50%] text-center m-auto" />

            <br /> */}
            <br />
            <p className="text-[1.7rem] text-center leading-[3.2rem] w-full lg:w-3/4 m-auto text-white">
              We aim to empower businesses with our expertise, transforming
              their digital presence and driving unparalleled growth and
              success.
            </p>
          </div>
          {/* <div className="UsContentRight p-10">
            <p className="text-5xl text-[var(--color-nav)] font-semibold mb-6">
              What We Do
            </p>
            <p className="text-2xl text-white">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              aliquam, risus at dapibus aliquet, elit quam tincidunt orci, ac
              dignissim eros nisl vel libero. Integer ultricies, nunc nec
              fermentum auctor, velit lacus scelerisque eros, nec aliquam nunc
              nunc nec nunc. Integer ultricies, nunc nec fermentum auctor, velit
              lacus scelerisque eros, nec aliquam nunc nunc nec nunc.
            </p>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default Us;
