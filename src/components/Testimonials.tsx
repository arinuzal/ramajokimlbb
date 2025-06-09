"use client";

import { testimonials } from "@/utils/constant";
import { FaCheckCircle, FaQuoteLeft, FaStar } from "react-icons/fa";
import { motion } from "framer-motion";
import { fadeInUpContainer, fadeInUpItem } from "@/utils/motionVariants";

const Testimonials = () => {
  return (
    <motion.div
      variants={fadeInUpContainer}
      initial="hidden"
      whileInView="visible"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="text-center mb-16 lg:mb-20">
        <div className="inline-block px-4 py-2 bg-amber-400/20 backdrop-blur-sm rounded-full border border-amber-400/30 mb-6">
          <span className="text-amber-300 font-semibold text-sm">
            💬 Testimoni
          </span>
        </div>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
          Kata <span className="text-amber-300">Mereka</span>
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
          Apa kata mereka tentang pengalaman menggunakan layanan joki kami
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <motion.div
            variants={fadeInUpItem}
            key={index}
            className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50 hover:border-amber-400/30 transition-all duration-300 hover:transform hover:scale-105"
          >
            {/* Quote Icon */}
            <FaQuoteLeft className="text-amber-400/30 text-3xl mb-6" />

            {/* Rating */}
            <div className="flex mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <FaStar key={i} className="text-amber-400 text-lg" />
              ))}
            </div>

            {/* Review */}
            <p className="text-gray-300 text-lg leading-relaxed mb-6 italic">
              {testimonial.review}
            </p>

            {/* Rank Progress */}
            <div className="bg-gradient-to-r from-amber-400/10 to-amber-600/10 p-3 rounded-lg mb-6">
              <div className="flex items-center gap-2 text-amber-300 font-semibold">
                <FaCheckCircle className="text-sm" />
                <span className="text-sm">{testimonial.rank}</span>
              </div>
            </div>

            {/* Profile */}
            <div className="flex items-center">
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center mr-4 shadow-lg">
                <span className="text-black font-bold text-xl">
                  {testimonial.avatar}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">
                  {testimonial.name}
                </h3>
                <p className="text-gray-400 text-sm">
                  {testimonial.profession}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
export default Testimonials;
