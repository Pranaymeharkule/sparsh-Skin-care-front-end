/* eslint-disable react-hooks/rules-of-hooks */
import React from "react";
import { Route, Routes } from "react-router-dom";
import Login from "../pages/auth/Login.jsx";
import AboutUs from "../pages/modules/aboutUs/AboutUs.jsx";
import Layout from "../components/layouts/Layout.jsx";
import Home from "../pages/modules/home/Home.jsx";
const PublicRoute = () => {
  return (
    <Routes>
        <Route path="/login" element={<Login />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/aboutUs" element={<AboutUs />} />
      </Route>
    </Routes>
  );
};

export default PublicRoute;
