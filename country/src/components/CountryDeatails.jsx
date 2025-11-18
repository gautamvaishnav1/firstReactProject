import React, { useEffect, useState, useTransition } from "react";
import { NavLink, useParams } from "react-router-dom";
import { getCountryIndData } from "../api/AxiosApi";

const CountryDeatails = () => {
  const params = useParams();
  const [isPending, startTransition] = useTransition();
  const [country, setCountry] = useState();
  useEffect(() => {
    startTransition(async () => {
      const res = await getCountryIndData(params.id);
      if (res.status === 200) {
        setCountry(res.data[0]);
      }
      console.log(res.data[0]);
    });
  }, [params.id]);
  if (isPending)
    return (
      <h1 className="w-screen h-screen flex justify-center items-center">
        Loading.......
      </h1>
    );
  return (
    <>
      {country && (
        <div
          className="  flex flex-col md:flex-row 
      w-full min-h-screen 
      gap-10
      justify-center items-center 
      p-4 md:p-8"
        >
          <div
            className="w-full md:w-1/3 
        h-64 md:h-1/3
        flex justify-center
"
          >
            <img
              className="w-full h-full p-3  md:p-8 rounded-[20px]  "
              src={country.flags?.svg}
              alt={country.flags?.alt}
            />
          </div>
          <div className="w-1/2 h-full">
            <p>
              <strong> CountryName: </strong>
              {country.name?.common}
            </p>
            <br />

            <p>
              <strong>Official Name:</strong> {country.name?.official}
            </p>
            <br />
            <p>
              <strong>Region:</strong> {country.region}
            </p>
            <br />
            <p>
              <strong>Population:</strong>{" "}
              {country.population?.toLocaleString()}
            </p>
            <br />
            <p>
              <strong>Top Level Domain:</strong> {country.tld}
            </p>
            <br />
            <p>
              <strong>Region:</strong>
              {country.region}
            </p>
            <br />
            <p>
              <strong>Subregion :</strong>
              {country.subregion}
            </p>
            <NavLink to="/country">
              <button className="px-5 py-2 border mt-10 cursor-pointer rounded-2xl hover:bg-green-500 hover:transition-transform scale-105 duration-500 ">
                Go Back
              </button>
            </NavLink>
          </div>
        </div>
      )}
    </>
  );
};

export default CountryDeatails;
