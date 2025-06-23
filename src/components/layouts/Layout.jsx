import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FEEBE4]">
      <Header />

      <main className="flex-grow px-2 md:px-6 py-4 mt-6">
        {children || <Outlet />}
      </main>

      <Footer />
    </div>
  );
}
