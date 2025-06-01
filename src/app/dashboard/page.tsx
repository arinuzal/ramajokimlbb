"use client";

import Footer from "@/components/Footer";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  FaArrowRight,
  FaGamepad,
  FaSignOutAlt,
  FaStar,
  FaUsers,
  FaWhatsapp,
} from "react-icons/fa";

const Dashboard = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/sign-in");
    }
  }, [status, router]);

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
            onClick={() => signOut({ callbackUrl: "/" })}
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
};
export default Dashboard;
