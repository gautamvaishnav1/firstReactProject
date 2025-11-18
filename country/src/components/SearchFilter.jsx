import React from "react";

const SearchFilter = ({
  search,
  setSearch,
  filter,
  setFilter,
  countries,
  setCountries,
}) => {
  const handleInputChange = (e) => {
    setSearch(e.target.value);
  };
  const handleSelectValue = (e) => {
    setFilter(e.target.value);
  };

  // const sortCountries = () => {
  //   const sortCountry = [...countries].sort((a, b) => {
  //     return value === "asc"
  //       ? a.name?.common.localeCompare(b.name?.common)
  //       : b.name?.common.localeCompare(a.name?.common);
  //   });
  //   setCountries(sortCountry);
  // };
  const sortCountries = (order) => {
    const sorted = [...countries].sort((a, b) => {
      return order === "asc"
        ? a.name?.common.localeCompare(b.name?.common)
        : b.name?.common.localeCompare(a.name?.common);
    });
    setCountries(sorted);
  };
  return (
    <div
      className=" flex flex-col md:flex-row 
        flex-wrap gap-3 md:gap-5
        justify-center items-center 
        m-4 p-3 
         dark:bg-gray-900
        rounded-2xl shadow-sm"
    >
      <input
        type="text"
        placeholder="Search"
        value={search}
        onChange={handleInputChange}
        className="  border border-gray-400 
          p-2 md:p-3 
          rounded-2xl 
          w-full sm:w-[90%] md:w-[35%]
          focus:outline-none focus:ring-2 focus:ring-blue-400
          transition"
      />
      <button
        onClick={() => sortCountries("asc")}
        className="border px-4 py-2 ml-6 cursor-pointer rounded-2xl w-full sm:w-auto flex justify-center items-center"
      >
        ASC
      </button>
      <button
        onClick={() => sortCountries("dsc")}
        className=" border 
          px-4 py-2 
          rounded-2xl w-full
           sm:w-auto 
          "
      >
        Dsc
      </button>
      <select
        value={filter}
        onChange={handleSelectValue}
        className=" border  
          px-4 py-2 
          rounded-2xl
          w-full
           sm:w-auto 
            "
      >
        <option value="all" className="bg-black">
          All
        </option>
        <option value="Afercia" className="bg-black">
          Afercia
        </option>
        <option value="Americas" className="bg-black">
          Americas
        </option>
        <option value="Asia" className="bg-black">
          Asia
        </option>
        <option value="Europe" className="bg-black">
          Europe
        </option>
        <option value="Oceania" className="bg-black">
          Oceania
        </option>
        <option value="Antarctic" className="bg-black">
          Antarctic
        </option>
      </select>
    </div>
  );
};

export default SearchFilter;
