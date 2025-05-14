"use client";

import Link from "next/link";
import { useState } from "react";
import { FaBars, FaSearch, FaTimes } from "react-icons/fa";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  interface navItem {
    name: string;
    path: string;
  }
  const navItems: navItem[] = [
    { name: "Beranda", path: "/" },
    { name: "Paket Joki", path: "/priceJockey" },
    { name: "Masuk", path: "/login" },
    { name: "Daftar", path: "/register" },
  ];

  return (
    <header>
      <nav>
        <div className="flex justify-center items-center gap-4 absolute left-12 top-12 px-7 py-4 rounded-4xl bg-white text-black font-bold text-2xl">
          Menu
          {/* Menu Button */}
          <div className="flex items-center bg-amber-500 rounded-full px-7 py-2">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? (
                <FaTimes className="h-6 w-6" />
              ) : (
                <FaBars className="h-6 w-6" />
              )}
            </button>
          </div>
          {/*  Navigation */}
          {isMenuOpen && (
            <div className="space-y-5 p-4">
              {navItems.map((item) => (
                <div key={item.path} className="items-center">
                  <Link className="relative group px-2 py-2" href={item.path}>
                    {item.name}
                    <span className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-indigo-500 to-amber-500 w-0 group-hover:w-full transition-all duration-300 rounded-full"></span>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
        {/* Search */}
        <div className="absolute right-12 top-12 hidden lg:flex items-center">
          <input
            className="bg-white text-black p-3 rounded-full pl-4 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
            type="search"
            placeholder="Cari game..."
          ></input>
          <FaSearch className="absolute right-4 top-4 text-gray-400" />
        </div>
      </nav>
    </header>
  );
};
export default Header;
