"use client";

import { serviceCards, socialMediaLink } from "@/utils/constant";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaPlay, FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";
import { fadeInUpContainer, slideInItem } from "@/utils/motionVariants";

const Hero = () => {
  const IconUsers = serviceCards[2].icon;

  return (
    <div>
      {/* Background Image dengan Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/mainBanner.jpg"
          alt="MLBB Background"
          width={1920}
          height={1080}
          priority
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60"></div>
      </div>

      {/* Hero Content */}
      <motion.div
        variants={fadeInUpContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-amber-400/20 backdrop-blur-sm rounded-full border border-amber-400/30">
                <span className="text-amber-300 font-semibold text-sm">
                  🏆 #1 Joki Service Indonesia
                </span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-white">Rama</span>
                <span className="text-amber-300">Joki</span>
                <br />
                <span className="text-white text-4xl sm:text-5xl lg:text-6xl">
                  MLBB
                </span>
              </h1>

              <p className="text-xl sm:text-2xl text-gray-300 leading-relaxed max-w-2xl">
                Layanan joki Mobile Legends profesional dengan
                <span className="text-amber-300 font-semibold">
                  {" "}
                  harga terjangkau
                </span>
                . Tingkatkan rankmu sekarang juga!
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="https://wa.me/62895392141031?text=Halo%20kak%2C%20mau%20joki%20mlbb"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-black px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <FaWhatsapp className="text-xl" />
                Order Joki Sekarang
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/all-services"
                className="group inline-flex items-center justify-center gap-3 bg-transparent border-2 border-white/30 hover:border-amber-400 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 backdrop-blur-sm hover:bg-white/10"
              >
                <FaPlay className="text-sm" />
                Lihat Layanan
              </Link>
            </div>

            {/* Social Media */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-300">
                Hubungi Kami:
              </h3>
              <div className="flex gap-4 justify-center lg:justify-start">
                {socialMediaLink.map((socialLink) => (
                  <Link
                    key={socialLink.path}
                    href={socialLink.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group relative rounded-full p-4 ${socialLink.color} transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110`}
                    aria-label={socialLink.name}
                  >
                    <socialLink.icon size={24} className="text-white" />
                    <span className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                      {socialLink.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Service Cards */}
          <motion.div variants={slideInItem} className="space-y-6">
            <div className="text-center lg:text-left mb-8">
              <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                Pilih Layanan Kami
              </h2>
              <p className="text-gray-400">
                Berbagai paket joki sesuai kebutuhan Anda
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    <span className="text-gray-300 text-sm">
                      {card.subtitle}
                    </span>
                  </div>
                </Link>
              ))}
            </div>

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

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20 pt-12 border-t border-white/10">
          {[
            { number: "500+", label: "Happy Customers" },
            { number: "24/7", label: "Customer Support" },
            { number: "100%", label: "Satisfaction" },
            { number: "2+", label: "Years Experience" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-amber-300 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400 text-sm lg:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-amber-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};
export default Hero;
