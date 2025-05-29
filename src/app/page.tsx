"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  FaChevronDown,
  FaChevronUp,
  FaClock,
  FaGamepad,
  FaInstagram,
  FaStar,
  FaTiktok,
  FaTrophy,
  FaUsers,
  FaWhatsapp,
  FaPlay,
  FaArrowRight,
  FaQuoteLeft,
  FaCheckCircle,
} from "react-icons/fa";
import { FaShield } from "react-icons/fa6";

const Page = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const socialMediaLink = [
    {
      name: "WhatsApp",
      path: "https://wa.me/62895392141031?text=Halo%20kak%2C%20mau%20joki%20mlbb",
      icon: FaWhatsapp,
      color: "bg-green-600 hover:bg-green-700",
    },
    {
      name: "Tiktok",
      path: "https://www.tiktok.com/@arnzl.code",
      icon: FaTiktok,
      color: "bg-gray-800 hover:bg-black",
    },
    {
      name: "Instagram",
      path: "https://www.instagram.com/arnzlrd",
      icon: FaInstagram,
      color: "bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700",
    },
  ];

  const features = [
    {
      icon: FaGamepad,
      title: "Player Profesional",
      description: "Joki dilakukan oleh player berpengalaman dengan skill tinggi",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: FaTrophy,
      title: "Rank Terjamin",
      description: "Garansi naik rank sesuai target yang diinginkan",
      color: "from-yellow-500 to-amber-600",
    },
    {
      icon: FaShield,
      title: "100% Aman",
      description: "Account aman, tidak ada resiko banned atau suspend",
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: FaClock,
      title: "Pengerjaan Cepat",
      description: "Proses joki cepat dengan waktu yang telah disepakati",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: FaStar,
      title: "Harga Terjangkau",
      description: "Tarif kompetitif dengan kualitas service terbaik",
      color: "from-orange-500 to-red-600",
    },
    {
      icon: FaUsers,
      title: "Trusted Service",
      description: "Sudah dipercaya ratusan customer di seluruh Indonesia",
      color: "from-indigo-500 to-purple-600",
    },
  ];

  const testimonials = [
    {
      name: "Kevin Sanjaya",
      profession: "Programmer",
      review: "Service bagus banget! Dari Epic langsung naik ke Mythic dalam 2 hari. Recommended!",
      rating: 5,
      avatar: "K",
      rank: "Epic → Mythic",
    },
    {
      name: "Budi Santoso",
      profession: "Mahasiswa",
      review: "Pelayanan ramah, joki cepat, dan harga terjangkau. Pasti order lagi!",
      rating: 5,
      avatar: "B",
      rank: "Legend → Mythic",
    },
    {
      name: "Sari Dewi",
      profession: "Karyawan",
      review: "Sudah 3x order disini, selalu puas dengan hasilnya. Terima kasih!",
      rating: 5,
      avatar: "S",
      rank: "Master → Mythic",
    },
  ];

  const faqData = [
    {
      question: "Berapa lama waktu pengerjaan joki?",
      answer: "Waktu pengerjaan bervariasi tergantung rank awal dan target.",
    },
    {
      question: "Apakah akun saya aman?",
      answer: "100% aman! Kami bermain secara natural tanpa cheat/script. Tidak ada riwayat akun customer yang kena banned selama beroperasi.",
    },
    {
      question: "Bagaimana cara pembayaran?",
      answer: "Kami menerima pembayaran melalui transfer bank, e-wallet (OVO, DANA, GoPay), dan pulsa. Pembayaran 50% di muka, sisanya setelah target tercapai.",
    },
    {
      question: "Bisakah saya memantau progress joki?",
      answer: "Tentu! Kami akan memberikan update progress harian melalui WhatsApp berupa screenshot rank dan match history terbaru.",
    },
    {
      question: "Apakah joki dilakukan 24 jam?",
      answer: "Ya. Kami bermain sampai target tercapai dengan waktu istirahat yang wajar untuk menjaga performa.",
    },
    {
      question: "Minimal rank berapa untuk bisa joki?",
      answer: "Kami menerima joki mulai dari rank Warrior hingga Mythical Glory. Tidak ada batasan rank minimal.",
    },
    {
      question: "Bagaimana jika akun saya sudah punya skin mahal?",
      answer: "Tidak masalah! Justru kami lebih hati-hati dengan akun yang memiliki aset berharga. Akun dengan skin mahal akan ditangani oleh joki profesional kami.",
    },
  ];

  const serviceCards = [
    {
      title: "Joki Eceran",
      subtitle: "Rank per match",
      href: "/joki-eceran",
      gradient: "from-blue-600 to-purple-700",
      icon: FaGamepad,
    },
    {
      title: "Joki Paketan",
      subtitle: "Paket hemat",
      href: "/joki-paketan",
      gradient: "from-green-600 to-teal-700",
      icon: FaStar,
    },
    {
      title: "Joki Gendong",
      subtitle: "Main bareng penjoki",
      href: "/joki-gendong",
      gradient: "from-red-600 to-pink-700",
      icon: FaUsers,
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <Header />
          
          {/* Background Image dengan Overlay */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/mainBanner.jpg"
              alt="MLBB Background"
              width={1920}
              height={1080}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60"></div>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Column - Text Content */}
              <div className="text-center lg:text-left space-y-8">
                <div className="space-y-6">
                  <div className="inline-block px-4 py-2 bg-amber-400/20 backdrop-blur-sm rounded-full border border-amber-400/30">
                    <span className="text-amber-300 font-semibold text-sm">🏆 #1 Joki Service Indonesia</span>
                  </div>
                  
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                    <span className="text-white">Rama</span>
                    <span className="text-amber-300">Joki</span>
                    <br />
                    <span className="text-white text-4xl sm:text-5xl lg:text-6xl">MLBB</span>
                  </h1>
                  
                  <p className="text-xl sm:text-2xl text-gray-300 leading-relaxed max-w-2xl">
                    Layanan joki Mobile Legends profesional dengan 
                    <span className="text-amber-300 font-semibold"> harga terjangkau</span>. 
                    Tingkatkan rankmu sekarang juga!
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
                    href="#priceJockey"
                    className="group inline-flex items-center justify-center gap-3 bg-transparent border-2 border-white/30 hover:border-amber-400 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 backdrop-blur-sm hover:bg-white/10"
                  >
                    <FaPlay className="text-sm" />
                    Lihat Paket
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
              <div className="space-y-6">
                <div className="text-center lg:text-left mb-8">
                  <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                    Pilih Layanan Kami
                  </h2>
                  <p className="text-gray-400">
                    Berbagai paket joki sesuai kebutuhan Anda
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {serviceCards.slice(0, 2).map((card,) => (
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
                    {/* <serviceCards[2].icon className="text-amber-300 text-4xl mb-4" /> */}
                    <span className="text-white font-bold text-2xl lg:text-3xl mb-2">
                      {serviceCards[2].title}
                    </span>
                    <span className="text-gray-300 text-base">
                      {serviceCards[2].subtitle}
                    </span>
                  </div>
                </Link>
              </div>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20 pt-12 border-t border-white/10">
              {[
                { number: "500+", label: "Happy Customers" },
                { number: "24/7", label: "Customer Support" },
                { number: "99%", label: "Success Rate" },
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
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-amber-400 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section id="priceJockey" className="py-20 lg:py-32 bg-gradient-to-b from-gray-900 to-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 lg:mb-20">
              <div className="inline-block px-4 py-2 bg-amber-400/20 backdrop-blur-sm rounded-full border border-amber-400/30 mb-6">
                <span className="text-amber-300 font-semibold text-sm">🌟 Mengapa Memilih Kami</span>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                Keunggulan <span className="text-amber-300">Layanan</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                Keunggulan layanan kami yang membuat klien selalu puas dan kembali lagi
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50 hover:border-amber-400/30 transition-all duration-300 hover:transform hover:scale-105"
                >
                  <div className="flex items-start mb-6">
                    <div className={`bg-gradient-to-br ${feature.color} p-4 rounded-xl mr-4 shadow-lg`}>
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
            </div>
          </div>
        </section>

        {/* Client Testimonials Section */}
        <section className="py-20 lg:py-32 bg-gradient-to-b from-black to-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 lg:mb-20">
              <div className="inline-block px-4 py-2 bg-amber-400/20 backdrop-blur-sm rounded-full border border-amber-400/30 mb-6">
                <span className="text-amber-300 font-semibold text-sm">💬 Testimoni</span>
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
                <div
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
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner Section */}
        <section className="relative py-20 overflow-hidden">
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
          
          <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Siap Naik <span className="text-amber-300">Rank?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Bergabunglah dengan ratusan player yang sudah merasakan layanan joki terpercaya kami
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
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 lg:py-32 bg-gradient-to-b from-gray-900 to-black">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 lg:mb-20">
              <div className="inline-block px-4 py-2 bg-amber-400/20 backdrop-blur-sm rounded-full border border-amber-400/30 mb-6">
                <span className="text-amber-300 font-semibold text-sm">❓ FAQ</span>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                Pertanyaan <span className="text-amber-300">Umum</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                Kami tahu bahwa Anda mungkin memiliki pertanyaan sebelum menggunakan layanan kami
              </p>
            </div>

            <div className="space-y-4">
              {faqData.map((faq, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-amber-400/30 transition-all duration-300 overflow-hidden"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-700/20 transition-colors duration-300"
                  >
                    <h3 className="text-xl font-semibold text-white pr-4">
                      {faq.question}
                    </h3>
                    <div className="flex-shrink-0 bg-amber-400/20 p-2 rounded-full">
                      {openFAQ === index ? (
                        <FaChevronUp className="text-amber-300 text-lg" />
                      ) : (
                        <FaChevronDown className="text-amber-300 text-lg" />
                      )}
                    </div>
                  </button>

                  {openFAQ === index && (
                    <div className="px-8 pb-6 border-t border-gray-700/50">
                      <div className="pt-6">
                        <p className="text-gray-300 text-lg leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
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
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Page;