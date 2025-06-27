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
import BookAnAppointment from '../pages/modules/customer/BookAnAppoinment.jsx'
import ContactUs from '../pages/modules/customer/ContactUs.jsx'
import MyAppointment from '../pages/modules/customer//MyAppointment.jsx'
import AppointmentManager from "../pages/modules/customer/AppointmentManager.jsx";
const PublicRoute = () => {
  return (
    <Routes>
       
        <Route path="/login" element={<Login />} />
      <Route element={<Layout />}
      >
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
        path="doctors"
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

      
       <Route
        path="/bookanappointment"
        element={
          <BookAnAppointment />
        }
      />
      <Route
        path="/contact"
        element={
          <ContactUs />
        }
      />
      <Route
        path="/myappointment"
        element={
          <MyAppointment/>
        }
      />
      <Route
        path="/appointmentmanager"
        element={
          <AppointmentManager/>
        }
      />
      </Route>

    </Routes>
  );
};

export default PublicRoute;
