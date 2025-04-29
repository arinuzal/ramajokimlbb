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
      <nav className="fixed z-50 w-full bg-black p-4 backdrop-blur-md border-b border-amber-500/40 shadow-lg shadow-amber-500/10">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div>
            <Link
              href="/"
              className="flex items-center font-bold text-2xl text-amber-500"
            >
              RamaJokiMLBB
            </Link>
          </div>

          {/*  Desktop Navigation */}
          {navItems.map((item) => (
            <div key={item.path} className="hidden lg:flex items-center">
              <Link className="relative group px-2 py-2" href={item.path}>
                {item.name}
                <span className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-indigo-500 to-amber-500 w-0 group-hover:w-full transition-all duration-300 rounded-full"></span>
              </Link>
            </div>
          ))}

          {/* Search */}
          <div className="hidden lg:flex relative flex items-center">
            <input
              className="bg-gray-800 text-white p-2 rounded-full pl-4 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
              type="search"
              placeholder="Cari game..."
            ></input>
            <FaSearch className="absolute right-4 top-3 text-gray-400" />
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? (
                <FaTimes className="h-6 w-6" />
              ) : (
                <FaBars className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
        {/*  Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden space-y-5 mt-6 pt-6 pb-2 pl-4 border-t border-amber-500">
            {navItems.map((item) => (
              <div key={item.path} className="items-center">
                <Link className="relative group px-2 py-2" href={item.path}>
                  {item.name}
                  <span className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-indigo-500 to-amber-500 w-0 group-hover:w-full transition-all duration-300 rounded-full"></span>
                </Link>
              </div>
            ))}
            <div className="relative flex items-center">
              <input
                className="w-full bg-gray-800 text-white p-2 rounded-full pl-4 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                type="search"
                placeholder="Cari game..."
              ></input>
              <FaSearch className="absolute right-4 top-3 text-gray-400" />
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
export default Header;
