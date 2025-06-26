/* eslint-disable react-hooks/rules-of-hooks */
import { Route, Routes } from "react-router-dom";
import Login from "../pages/auth/Login.jsx";
import Home from "../pages/modules/home/Home.jsx";
import BookAnAppoinment from "../pages/modules/customer/BookAnAppoinment.jsx";
import ContactUs from "../pages/modules/customer/ContactUs.jsx";
import MyAppoinment from "../pages/modules/customer/MyAppointment.jsx";
import Appointmentmanager from "../pages/modules/customer/AppointmentManager.jsx";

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
      <Route
        path="/bookanappointment"
        element={
          <BookAnAppoinment />
        }
      />
      <Route
        path="/contactUs"
        element={
          <ContactUs />
        }
      />
      <Route
        path="/myappointment"
        element={
          <MyAppoinment/>
        }
      />
      <Route
        path="/appointmentmanager"
        element={
          <Appointmentmanager/>
        }
      />
      {/* </Route> */}
    </Routes>
  )
};

export default PublicRoute;
