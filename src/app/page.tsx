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
} from "react-icons/fa";
import { FaShield } from "react-icons/fa6";

const Page = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const socialMediaLink = [
    {
      name: "WhatsApp",
      path: "https://wa.me/62895392141031?text=Halo%20kak%2C%20mau%20joki%20mlbb",
      icon: FaWhatsapp,
    },
    {
      name: "Tiktok",
      path: "https://www.tiktok.com/@arnzl.code",
      icon: FaTiktok,
    },
    {
      name: "Instagram",
      path: "https://www.instagram.com/arnzlrd",
      icon: FaInstagram,
    },
  ];

  const features = [
    {
      icon: FaGamepad,
      title: "Player Profesional",
      description:
        "Joki dilakukan oleh player berpengalaman dengan skill tinggi",
    },
    {
      icon: FaTrophy,
      title: "Rank Terjamin",
      description: "Garansi naik rank sesuai target yang diinginkan",
    },
    {
      icon: FaShield,
      title: "100% Aman",
      description: "Account aman, tidak ada resiko banned atau suspend",
    },
    {
      icon: FaClock,
      title: "Pengerjaan Cepat",
      description: "Proses joki cepat dengan waktu yang telah disepakati",
    },
    {
      icon: FaStar,
      title: "Harga Terjangkau",
      description: "Tarif kompetitif dengan kualitas service terbaik",
    },
    {
      icon: FaUsers,
      title: "Trusted Service",
      description: "Sudah dipercaya ribuan customer di seluruh Indonesia",
    },
  ];

  const testimonials = [
    {
      name: "Kevin Sanjaya",
      profession: "Programmer",
      review:
        "Service bagus banget! Dari Epic langsung naik ke Mythic dalam 2 hari. Recommended!",
      rating: 5,
    },
    {
      name: "Budi Santoso",
      profession: "Mahasiswa",
      review:
        "Pelayanan ramah, joki cepat, dan harga terjangkau. Pasti order lagi!",
      rating: 5,
    },
    {
      name: "Sari Dewi",
      profession: "Karyawan",
      review:
        "Sudah 3x order disini, selalu puas dengan hasilnya. Terima kasih!",
      rating: 5,
    },
  ];

  const faqData = [
    {
      question: "Berapa lama waktu pengerjaan joki?",
      answer:
        "Waktu pengerjaan bervariasi tergantung rank awal dan target. Umumnya 1-3 hari untuk naik 1-2 tier. Untuk rank tinggi seperti Mythic, bisa memakan waktu 3-7 hari.",
    },
    {
      question: "Apakah akun saya aman?",
      answer:
        "100% aman! Kami menggunakan VPN dan bermain secara natural tanpa cheat/script. Tidak ada riwayat akun customer yang kena banned selama 5+ tahun beroperasi.",
    },
    {
      question: "Bagaimana cara pembayaran?",
      answer:
        "Kami menerima pembayaran melalui transfer bank, e-wallet (OVO, DANA, GoPay), dan pulsa. Pembayaran 50% di muka, sisanya setelah target tercapai.",
    },
    {
      question: "Apakah ada garansi jika rank turun?",
      answer:
        "Ya! Kami memberikan garansi 7 hari. Jika dalam 7 hari rank turun karena sistem, kami akan menaikkan kembali secara GRATIS.",
    },
    {
      question: "Bisakah saya memantau progress joki?",
      answer:
        "Tentu! Kami akan memberikan update progress harian melalui WhatsApp berupa screenshot rank dan match history terbaru.",
    },
    {
      question: "Apakah joki dilakukan 24 jam?",
      answer:
        "Tidak. Kami bermain secara natural 8-12 jam per hari untuk menghindari deteksi sistem. Joki biasanya dilakukan pada jam 19:00-03:00 WIB.",
    },
    {
      question: "Minimal rank berapa untuk bisa joki?",
      answer:
        "Kami menerima joki mulai dari rank Warrior hingga Mythical Glory. Tidak ada batasan rank minimal, yang penting akun sudah level 8 ke atas.",
    },
    {
      question: "Bagaimana jika akun saya sudah punya skin mahal?",
      answer:
        "Tidak masalah! Justru kami lebih hati-hati dengan akun yang memiliki aset berharga. Akun dengan skin legend/mythic akan ditangani oleh joki senior kami.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div>
      <main>
        {/* Hero Banner */}
        <section className="relative flex justify-center items-center p-3 sm:p-6 mb-8">
          <div className="relative w-full max-w-8xl">
            <Header />
            <div className="relative">
              {/* Main Banner Image */}
              <div className="relative overflow-hidden rounded-2xl sm:rounded-4xl">
                <Image
                  src="/images/mainBanner.jpg"
                  alt="banner"
                  width={1100}
                  height={500}
                  className="w-full h-64 sm:h-80 md:h-96 lg:h-[500px]"
                />

                {/* Custom clip path untuk potongan melengkung */}
                <div
                  className="absolute -bottom-4 sm:-bottom-6 md:-bottom-6 left-1/2 transform -translate-x-1/2 w-56 h-16 sm:h-20 md:h-32 bg-black"
                  style={{
                    clipPath: "ellipse(50% 100% at 50% 100%)",
                    borderBottomLeftRadius: "40px",
                    borderBottomRightRadius: "40px",
                  }}
                ></div>
              </div>

              {/* Lingkaran dekoratif */}
              <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
                <div className="relative animate-bounce">
                  <div className="bg-amber-400 rounded-full w-24 h-24 shadow-lg border-4 border-amber-500"></div>
                  <div className="absolute inset-4 bg-amber-500 rounded-full"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-amber-300 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="relative z-10 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-2 gap-12">
            {/* Left Column - Text Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-amber-400 leading-tight">
                  RamaJokiMLBB
                </h1>
                <p className="text-lg text-gray-300 leading-relaxed">
                  Layanan joki Mobile Legends profesional dengan harga
                  terjangkau. Tingkatkan rankmu sekarang juga!
                </p>
              </div>

              <div>
                <Link
                  href="https://wa.me/62895392141031?text=Halo%20kak%2C%20mau%20joki%20mlbb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-bold hover:bg-amber-400 hover:text-gray-900 transition-all duration-300 border-2 border-amber-400 bg-transparent px-8 py-3 rounded-full text-amber-400 text-lg"
                >
                  Order Joki Sekarang
                </Link>
              </div>

              <div className="space-y-4">
                <h2 className="text-xl font-bold text-gray-300">
                  Hubungi Kami:
                </h2>
                <div className="flex gap-4">
                  {socialMediaLink.map((socialLink) => (
                    <Link
                      key={socialLink.path}
                      href={socialLink.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-gray-800 p-3 hover:bg-amber-400 hover:text-gray-900 transition-colors duration-300"
                      aria-label={socialLink.name}
                    >
                      <socialLink.icon size={24} />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Cards */}
            <div className="grid grid-cols-2 gap-4">
              <Link
                href="/joki-eceran"
                className="group relative rounded-xl overflow-hidden aspect-square"
              >
                <Image
                  src="/images/banner.jpg"
                  alt="Joki Eceran"
                  width={400}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                  <span className="text-amber-400 font-bold text-xl md:text-2xl">
                    Joki Eceran
                  </span>
                </div>
              </Link>

              <Link
                href="/joki-paketan"
                className="group relative rounded-xl overflow-hidden aspect-square"
              >
                <Image
                  src="/images/banner.jpg"
                  alt="Joki Paketan"
                  width={400}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                  <span className="text-amber-400 font-bold text-xl md:text-2xl">
                    Joki Paketan
                  </span>
                </div>
              </Link>

              <Link
                href="/joki-gendong"
                className="group relative rounded-xl overflow-hidden col-span-2 aspect-[2/1]"
              >
                <Image
                  src="/images/banner.jpg"
                  alt="Joki Gendong"
                  width={800}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                  <span className="text-amber-400 font-bold text-2xl md:text-3xl">
                    Joki Gendong
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section*/}
        <section className="bg-gray-900 py-12 sm:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 lg:mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-amber-300 mb-4">
                Mengapa Order di Kami?
              </h2>
              <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
                Keunggulan layanan kami yang membuat klien selalu puas dan
                kembali lagi
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-gray-800 p-6 rounded-xl hover:bg-gray-700 transition-colors duration-300"
                >
                  <div className="flex items-center mb-4">
                    <div className="bg-amber-300 p-3 rounded-full mr-4">
                      <feature.icon className="text-black text-xl" />
                    </div>
                    <h3 className="text-xl font-bold text-white">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Client Testimonials Section */}
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 lg:mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-amber-300 mb-4">
                Testimoni Klien
              </h2>
              <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
                Apa kata mereka tentang pengalaman bekerja dengan kami
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-gray-800 p-6 rounded-xl border-t-4 border-amber-300 hover:transform hover:scale-105 transition-all duration-300"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-amber-300 rounded-full flex items-center justify-center mr-4">
                      <span className="text-black font-bold text-lg">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {testimonial.name}
                      </h3>
                      <p className="text-sm text-gray-400">
                        {testimonial.profession}
                      </p>
                    </div>
                  </div>

                  <div className="flex mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="text-amber-300 text-sm" />
                    ))}
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed italic">
                    {testimonial.review}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Banner Section */}
        <section className="relative flex justify-center items-center p-14">
          <div className="absolute md:top-4 top-8 bg-black px-8 py-2 rounded-4xl border-3 border-amber-300">
            <h1 className="font-bold md:text-7xl text-3xl">RamaJokiMLBB</h1>
          </div>
          <Image
            src="/images/footerBanner.jpg"
            alt="banner"
            width={1100}
            height={500}
            className="footerBanner rounded-4xl border-3 border-amber-300"
          />
        </section>

        {/* FAQ Section */}
        <section className="py-12 sm:py-16 lg:py-20 bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 lg:mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-amber-300 mb-4">
                Pertanyaan yang Sering Diajukan
              </h2>
              <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                Kami tahu bahwa Anda mungkin memiliki pertanyaan sebelum
                menggunakan layanan kami
              </p>
            </div>

            <div className="space-y-4">
              {faqData.map((faq, index) => (
                <div
                  key={index}
                  className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-amber-300 transition-colors duration-300"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-700 transition-colors duration-300"
                  >
                    <h3 className="text-lg font-semibold text-white pr-4">
                      {faq.question}
                    </h3>
                    <div className="flex-shrink-0">
                      {openFAQ === index ? (
                        <FaChevronUp className="text-amber-300 text-lg" />
                      ) : (
                        <FaChevronDown className="text-amber-300 text-lg" />
                      )}
                    </div>
                  </button>

                  {openFAQ === index && (
                    <div className="px-6 pb-4 border-t border-gray-700">
                      <div className="pt-4">
                        <p className="text-gray-300 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <div className="bg-gray-800 p-6 sm:p-8 rounded-xl border border-amber-300">
                <h3 className="text-xl font-bold text-amber-300 mb-3">
                  Masih ada pertanyaan lain?
                </h3>
                <p className="text-gray-300 text-base sm:text-lg mb-4">
                  Tim customer service kami siap membantu Anda 24/7 melalui
                  WhatsApp
                </p>
                <Link
                  href="https://wa.me/62895392141031?text=Halo%20kak%2C%20mau%20tanya%20tentang%20joki%20mlbb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-amber-300 text-black px-6 py-3 rounded-full font-bold hover:bg-amber-400 transition-colors duration-300"
                >
                  <FaWhatsapp className="text-lg" />
                  Hubungi Kami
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
