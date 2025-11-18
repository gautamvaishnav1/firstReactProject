import React, { useEffect, useState, useTransition } from "react";
import { NavLink } from "react-router-dom";
import { FaLongArrowAltRight } from "react-icons/fa";
import CountryCard from "./CountryCard";
import { getCountryData } from "../api/AxiosApi";
import SearchFilter from "./SearchFilter";

const Country = () => {
  // const [isPending, startTransition] = useTransition();
  // const [countries, setCountries] = useState([]); // ✅ FIXED HERE
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   startTransition(() => {
  //     fetch(
  //       "https://restcountries.com/v3.1/all?fields=name,population,region,capital,flags"
  //     )
  //       .then((res) => res.json())
  //       .then((data) => {
  //         setCountries(data);
  //         setLoading(false);
  //       })
  //       .catch((err) => {
  //         console.error("Error fetching country data:", err);
  //         setLoading(false);
  //       });
  //   });
  // }, []);

  // if (loading || isPending) {
  //   return (
  //     <h1 className="text-center text-2xl font-semibold mt-10">
  //       Loading countries...
  //     </h1>
  //   );
  // }
  const [isPending, startTransition] = useTransition();
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState();
  const [filter, setFilter] = useState("all");

  const searchCountry = (country) => {
    if (search) {
      return country.name?.common.toLowerCase().includes(search.toLowerCase());
    }
    return country;
  };

  const filterRegion = (country) => {
    if (filter === "all") return country;
    return country.region === filter;
  };

  const filterCountries = countries.filter(
    (country) => searchCountry(country) && filterRegion(country)
  );

  useEffect(() => {
    startTransition(async () => {
      const res = await getCountryData();
      // console.log(res.data);
      setCountries(res.data);
    });
  }, []);
  if (isPending) return <h1>Loading.....</h1>;
  // console.log(countries);
  return (
    <>
      <SearchFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        countries={countries}
        setCountries={setCountries}
      />

      <div className="flex justify-center flex-wrap">
        {filterCountries.map((d, i) => (
          <CountryCard country={d} key={i} />
        ))}
      </div>
    </>
    // <h1>Gauta</h1>
    // <div className="flex flex-wrap justify-center items-center w-full  py-10">
    //   {countries.map((country, index) => (
    //     <CountryCard key={index} country={country} />
    //   ))}
    // </div>
  );
};

export default Country;
