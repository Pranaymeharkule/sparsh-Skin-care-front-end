import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FEEBE4]">
      <Header />

      <main className="flex-grow px-3 md:px-6 mt-0 md:mt-7">
        {children || <Outlet />}
      </main>

      <Footer />
    </div>
  );
}
