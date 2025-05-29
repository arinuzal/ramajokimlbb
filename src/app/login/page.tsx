"use client";

import Footer from "@/components/Footer";
import { signIn, signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import {
  FaGoogle,
  FaGithub,
  FaDiscord,
  FaFacebook,
  FaSignOutAlt,
  FaGamepad,
  FaUsers,
  FaStar,
  FaWhatsapp,
  FaArrowRight,
} from "react-icons/fa";

export default function AuthButton() {
  const { data: session } = useSession();

  if (session?.user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        {/* Header dengan profil user */}
        <div className="pb-10 flex flex-col sm:flex-row justify-between items-center gap-4 p-6 lg:p-12 bg-black/30 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            {session.user.image && (
              <div className="relative">
                <Image
                  src={session.user.image}
                  alt="User Avatar"
                  width={50}
                  height={50}
                  className="w-12 h-12 lg:w-14 lg:h-14 rounded-full border-3 border-amber-400 shadow-lg"
                />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
            )}
            <div>
              <p className="text-gray-300 text-sm">Selamat datang kembali,</p>
              <p className="text-white font-bold text-xl lg:text-2xl">
                <span className="text-amber-300">{session.user.name}</span>
              </p>
            </div>
          </div>
          <button
            onClick={() => signOut()}
            className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-6 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <FaSignOutAlt />
            <span className="font-medium">Logout</span>
          </button>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-6 lg:px-20 py-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Profile Card */}
            <div className="flex justify-center lg:justify-start">
              <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden">
                <div className="bg-gradient-to-r from-amber-400 to-amber-500 p-6">
                  <h1 className="text-black text-2xl lg:text-3xl font-bold text-center">
                    Profile Pengguna
                  </h1>
                </div>
                <div className="p-6 space-y-6">
                  <div className="text-center">
                    {session.user.image && (
                      <Image
                        src={session.user.image}
                        alt="User Avatar"
                        width={80}
                        height={80}
                        className="w-20 h-20 rounded-full border-4 border-amber-400 mx-auto mb-4 shadow-lg"
                      />
                    )}
                  </div>
                  <div className="space-y-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="text-gray-500 font-semibold text-sm uppercase tracking-wide">
                        Nama Lengkap
                      </h3>
                      <p className="text-gray-800 font-medium text-lg">
                        {session.user.name}
                      </p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="text-gray-500 font-semibold text-sm uppercase tracking-wide">
                        Email Address
                      </h3>
                      <p className="text-gray-800 font-medium text-lg break-all">
                        {session.user.email}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Joki Services */}
            <div className="space-y-6">
              <div className="text-center lg:text-left">
                <h1 className="text-white text-3xl lg:text-4xl font-bold mb-2">
                  Layanan Joki
                </h1>
                <p className="text-gray-400 text-lg">
                  Pilih paket joki yang sesuai dengan kebutuhan Anda
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link
                  href="/joki-eceran"
                  className="group relative rounded-2xl overflow-hidden aspect-square bg-gradient-to-br from-blue-600 to-purple-700 hover:from-blue-700 hover:to-purple-800 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                >
                  <div className="absolute inset-0 bg-black/20"></div>
                  <Image
                    src="/images/banner.jpg"
                    alt="Joki Eceran"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover mix-blend-overlay"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
                    <FaGamepad className="text-amber-300 text-2xl mb-2" />
                    <span className="text-white font-bold text-xl mb-1">
                      Joki Eceran
                    </span>
                    <span className="text-gray-300 text-sm">
                      Rank per match
                    </span>
                  </div>
                </Link>

                <Link
                  href="/joki-paketan"
                  className="group relative rounded-2xl overflow-hidden aspect-square bg-gradient-to-br from-green-600 to-teal-700 hover:from-green-700 hover:to-teal-800 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                >
                  <div className="absolute inset-0 bg-black/20"></div>
                  <Image
                    src="/images/banner.jpg"
                    alt="Joki Paketan"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover mix-blend-overlay"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
                    <FaStar className="text-amber-300 text-2xl mb-2" />
                    <span className="text-white font-bold text-xl mb-1">
                      Joki Paketan
                    </span>
                    <span className="text-gray-300 text-sm">Paket hemat</span>
                  </div>
                </Link>
              </div>

              <Link
                href="/joki-gendong"
                className="group relative rounded-2xl overflow-hidden aspect-[2/1] bg-gradient-to-br from-red-600 to-pink-700 hover:from-red-700 hover:to-pink-800 transition-all duration-300 hover:scale-105 hover:shadow-2xl block"
              >
                <div className="absolute inset-0 bg-black/20"></div>
                <Image
                  src="/images/banner.jpg"
                  alt="Joki Gendong"
                  width={600}
                  height={300}
                  className="w-full h-full object-cover mix-blend-overlay"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
                  <FaUsers className="text-amber-300 text-3xl mb-3" />
                  <span className="text-white font-bold text-2xl lg:text-3xl mb-2">
                    Joki Gendong
                  </span>
                  <span className="text-gray-300 text-base">
                    Main bareng dengan pro player
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>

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
              Bergabunglah dengan ratusan player yang sudah merasakan layanan
              joki terpercaya kami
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

        <Footer />
      </div>
    );
  }

  const providers = [
    {
      name: "Google",
      icon: FaGoogle,
      color:
        "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800",
      description: "Login dengan akun Google",
    },
    {
      name: "GitHub",
      icon: FaGithub,
      color:
        "bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black",
      description: "Login dengan akun GitHub",
    },
    {
      name: "Discord",
      icon: FaDiscord,
      color:
        "bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800",
      description: "Login dengan akun Discord",
    },
    {
      name: "Facebook",
      icon: FaFacebook,
      color:
        "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800",
      description: "Login dengan akun Facebook",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Rama<span className="text-amber-300">Joki</span>MLBB
          </h1>
          <p className="text-gray-400 text-lg">
            Masuk untuk mengakses layanan joki terbaik
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
          <h3 className="text-2xl font-bold text-center text-white mb-6">
            Pilih Metode Login
          </h3>

          <div className="space-y-4">
            {providers.map((provider) => (
              <button
                key={provider.name}
                onClick={() => signIn(provider.name.toLowerCase())}
                className={`w-full flex items-center justify-center gap-3 text-white px-6 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 ${provider.color}`}
              >
                <provider.icon className="text-xl" />
                <div className="text-left">
                  <div className="font-semibold">
                    Continue with {provider.name}
                  </div>
                  <div className="text-sm opacity-80">
                    {provider.description}
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-6 text-center">
            <p className="text-gray-400 text-sm">
              Dengan masuk, Anda menyetujui syarat dan ketentuan kami
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
