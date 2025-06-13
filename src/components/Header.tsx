"use client";

import { serviceList } from "@/utils/constant";
import { fadeInUpContainer } from "@/utils/motionVariants";
import { motion, AnimatePresence } from "framer-motion";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { FaBars, FaSearch, FaTimes, FaGamepad } from "react-icons/fa";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isShowAlert, setIsShowAlert] = useState(false);
  const [isSearchQuery, setIsSearchQuery] = useState("");
  const { status } = useSession();
  const router = useRouter();

  const handleSearch = () => {
    const found = serviceList.find((item) =>
      isSearchQuery.toLowerCase().includes(item.keyword.toLowerCase())
    );

    if (found) {
      router.push(found.href);
    } else {
      setIsShowAlert(true);
      setTimeout(() => setIsShowAlert(false), 3000);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  interface navItem {
    name: string;
    path: string;
  }

  const getNavItems = (): navItem[] => {
    const items: navItem[] = [
      { name: "Beranda", path: "/" },
      { name: "Tentang", path: "/about" },
      { name: "Layanan", path: "/all-services" },
    ];

    if (status === "authenticated") {
      items.push({ name: "Dashboard", path: "/dashboard" });
    } else if (status === "unauthenticated") {
      items.push({ name: "Masuk", path: "/sign-in" });
    }

    return items;
  };

  if (status === "loading") return null;

  return (
    <motion.header 
    variants={fadeInUpContainer}
    initial="hidden"
    whileInView="visible"
    className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {isShowAlert && (
        <div className="fixed top-25 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg z-[9999] animate-bounce">
          Layanan tidak ditemukan! 🧐
        </div>
      )}
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? "bg-black/95 backdrop-blur-md border-b border-amber-400/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-2 rounded-xl shadow-lg">
                <FaGamepad className="text-black text-2xl" />
              </div>
              <div className="text-white">
                <span className="text-2xl font-bold">Rama</span>
                <span className="text-amber-300 text-2xl font-bold">Joki</span>
                <span className="text-2xl font-bold">MLBB</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {getNavItems().map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className="relative group text-white hover:text-amber-300 transition-colors duration-300 font-medium"
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-600 w-0 group-hover:w-full transition-all duration-300 rounded-full"></span>
                </Link>
              ))}
            </div>

            {/* Search Bar */}
            <div className="hidden lg:flex items-center">
              <div className="relative">
                <input
                  value={isSearchQuery}
                  onChange={(e) => setIsSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  type="text"
                  placeholder="Cari layanan..."
                  className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 text-white px-4 py-2 pr-10 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300 placeholder-gray-400"
                />
                <FaSearch
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-amber-300 transition-colors cursor-pointer"
                  onClick={handleSearch}
                />
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsMenuOpen((isMenuOpen) => !isMenuOpen)}
                className="cursor-pointer bg-gradient-to-br from-amber-400 to-amber-600 p-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isMenuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FaTimes className="h-5 w-5 text-black" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="open"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FaBars className="h-5 w-5 text-black" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                  duration: 0.3,
                }}
                className="lg:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-md border-b border-amber-400/20 z-50"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.1, duration: 0.2 }}
                  className="px-4 py-6 space-y-4"
                >
                  {/* Mobile Search */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: 0.15, duration: 0.25 }}
                    className="relative mb-6"
                  >
                    <input
                      value={isSearchQuery}
                      onChange={(e) => setIsSearchQuery(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                      type="text"
                      placeholder="Cari layanan..."
                      className="w-full bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 text-white px-4 py-3 pr-10 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300 placeholder-gray-400"
                    />
                    <FaSearch
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer hover:text-amber-300 transition-colors duration-200"
                      onClick={handleSearch}
                    />
                  </motion.div>

                  {/* Mobile Navigation Links */}
                  <div className="space-y-2">
                    {getNavItems().map((item, index) => (
                      <motion.div
                        key={item.path}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        transition={{
                          delay: 0.2 + index * 0.05,
                          duration: 0.25,
                          ease: "easeOut",
                        }}
                      >
                        <Link
                          href={item.path}
                          onClick={() => setIsMenuOpen(false)}
                          className="block text-white hover:text-amber-300 transition-all duration-300 font-medium py-3 px-4 rounded-lg hover:bg-gray-800/30 hover:scale-105 transform"
                        >
                          {item.name}
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </motion.header>
  );
};

export default Header;
