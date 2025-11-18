import React from "react";
import { BiArrowFromLeft } from "react-icons/bi";
import { FaArrowRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const CountryCard = ({ country }) => {
  const { flags, name, population, region, capital } = country;
  return (
    <>
      <div className="bg-transparent   shadow-md rounded-2xl h-80 overflow-hidden w-64 m-4 hover:scale-105 transition-transform duration-300">
        <img
          src={flags?.png}
          alt={flags?.alt || `${name?.common} flag`}
          className="w-full h-36 p-2 rounded-2xl object-cover"
        />
        <h1 className="flex text-center  h-8 font-medium text-[19px] p-1">
          {name?.common.length > 10
            ? name.common.slice(0, 10) + ".."
            : name.common}
        </h1>
        <h1>
          <span className="text-[15px] text-gray-500 pe-2">population:</span>
          {population}
        </h1>
        <h1>
          <span className="text-[15px] text-gray-500 pe-2">region:</span>
          {region}
        </h1>
        <h1>
          <span className="text-[15px] text-gray-500 pe-2">Capital:</span>
          {capital}
        </h1>
        <NavLink to={`/country/${name?.common}`}>
          <button className="flex cursor-pointer border py-0.5 px-2 rounded-2xl m-0.5 hover:bg-green-400">
            Read More
            <span className="p-1.5">
              <FaArrowRight />
            </span>
          </button>
        </NavLink>
      </div>
    </>
  );
};

export default CountryCard;
