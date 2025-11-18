import React from "react";
import CountryData from "../api/CountryData.json";
const About = () => {
  return (
    <>
      <h1 className="flex justify-center items-center text-3xl font-semibold m-9 p-3">
        Here are the interseting Facts <br /> we're proud of
      </h1>
      <div className=" gap-10 flex flex-wrap  justify-center">
        {CountryData.map((d) => (
          <div key={d.id} className="h-72  rounded-2xl w-72 image-overlay ">
            <h1 className="text-2xl font-semibold px-5 py-2">
              {d.countryName}
            </h1>
            <p className="px-4 tracking-wide">
              <span>Capital:</span> {d.capital}
              <br />
              <br />
              Population:{d.population}
              <br />
              <br />
              interestingFact:
              {d.interestingFact}
            </p>
          </div>
        ))}
      </div>
    </>
  );
};

export default About;
