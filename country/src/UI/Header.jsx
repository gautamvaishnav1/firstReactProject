import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  const itemsValue = [
    {
      id: 1,
      name: "Home",
      path: "/",
    },
    {
      id: 2,
      name: "About",
      path: "/about",
    },

    {
      id: 3,
      name: "Country",
      path: "/country",
    },
    {
      id: 4,
      name: "Contact",
      path: "/contact",
    },
  ];

  return (
    <>
      <div className="flex flex-wrap justify-center gap-10 bg-gray-800 shadow-2xl w-full   ">
        <div className="flex p-4 justify-center items-center">
          <NavLink to="/">
            <h1 className="text-2xl font-bold">Worldatlas</h1>
          </NavLink>
        </div>
        <div className="flex  flex-wrap gap-4 md:gap-10 justify-center items-center">
          {itemsValue.map((d) => (
            <NavLink key={d.id} to={d.path}>
              <div>{d.name}</div>
            </NavLink>
          ))}
        </div>
      </div>
    </>
  );
};

export default Header;
