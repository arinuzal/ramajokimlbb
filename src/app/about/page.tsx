"use client";

import {
  FiStar,
  FiClock,
  FiTarget,
  FiTrendingUp,
  FiShield,
  FiZap,
} from "react-icons/fi";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <main className="bg-gray-950">
      <Header />
      <section className="py-25 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col lg:flex-row items-center gap-12"
          >
            <div className="lg:w-1/2">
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
              </div>
            </div>
            <div className="lg:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                  Tentang <span className="text-blue-400">RamaJokiMLBB</span>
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
                  <motion.div
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="bg-gradient-to-br from-green-800 to-green-900 p-6 rounded-lg text-center border border-green-600 shadow-lg"
                  >
                    <FiTarget className="text-green-300 text-3xl mx-auto mb-3" />
                    <h3 className="text-xl font-bold mb-1 text-white">100%</h3>
                    <p className="text-green-200">Win Rate Tinggi</p>
                  </motion.div>
                  <motion.div
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="bg-gradient-to-br from-purple-800 to-purple-900 p-6 rounded-lg text-center border border-purple-600 shadow-lg"
                  >
                    <FiShield className="text-purple-300 text-3xl mx-auto mb-3" />
                    <h3 className="text-xl font-bold mb-1 text-white">100%</h3>
                    <p className="text-purple-200">Akun Aman</p>
                  </motion.div>
                  <motion.div
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="bg-gradient-to-br from-blue-800 to-blue-900 p-6 rounded-lg text-center border border-blue-600 shadow-lg"
                  >
                    <FiZap className="text-blue-300 text-3xl mx-auto mb-3" />
                    <h3 className="text-xl font-bold mb-1 text-white">24/7</h3>
                    <p className="text-blue-200">Fast Service</p>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Keunggulan Section */}
      <section className="py-20 bg-gray-950">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Mengapa Pilih <span className="text-blue-400">RamaJokiMLBB?</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Berbagai keunggulan yang membuat kami menjadi pilihan utama para
              gamers MLBB
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: FiStar,
                title: "Player Profesional",
                desc: "Tim joki berpengalaman dengan skill Mythical Glory+",
                color: "yellow",
              },
              {
                icon: FiTrendingUp,
                title: "Rank Up Cepat",
                desc: "Proses naik rank yang efisien dan konsisten",
                color: "green",
              },
              {
                icon: FiClock,
                title: "Pengerjaan 24/7",
                desc: "Layanan aktif setiap hari tanpa batas waktu",
                color: "blue",
              },
              {
                icon: FiShield,
                title: "Keamanan Terjamin",
                desc: "Login aman, tidak mengubah data akun apapun",
                color: "purple",
              },
              {
                icon: FiTarget,
                title: "Harga Terjangkau",
                desc: "Tarif kompetitif dengan kualitas premium",
                color: "red",
              },
              {
                icon: FiZap,
                title: "Garansi Rank",
                desc: "Jaminan hasil atau uang kembali 100%",
                color: "orange",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className={`bg-gray-800 p-6 rounded-xl shadow-lg border border-${feature.color}-500/30 hover:border-${feature.color}-500/60 transition-all duration-300`}
              >
                <feature.icon
                  className={`text-${feature.color}-400 text-4xl mb-4`}
                />
                <h3 className="text-xl font-bold mb-3 text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-purple-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Pencapaian Kami
            </h2>
            <p className="text-xl text-gray-200">
              Statistik yang membuktikan kualitas layanan kami
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Akun Sukses" },
              { number: "95%+", label: "Win Rate" },
              { number: "24/7", label: "Support" },
              { number: "100%", label: "Kepuasan" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-amber-300 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-200 text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
