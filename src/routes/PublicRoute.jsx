/* eslint-disable react-hooks/rules-of-hooks */
import { Route, Routes } from "react-router-dom";
import Login from "../pages/auth/Login.jsx";
import SkincareClinicPage from "../pages/modules/home/HomePage.jsx";
import  LoginHomePage from "../pages/modules/home/loginHomePage.jsx";
import "../index.css";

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
          <SkincareClinicPage />
        }
      />
      <Route
        path="/home"
        element={
           <LoginHomePage />
        }
      />
      {/* </Route> */}
    </Routes>
  )
};

export default PublicRoute;
