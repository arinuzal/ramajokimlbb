"use client";

import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";
import { scaleUpItem } from "@/utils/motionVariants";

const CTABanner = () => {
  return (
    <div>
      <div className="absolute inset-0">
        <Image
          src="/images/footerBanner.jpg"
          alt="CTA Background"
          width={1920}
          height={600}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80"></div>
      </div>

      <motion.div
        variants={scaleUpItem}
        initial="hidden"
        whileInView="visible"
        className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8"
      >
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
          Siap Naik <span className="text-amber-300">Rank?</span>
        </h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Bergabunglah dengan ratusan player yang sudah merasakan layanan joki
          terpercaya kami
        </p>
        <Link
          href="https://wa.me/62895392141031?text=Halo%20kak%2C%20mau%20joki%20mlbb"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-black px-8 py-4 rounded-full font-bold text-xl transition-all duration-300 shadow-2xl hover:shadow-amber-400/25 transform hover:scale-105"
        >
          <FaWhatsapp className="text-2xl" />
          Mulai Joki Sekarang
          <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>
    </div>
  );
};
export default CTABanner;
