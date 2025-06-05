"use client";

import { FiCalendar, FiClock, FiTarget } from "react-icons/fi";
import { motion } from "framer-motion";
import Header from "@/components/Header";

export default function About() {
  return (
    <main className="bg-gray-950">
      <Header />
      <section className="py-30 bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col lg:flex-row items-center gap-12"
          >
            <div className="lg:w-1/2">
              <div className="relative rounded-xl overflow-hidden shadow-lg aspect-square w-full border-2 border-gray-700">
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{
                      rotateY: [0, 360],
                      rotateX: [0, 360],
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="text-4xl font-bold text-blue-400 bg-gray-900 bg-opacity-70 px-6 py-4 rounded-lg"
                  >
                    RamaJokiMLBB
                  </motion.div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Tentang Kami
              </h1>
              <p className="text-lg text-gray-300 mb-6">
                Di <span className="text-blue-400">RamaJokiMLBB</span>, kami
                hadir untuk membantu bisnismu tumbuh di era digital yang terus
                berkembang. Berbekal pengalaman dan semangat inovasi, kami
                menciptakan solusi digital yang bukan hanya modern, tapi juga
                berfokus pada hasil nyata. Kami percaya bahwa teknologi adalah
                pintu menuju peluang tak terbatas. Dengan tim yang ahli di
                bidang desain, pengembangan, dan strategi digital, kami siap
                menjadi mitra terbaikmu dalam menciptakan transformasi digital
                yang berdampak.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-gray-800 p-6 rounded-lg text-center border border-gray-700"
                >
                  <FiTarget className="text-green-500 text-3xl mx-auto mb-3" />
                  <h3 className="text-xl font-bold mb-1 text-white">100%</h3>
                  <p className="text-gray-400">Kepuasan Klien</p>
                </motion.div>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-gray-800 p-6 rounded-lg text-center border border-gray-700"
                >
                  <FiClock className="text-purple-500 text-3xl mx-auto mb-3" />
                  <h3 className="text-xl font-bold mb-1 text-white">24/7</h3>
                  <p className="text-gray-400">Dukungan</p>
                </motion.div>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-gray-800 p-6 rounded-lg text-center border border-gray-700"
                >
                  <FiCalendar className="text-blue-500 text-3xl mx-auto mb-3" />
                  <h3 className="text-xl font-bold mb-1 text-white">100%</h3>
                  <p className="text-gray-400">Tepat Waktu</p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      {/* <section className="py-20 bg-gray-950">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Keahlian Kami
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Berbagai teknologi yang kami kuasai untuk memberikan solusi
              terbaik.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { name: "HTML" },
              { name: "CSS" },
              { name: "JavaScript" },
              { name: "React.js" },
              { name: "Next.js" },
              { name: "Node.js" },
              { name: "Express.js" },
              { name: "Laravel" },
              { name: "Tailwind CSS" },
              { name: "Prisma ORM" },
              { name: "MySQL" },
              { name: "Git" },
            ].map((skill, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-800 p-4 rounded-lg shadow-md text-center border border-gray-700"
              >
                <h3 className="text-md font-medium text-white">{skill.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}
    </main>
  );
}
