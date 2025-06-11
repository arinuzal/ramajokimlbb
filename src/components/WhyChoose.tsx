"use client";

import { features } from "@/utils/constant";
import { fadeInUpContainer, scaleUpItem } from "@/utils/motionVariants";
import { motion } from "framer-motion";

const WhyChoose = () => {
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
            🌟 Mengapa Memilih Kami
          </span>
        </div>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
          Keunggulan <span className="text-amber-300">Layanan</span>
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
          Keunggulan layanan kami yang membuat klien selalu puas dan kembali
          lagi
        </p>
      </div>

      <motion.div
        variants={scaleUpItem}
        initial="hidden"
        whileInView="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {features.map((feature, index) => (
          <div
            key={index}
            className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50 hover:border-amber-400/30 transition-all duration-300 hover:transform hover:scale-105"
          >
            <div className="flex items-start mb-6">
              <div
                className={`bg-gradient-to-br ${feature.color} p-4 rounded-xl mr-4 shadow-lg`}
              >
                <feature.icon className="text-white text-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <div className="w-12 h-1 bg-amber-400 rounded-full"></div>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              {feature.description}
            </p>

            {/* Hover effect background */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/5 to-amber-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
};
export default WhyChoose;
