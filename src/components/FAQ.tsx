"use client";

import { faqData } from "@/utils/constant";
import Link from "next/link";
import { useState } from "react";
import {
  FaArrowRight,
  FaChevronDown,
  FaWhatsapp,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { fadeInUpContainer } from "@/utils/motionVariants";

const faqItemVariants = {
  hidden: { 
    opacity: 0, 
    y: 20,
    scale: 0.95
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94],
      type: "tween"
    }
  }
};

// Animasi untuk chevron icon
const chevronVariants = {
  open: {
    rotate: 180,
    transition: {
      duration: 0.3,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  },
  closed: {
    rotate: 0,
    transition: {
      duration: 0.3,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
};

// Animasi untuk konten FAQ
const contentVariants = {
  hidden: {
    opacity: 0,
    height: 0,
    y: -10,
    transition: {
      duration: 0.3,
      ease: [0.25, 0.46, 0.45, 0.94],
      when: "afterChildren"
    }
  },
  visible: {
    opacity: 1,
    height: "auto",
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94],
      when: "beforeChildren",
      staggerChildren: 0.1
    }
  }
};

// Animasi untuk teks jawaban
const answerVariants = {
  hidden: {
    opacity: 0,
    y: 10
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  }
};

const FAQ = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };
  return (
    <motion.div
      variants={fadeInUpContainer}
      initial="hidden"
      whileInView="visible"
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="text-center mb-16 lg:mb-20">
        <div className="inline-block px-4 py-2 bg-amber-400/20 backdrop-blur-sm rounded-full border border-amber-400/30 mb-6">
          <span className="text-amber-300 font-semibold text-sm">❓ FAQ</span>
        </div>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
          Pertanyaan <span className="text-amber-300">Umum</span>
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
          Kami tahu bahwa Anda mungkin memiliki pertanyaan sebelum menggunakan
          layanan kami
        </p>
      </div>

      <div className="space-y-4">
  {faqData.map((faq, index) => (
    <motion.div
      variants={faqItemVariants}
      initial="hidden"
      animate="visible"
      key={index}
      className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 overflow-hidden"
      whileHover={{
        borderColor: "rgba(251, 191, 36, 0.3)",
        scale: 1.02,
        transition: {
          duration: 0.2,
          ease: "easeOut"
        }
      }}
      whileTap={{ scale: 0.98 }}
    >
      <motion.button
        onClick={() => toggleFAQ(index)}
        className="cursor-pointer w-full px-8 py-6 text-left flex items-center justify-between transition-colors duration-300"
        whileHover={{
          backgroundColor: "rgba(55, 65, 81, 0.2)"
        }}
      >
        <h3 className="text-xl font-semibold text-white pr-4">
          {faq.question}
        </h3>
        
        <motion.div 
          className="flex-shrink-0 bg-amber-400/20 p-2 rounded-full"
          whileHover={{ 
            backgroundColor: "rgba(251, 191, 36, 0.3)",
            scale: 1.1 
          }}
        >
          <motion.div
            variants={chevronVariants}
            animate={openFAQ === index ? "open" : "closed"}
          >
            <FaChevronDown className="text-amber-300 text-lg" />
          </motion.div>
        </motion.div>
      </motion.button>

      <AnimatePresence initial={false}>
        {openFAQ === index && (
          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="overflow-hidden border-t border-gray-700/50"
          >
            <motion.div 
              variants={answerVariants}
              className="px-8 py-6"
            >
              <p className="text-gray-300 text-lg leading-relaxed">
                {faq.answer}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  ))}
</div>

      {/* Contact CTA */}
      <div className="mt-16 text-center">
        <div className="bg-gradient-to-br from-amber-400/10 to-amber-600/10 backdrop-blur-sm p-8 lg:p-12 rounded-2xl border border-amber-400/20">
          <h3 className="text-2xl lg:text-3xl font-bold text-amber-300 mb-4">
            Masih ada pertanyaan lain?
          </h3>
          <p className="text-gray-300 text-lg lg:text-xl mb-8 max-w-2xl mx-auto">
            Tim customer service kami siap membantu Anda 24/7 melalui WhatsApp
          </p>
          <Link
            href="https://wa.me/62895392141031?text=Halo%20kak%2C%20mau%20tanya%20tentang%20joki%20mlbb"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <FaWhatsapp className="text-xl" />
            Hubungi Kami
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
export default FAQ;
