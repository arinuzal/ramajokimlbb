"use client";

import { FiTarget, FiShield, FiZap } from "react-icons/fi";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTABanner from "@/components/CTABanner";
import { fadeInUpContainer } from "@/utils/motionVariants";

export default function About() {
  return (
    <main className="bg-gray-950">
      <Header />
      <section className="py-25">
        <div className="container mx-auto px-4">
          <motion.div
            variants={fadeInUpContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row items-center gap-12"
          >
            <div className="lg:w-1/2 w-full max-w-md lg:max-w-none">
              <div className="relative rounded-xl overflow-hidden shadow-2xl aspect-square w-full border-2 border-blue-500 bg-gradient-to-br from-blue-900 to-purple-900">
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{
                      rotateY: [0, 360],
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="text-center"
                  >
                    <div className="text-6xl mb-4">🎮</div>
                    <div className="text-3xl font-bold text-blue-300 bg-gray-900 bg-opacity-80 px-6 py-4 rounded-lg backdrop-blur-sm">
                      RamaJokiMLBB
                    </div>
                    <div className="text-amber-300 font-semibold mt-2 text-lg">
                      Pro Joki Service
                    </div>
                  </motion.div>
                </div>
                <div className="absolute top-4 right-4">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="text-2xl"
                  >
                    ⭐
                  </motion.div>
                </div>
                {/* Corner Decorations */}
                <div className="absolute bottom-4 left-4">
                  <motion.div
                    animate={{
                      rotate: [0, 180, 360],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="text-xl text-blue-300"
                  >
                    ⚡
                  </motion.div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                  Tentang{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                    RamaJokiMLBB
                  </span>
                </h1>
                <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                  Selamat datang di{" "}
                  <span className="text-amber-300 font-semibold">
                    RamaJokiMLBB
                  </span>
                  , layanan joki Mobile Legends terpercaya dan profesional! Kami
                  hadir untuk membantu para gamers mencapai rank impian mereka
                  dengan layanan berkualitas tinggi.
                </p>
                <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                  Dengan tim player berpengalaman dan track record yang
                  terbukti, kami berkomitmen memberikan hasil terbaik dengan
                  keamanan akun yang terjamin 100%.
                  <span className="text-blue-300 font-semibold">
                    {" "}
                    Your rank, our mission!
                  </span>
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-green-800 to-green-900 p-6 rounded-lg text-center border border-green-600 shadow-lg">
                    <FiTarget className="text-green-300 text-3xl mx-auto mb-3" />
                    <h3 className="text-xl font-bold mb-1 text-white">100%</h3>
                    <p className="text-green-200">Win Rate Tinggi</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-800 to-purple-900 p-6 rounded-lg text-center border border-purple-600 shadow-lg">
                    <FiShield className="text-purple-300 text-3xl mx-auto mb-3" />
                    <h3 className="text-xl font-bold mb-1 text-white">100%</h3>
                    <p className="text-purple-200">Akun Aman</p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-800 to-blue-900 p-6 rounded-lg text-center border border-blue-600 shadow-lg">
                    <FiZap className="text-blue-300 text-3xl mx-auto mb-3" />
                    <h3 className="text-xl font-bold mb-1 text-white">24/7</h3>
                    <p className="text-blue-200">Fast Service</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner Section */}
      <section className="relative py-20 overflow-hidden">
        <CTABanner />
      </section>
      <Footer />
    </main>
  );
}
