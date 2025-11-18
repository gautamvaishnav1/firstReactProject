import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./UI/AppLayout";
import Home from "./components/Home";
import Country from "./components/Country";
import Contact from "./components/Contact";
import About from "./components/About";
import ErrorPage from "./pages/ErrorPage";
import CountryDeatails from "./components/CountryDeatails";
const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />,
      },

      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/country",
        element: <Country />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      { path: "/country/:id", element: <CountryDeatails /> },
    ],
  },
]);
const App = () => {
  return <RouterProvider router={router}> </RouterProvider>;
};

export default App;
