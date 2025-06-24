/* eslint-disable react-hooks/rules-of-hooks */
import { Route, Routes } from "react-router-dom";
import Login from "../pages/auth/Login.jsx";
import Home from "../pages/modules/home/Home.jsx";

const PublicRoute = () => {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <Login />
        }
      />
      {/* User Management  */}
      <Route
        path="/"
        element={
          <Home />
        }
      />
      {/* </Route> */}
    </Routes>
  )
};

export default PublicRoute;
