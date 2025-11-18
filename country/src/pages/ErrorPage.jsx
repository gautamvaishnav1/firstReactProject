import React from "react";
import { NavLink, useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();
  console.log(error);
  return (
    <div>
      <h1 className="text-2xl m-3">Opps! an error occured................</h1>
      <p className="m-3">{error.data}</p> <br />
      <NavLink to="/">
        <button className="border p-3 m-7 cursor-pointer rounded-2xl bg-green-600 ">
          GO to Home
        </button>
      </NavLink>
    </div>
  );
};

export default ErrorPage;
