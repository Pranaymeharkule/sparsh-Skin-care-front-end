import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSetRecoilState } from "recoil";
import conf from "../../config/index";
import useFetch from "../useFetch";
import { toast } from "react-toastify";
import { authState } from "../../state/authenticatedState/authenticatedState";
import { useAuth } from "../../context/AuthContext";

const useLogin = () => {
  const [fetchData] = useFetch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const setUserInfo = useSetRecoilState(authState);

  const userLogin = async ({ phoneNumber }) => {
    const data = { phoneNumber };
    setLoading(true); 
    try {
      const res = await fetchData({
        method: "POST",
        url: `${conf.authUrl}/login`,
        data,
      });

      if (res.success) { 
        console.log(res)
        toast.success(res?.message);
      } else {
        toast.error(res.message);
      }
    } catch (error) {
      console.error("Login Error:", error);

      const message =
        error?.response?.data?.message ||
        error?.message ||
        "An unexpected error occurred.";

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const userLoginVerifyOtp = async ({ phoneNumber, otp, rememberMe }) => {
    const data = { phoneNumber, otp };

    setLoading(true);

    try {
      const res = await fetchData({
        method: "POST",
        url: `${conf.authUrl}/verify`,
        data,
      });
      
      if (res.success) {
        localStorage.removeItem("token");
        sessionStorage.removeItem("token");

        if (rememberMe) {
          localStorage.setItem("token", res.accessToken);
        } else {
          sessionStorage.setItem("token", res.accessToken);
        }

        toast.success(res?.message);
        setUserInfo({
          isAuthenticated: true,
        });
      } else {
        toast.error(res.message);
      }
    } catch (error) {
      console.error("Login Error:", error);

      const message =
        error?.response?.data?.message ||
        error?.message ||
        "An unexpected error occurred.";

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async ({ email, newPassword, confirmPassword }) => {
    const data = { email, newPassword, confirmPassword };
    setLoading(true);
    try {
      const res = await fetchData({
        method: "POST",
        url: `${conf.resetPasswordUrl}`,
        data,
      });

      if (res.success) {
        // sessionStorage.setItem("token", res.token);
        console.log(res);
        toast.success(res?.message);
        // setUserInfo({
        //   isAuthenticated: true,
        // });
        navigate("/");
      } else {
        toast.error(res.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    resetPassword,
    userLogin,
    userLoginVerifyOtp,
    loading,
  };
};

export default useLogin;
