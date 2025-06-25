/* eslint-disable react-hooks/rules-of-hooks */
import React from "react";
import { Route, Routes } from "react-router-dom";
import Login from "../pages/auth/Login.jsx";
import SkincareClinicPage from "../pages/modules/home/HomePage.jsx";
import  LoginHomePage from "../pages/modules/home/loginHomePage.jsx";
import AboutUs from "../pages/modules/aboutUs/AboutUs.jsx";
import Layout from "../components/layouts/Layout.jsx";
import DoctorProfilePage from "../pages/modules/home/DoctorDeckstop.jsx";
import GalleryPage from "../pages/modules/home/GallaryDeckstop.jsx";
import Services from "../pages/modules/home/Services.jsx";
const PublicRoute = () => {
  return (
    <Routes>
       
        <Route path="/login" element={<Login />} />
      <Route element={<Layout />}>
        <Route path="/aboutUs" element={<AboutUs />} />
         <Route
        path="/home"
        element={
           <LoginHomePage />}/>
            <Route
        path="/"
        element={
          <SkincareClinicPage />
        }
      />
        <Route
        path="DoctorProfile"
        element={
          <DoctorProfilePage />
        }
      />
      <Route
        path="/Gallery"
        element={
          <GalleryPage/>
        }
      />
       <Route
        path="/Services"
        element={
          <Services/>
        }
      />
      </Route>
    </Routes>
  );
};

export default PublicRoute;
