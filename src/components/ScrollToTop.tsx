"use client";

import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      const scrollThreshold = document.documentElement.scrollHeight * 0.2;
      setIsVisible(window.scrollY > scrollThreshold);
    };

    window.addEventListener("scroll", toggleVisibility);

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="z-50 fixed bottom-4 right-7 bg-gray-950 border-2 border-amber-300 hover:border-amber-500 p-4 cursor-pointer rounded-2xl transition-all duration-300 hover:scale-110 shadow-lg"
      aria-label="Scroll to top"
    >
      <FaArrowUp className="text-amber-300" />
    </button>
  );
};

export default ScrollToTop;
