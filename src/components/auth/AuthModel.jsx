 import React from "react";
import { useAuth } from "../../context/AuthContext";
import Login from "../model/Login";
import Modal from "../UI/Model.jsx";
import Register from "../model/Register.jsx";
import VerifyOtp from "../model/VerifyOtp.jsx";

const AuthModal = () => {
  const { modalView } = useAuth();

  return (
    <Modal>
      {modalView === "login" && <Login />}
      {modalView === "register" && <Register />}
      {modalView === "verifyOtp" && <VerifyOtp />}
      {/* {modalView === "register" && <RegisterForm />} */}
    </Modal>
  );
};

export default AuthModal;
