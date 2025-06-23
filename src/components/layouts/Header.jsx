import React from 'react';

const Header = () => {
  return (
    <div className="fixed top-0 w-full bg-white shadow-md p-4 text-center text-lg font-semibold">
      <header className="flex items-center justify-between p-4 shadow-md bg-white">
        <img src="/logo .jpg" alt="Logo" className="h-10" />
        <nav className="space-x-6 text-sm">
          <a href="#" className="text-black font-semibold">Home</a>
          <a href="#">Services</a>
          <a href="#">About Us</a>
          <a href="#">Doctors</a>
          <a href="#">Contact</a>
          <a href="#">Gallery</a>
        </nav>
        <div className="space-x-2">
          <button variant="outline" className="rounded-full px-4 py-1 text-sm">Login</button>
          <button className="rounded-full px-4 py-1 text-sm">Sign up</button>
        </div>
      </header>
    </div>
  );
};

export default Header;
