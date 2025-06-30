/* eslint-disable react-hooks/rules-of-hooks */
import React from "react";
import { Route, Routes } from "react-router-dom";
import Login from "../pages/auth/Login.jsx";
import SkincareClinicPage from "../pages/modules/home/HomePage.jsx";
import LoginHomePage from "../pages/modules/home/loginHomePage.jsx";
import AboutUs from "../pages/modules/aboutUs/AboutUs.jsx";
import Layout from "../components/layouts/Layout.jsx";
import DoctorProfilePage from "../pages/modules/home/DoctorDeckstop.jsx";
import GalleryPage from "../pages/modules/home/GallaryDeckstop.jsx";
import Services from "../pages/modules/home/Services.jsx"; 
import Contact from "../pages/modules/Contect/Contect.jsx";
import Register from "../pages/modules/customer/Register.jsx";
import OtpPage from '../pages/modules/customer/OtpPage.jsx'
import MyProfile from '../pages/modules/customer/MyProfile.jsx'

const PublicRoute = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<Layout />}>
        <Route path="/" element={<SkincareClinicPage />} />
        <Route path="/aboutUs" element={<AboutUs />} />
        <Route path="/home" element={<LoginHomePage />} />
        <Route path="/doctors" element={<DoctorProfilePage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<Register />} />
        <Route path="/otppage" element={<OtpPage />} />
        <Route path="/myprofile" element={<MyProfile />} />
      </Route>

    </Routes>
  );
};

export default PublicRoute;
