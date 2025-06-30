import React from "react";
import { createContext, useContext, useState, useEffect } from "react";
import { authState } from "../state/authenticatedState/authenticatedState";
import { useRecoilValue } from "recoil";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => { 
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [modalView, setModalView] = useState("login");
  const isAuthenticated = useRecoilValue(authState).isAuthenticated;
  
  const openAuthModal = (view = "login") => {
    setModalView(view);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => setAuthModalOpen(false);
 

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn: isAuthenticated,
        authModalOpen,
        modalView,
        openAuthModal,
        closeAuthModal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
