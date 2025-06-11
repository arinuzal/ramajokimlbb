"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const toggleVisibility = () => {
      const scrollTop = window.scrollY;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / documentHeight) * 100;
      
      setScrollProgress(progress);
      setIsVisible(scrollTop > 300);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ 
      top: 0, 
      behavior: "smooth" 
    });
  };

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          initial={{ 
            opacity: 0, 
            scale: 0,
            x: 100,
            rotate: 180
          }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            x: 0,
            rotate: 0
          }}
          exit={{ 
            opacity: 0, 
            scale: 0,
            x: 100,
            rotate: -180
          }}
          transition={{ 
            type: "spring",
            stiffness: 260,
            damping: 20,
            mass: 1
          }}
          className="fixed bottom-8 right-8 z-50"
        >
          {/* Progress Ring Background */}
          <div className="relative">
            <svg className="w-14 h-14 -rotate-90 absolute inset-0" viewBox="0 0 36 36">
              <path
                className="text-white/10"
                stroke="currentColor"
                strokeWidth="2"
                fill="transparent"
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <motion.path
                className="text-gradient-to-r from-amber-400 to-orange-500"
                stroke="url(#gradient)"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="transparent"
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: scrollProgress / 100 }}
                transition={{ duration: 0.2 }}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fbbf24" />
                  <stop offset="100%" stopColor="#f97316" />
                </linearGradient>
              </defs>
            </svg>

            {/* Main Button */}
            <motion.button
              whileHover={{ 
                scale: 1.05,
                rotate: [0, -10, 10, 0]
              }}
              whileTap={{ 
                scale: 0.9,
                rotate: 15
              }}
              onClick={scrollToTop}
              className="relative w-14 h-14 bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-full shadow-2xl border border-amber-400/20 backdrop-blur-xl group overflow-hidden cursor-pointer"
              aria-label="Scroll to top"
            >
              {/* Glowing Background Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-amber-400/20 to-orange-500/20 rounded-full opacity-0 group-hover:opacity-100"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />

              {/* Arrow Icon */}
              <motion.div
                className="relative z-10 flex items-center justify-center h-full"
                whileHover={{ y: -1 }}
              >
                <svg 
                  className="w-5 h-5 text-amber-300 group-hover:text-amber-200 transition-colors duration-300" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <motion.path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2.5} 
                    d="M5 10l7-7m0 0l7 7m-7-7v18"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  />
                </svg>
              </motion.div>

              {/* Ripple Effect on Hover */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-amber-300/50"
                initial={{ scale: 1, opacity: 0 }}
                whileHover={{
                  scale: [1, 1.5, 2],
                  opacity: [0, 0.5, 0]
                }}
                transition={{ duration: 0.6 }}
              />
            </motion.button>

            {/* Floating Particles */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-amber-400 rounded-full"
                style={{
                  top: `${20 + i * 15}%`,
                  left: `${20 + i * 20}%`
                }}
                animate={{
                  y: [-20, -40, -20],
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>

          {/* Tooltip */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileHover={{ opacity: 1, x: 0 }}
            className="absolute right-16 top-1/2 -translate-y-1/2 bg-gray-900/90 text-amber-300 text-sm px-3 py-1.5 rounded-lg backdrop-blur-sm border border-amber-400/20 whitespace-nowrap pointer-events-none"
          >
            Kembali ke atas
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-900/90 rotate-45 border-l border-b border-amber-400/20"></div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;