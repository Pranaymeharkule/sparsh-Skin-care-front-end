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
import ViewProfile from "../pages/modules/profile/ViewProfile.jsx";
import EditProfile from "../pages/modules/profile/EditProfile.jsx";
import BookAppoinment from "../pages/modules/BookAppoinment/BookAppoinment.jsx";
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
        <Route path="/book-appoinment" element={<BookAppoinment />} />
        <Route path="/profile">
          <Route index element={<ViewProfile />} />
          <Route path="edit" element={<EditProfile />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default PublicRoute;
