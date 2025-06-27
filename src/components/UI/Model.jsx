import React, { useRef } from "react";
import { useAuth } from "../../context/AuthContext";

const Modal = ({ children }) => {
  const { authModalOpen, closeAuthModal } = useAuth();
  const contentRef = useRef();

  if (!authModalOpen) return null;

  const handleClickOutside = (e) => {
    if (contentRef.current && !contentRef.current.contains(e.target)) {
      closeAuthModal();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[rgba(0,0,0,0.7)]"

      onMouseDown={handleClickOutside}
    >
      <div ref={contentRef}>
        {children}
      </div>
    </div>
  );
};

export default Modal;
