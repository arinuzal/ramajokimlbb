"use client";

import { serviceCards } from "@/utils/constant";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";
import { motion } from "framer-motion";
import { fadeInUpContainer, scaleUpItem } from "@/utils/motionVariants";

const allServices = () => {
  const IconUsers = serviceCards[2].icon;

  return (
    <div className="p-8 bg-gray-900">
      {/* Back Button */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors"
      >
        <FaArrowLeft />
        Kembali ke Beranda
      </Link>
      <motion.div
        variants={fadeInUpContainer}
        initial="hidden"
        whileInView="visible"
        className="flex justify-center items-center"
      >
        <div className="space-y-6 w-xl">
          <div className="text-center lg:text-left mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">
              Pilih Layanan Kami
            </h2>
            <p className="text-gray-400">
              Berbagai layanan joki sesuai kebutuhan Anda
            </p>
          </div>

          <motion.div
            variants={scaleUpItem}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {serviceCards.slice(0, 2).map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className={`group relative rounded-2xl overflow-hidden aspect-square bg-gradient-to-br ${card.gradient} hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl`}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
                  <card.icon className="text-amber-300 text-3xl mb-3" />
                  <span className="text-white font-bold text-xl mb-1">
                    {card.title}
                  </span>
                  <span className="text-gray-300 text-sm">{card.subtitle}</span>
                </div>
              </Link>
            ))}
          </motion.div>

          <motion.div variants={scaleUpItem} className="pb-8">
            <Link
              href={serviceCards[2].href}
              className={`group relative rounded-2xl overflow-hidden aspect-[2/1] bg-gradient-to-br ${serviceCards[2].gradient} hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl block`}
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
                <IconUsers className="text-amber-300 text-3xl mb-3" />
                <span className="text-white font-bold text-2xl lg:text-3xl mb-2">
                  {serviceCards[2].title}
                </span>
                <span className="text-gray-300 text-base">
                  {serviceCards[2].subtitle}
                </span>
              </div>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};
export default allServices;
