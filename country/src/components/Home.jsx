import React from "react";

import { FaLongArrowAltRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import About from "./About";

const Home = () => {
  return (
    <>
      <div className="w-full mt-7 h-[350px] justify-center items-center gap-7 flex  flex-wrap">
        <div className="h-full flex flex-wrap items-center justify-center  w-1/3">
          <h1 className="text-2xl flex justify-center items-center font-semibold p-2 tracking-wide">
            Explore the World,One
            <br />
            Country at a Time.
          </h1>
          <p className="text-[12px] mt-1 flex justify-center">
            Discover the history, culture, and beauty of every nation. <br />
            Search and explore countries to find the details you need.
          </p>

          <NavLink to="/about">
            <button className="m-2 cursor-pointer hover:bg-green-600 h-10 flex justify-center items-center  border px-3 py-4 rounded-2xl hover:scale-105 transition-transform duration-300">
              Start Exploring
              <span>
                <FaLongArrowAltRight className="text-xl m-2" />
              </span>
            </button>
          </NavLink>
        </div>
        <img
          className="h-[80%] rounded-2xl w-1/3 p-2 hover:scale-105 transition-transform duration-500"
          src="/images/joshua-rawson-harris-KRELIShKxTM-unsplash.jpg"
          alt=""
        />
      </div>
      <About />
    </>
  );
};

export default Home;
