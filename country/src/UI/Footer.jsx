import React from "react";
import { CgMail } from "react-icons/cg";

import { GrLocation } from "react-icons/gr";
import { IoCall } from "react-icons/io5";
import { NavLink } from "react-router-dom";

const Footer = () => {
  const footerValue = [
    {
      id: 1,
      navLinkPath: "",
      icon: <GrLocation />,
      pfstLine: "Find Us,",
      pScndLine: "Jaipur,Rajasthan",
    },
    {
      id: 2,
      navLinkPath: "",
      icon: <IoCall />,
      pfstLine: "Contact us,",
      pScndLine: "9876543210",
    },
    {
      id: 3,
      navLinkPath: "",
      icon: <CgMail />,
      pfstLine: "Mail Us,",
      pScndLine: "gautamvaishnav@gmail.com",
    },
  ];

  return (
    <div className="flex flex-wrap mb-auto h-30 w-full justify-center gap-x-10 items-center bg-gray-800">
      {footerValue.map((d) => (
        <div key={d.id} className="flex flex-wrap justify-center items-center">
          <NavLink to={`${d.navLinkPath}`}>
            <span className="text-blue-700 text-2xl">{d.icon}</span>
          </NavLink>
          <p className="p-2 text-[17px]">
            {d.pfstLine} <br />
            {d.pScndLine}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Footer;
