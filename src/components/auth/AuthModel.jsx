import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import Login from "../model/Login";
import Modal from "../UI/Model.jsx";
import Register from "../model/Register.jsx";
import VerifyOtp from "../model/VerifyOtp.jsx";
import useLogin from "../../hooks/auth/useLogin.js";
import { toast } from "react-toastify";
import conf from "../../config/index.js";
import { isValidName, isValidPhone } from "../../utils/validator/validator.js";
import useFetch from "../../hooks/useFetch.js";

const AuthModal = () => {
  const { modalView, openAuthModal } = useAuth();
  const [fetchData] = useFetch();
  const { userLogin, userLoginVerifyOtp, loading } = useLogin();
  const [localLoading, setLocalLoading] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("7020960639");
  const [rememberMe, setRememberMe] = useState(false);
  const [otp, setOtp] = useState("");
  const [resendTimer, setResendTimer] = useState(3);

  const [formRegisterData, setFormRegisterData] = useState({
    fullName: "",
    gender: "",
    phoneNumber: "",
  });

  const handleLogin = () => {
    if (!phoneNumber) {
      toast.error("Enter your Phone Number");
      return;
    }
    userLogin({ phoneNumber });
    openAuthModal("verifyLoginOtp");
  };

  const handleLoginSubmitOtp = () => {
    if (!phoneNumber) {
      toast.error("Enter your Phone Number");
      return;
    }
    userLoginVerifyOtp({ phoneNumber, otp, rememberMe });
    setOtp("");
    openAuthModal("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormRegisterData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!formRegisterData.fullName) {
      toast.error("Please enter a name.");
      return;
    }
    if (!isValidName(formRegisterData.fullName)) {
      toast.error("Please enter a valid name.");
      return;
    }
    if (!formRegisterData.phoneNumber) {
      toast.error("Please enter a mobile number.");
      return;
    }
    if (!isValidPhone(formRegisterData.phoneNumber)) {
      toast.error("Please enter a valid 10-digit mobile number.");
      return;
    }

    setLocalLoading(true);

    try {
      const res = await fetchData({
        url: `${conf.authUrl}/register`,
        method: "POST",
        data: formRegisterData,
      });
      console.log(res);
      if (res.success) {
        setResendTimer(30)
        openAuthModal("verifyRegisterOtp");
        setOtp("");
        toast.success(res?.message || "Successfull");
      } else {
        toast.error(res.message || "Something went wrong!");
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong!");
    } finally {
      setLocalLoading(false);
    }
  };

  const handleOtpChange = (e) => setOtp(e.target.value);

  const handleRegisterSubmitOtp = async () => {
    if (otp.length !== 6) {
      toast.error("Please enter a 6-digit OTP.");
      return;
    }
    setLocalLoading(true);
    try {
      const res = await fetchData({
        url: `${conf.authUrl}/verify`,
        method: "POST",
        data: { phoneNumber: formRegisterData.phoneNumber, otp },
      });
      console.log(res);

      if (res.success) {
        openAuthModal("login");
        toast.success(res?.message || "Successfull");
      } else {
        toast.error(res.message || "Something went wrong!");
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong!");
    } finally {
      setLocalLoading(false);
    }
  };

  return (
    <Modal>
      {modalView === "login" && (
        <Login
          formData={formRegisterData}
          onChange={handleChange}
          onLogin={handleLogin}
          loading={loading}
        />
      )}
      {modalView === "register" && (
        <Register
          formData={formRegisterData}
          onChange={handleChange}
          onSubmit={handleRegister}
          loading={localLoading}
        />
      )}
      {modalView === "verifyRegisterOtp" && (
        <VerifyOtp
          otp={otp}
          onOtpChange={handleOtpChange}
          onSubmitOtp={handleRegisterSubmitOtp}
          onResendOtp={handleRegister}
          phoneNumber={formRegisterData.phoneNumber}
          resendTimer={resendTimer}
          setResendTimer={setResendTimer}
        />
      )}
      {modalView === "verifyLoginOtp" && (
        <VerifyOtp
          otp={otp}
          onOtpChange={handleOtpChange}
          onSubmitOtp={handleLoginSubmitOtp}
          onResendOtp={handleLogin}
          phoneNumber={formRegisterData.phoneNumber}
          resendTimer={resendTimer}
          setResendTimer={setResendTimer}
        />
      )}
    </Modal>
  );
};

export default AuthModal;
