import React from "react";

const MissionAndVision = () => {
  return (
    <div>
      <div className="MV mb-[106.6px] ">
        <div className="MVContent flex flex-wrap justify-center lg:flex-nowrap ">
          <div className="MVContentLeft w-full p-10">
            <p className="text-5xl text-[var(--color-nav)] text-center font-semibold mb-[53px]">
              VISION
            </p>
            <p className="text-[1.7rem] text-center leading-[3.2rem] w-full m-auto text-white">
              Transforming industries through visionary digital strategies. We
              are pioneering the future of online commerce and connectivity.
            </p>
          </div>
          <div className="MVContentRight bg-[var(--color-nav)] rounded-s-md w-full p-10">
            <p className="text-5xl text-[var(--color-sec)] text-center font-semibold mb-[53px]">
              MISSION
            </p>
            <p className="text-[1.7rem] text-center leading-[3.2rem] w-full m-auto text-white">
              We strive to Boost fluence to revolutionize the digital landscape
              by delivering unparalleled digital solutions. Through relentless
              innovation and dedication, we empower industries to thrive in an
              ever-evolving digital world
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionAndVision;
