"use client";

import Footer from "@/components/Footer";
// import Header from "@/components/Header";
import { signIn, signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import {
  FaGoogle,
  FaGithub,
  FaDiscord,
  FaFacebook,
  FaSignOutAlt,
} from "react-icons/fa";

export default function AuthButton() {
  const { data: session } = useSession();

  if (session?.user) {
    return (
      <div>
        {/* <Header /> */}
        <div className="flex justify-between items-center gap-4 p-12">
          <div className="flex items-center gap-3">
            {session.user.image && (
              <Image
                src={session.user.image}
                alt="User Avatar"
                width={40}
                height={40}
                className="w-10 h-10 rounded-full border-2 border-amber-400"
              />
            )}
            <p className="text-gray-200 font-medium text-3xl">
              Halo, <span className="text-amber-300">{session.user.name}</span>
            </p>
          </div>
          <button
            onClick={() => signOut()}
            className="cursor-pointer flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors duration-300"
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>

        {/* Card */}
        <div className="flex justify-center items-center m-20">
          <div className="bg-white h-96 w-4/5 gap-8 rounded-xl">
            <div className="bg-amber-400">
              <h1 className="text-black text-5xl p-6">Selamat Datang</h1>
            </div>
            <div className="mt-6 space-y-4">
              <section className="ml-8">
                <h1 className="text-gray-400 font-bold text-xl flex flex-col">
                  Nama
                  <span className="text-black text-md">
                    {session.user.name}
                  </span>
                </h1>
              </section>
              <section className="ml-8">
                <h1 className="text-gray-400 font-bold text-xl flex flex-col">
                  Email
                  <span className="text-black text-md">
                    {session.user.email}
                  </span>
                </h1>
              </section>
            </div>
          </div>
        </div>

        {/* Cards Jockey */}
        <h1 className="text-white text-5xl font-bold text-center m-20">
          Paket Joki
        </h1>
        <div className="grid grid-cols-2 gap-4 mb-12 w-1/2 mx-auto">
          <Link
            href="/joki-eceran"
            className="group relative rounded-xl overflow-hidden aspect-square hover:scale-105 hover:border-2 border-amber-300 transition-transform"
          >
            <Image
              src="/images/banner.jpg"
              alt="Joki Eceran"
              width={200}
              height={400}
              className="w-full h-full object-cover "
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
              <span className="text-amber-300 font-bold text-xl md:text-2xl">
                Joki Eceran
              </span>
            </div>
          </Link>

          <Link
            href="/joki-paketan"
            className="group relative rounded-xl overflow-hidden aspect-square hover:scale-105 hover:border-2 border-amber-300 transition-transform"
          >
            <Image
              src="/images/banner.jpg"
              alt="Joki Paketan"
              width={400}
              height={400}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
              <span className="text-amber-300 font-bold text-xl md:text-2xl">
                Joki Paketan
              </span>
            </div>
          </Link>

          <Link
            href="/joki-gendong"
            className="group relative rounded-xl overflow-hidden col-span-2 aspect-[2/1] hover:scale-105 hover:border-2 border-amber-300 transition-transform"
          >
            <Image
              src="/images/banner.jpg"
              alt="Joki Gendong"
              width={800}
              height={400}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
              <span className="text-amber-300 font-bold text-2xl md:text-3xl">
                Joki Gendong
              </span>
            </div>
          </Link>
        </div>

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
        <Footer />
      </div>
    );
  }

  const providers = [
    { name: "Google", icon: FaGoogle, color: "bg-red-600 hover:bg-red-700" },
    { name: "GitHub", icon: FaGithub, color: "bg-gray-800 hover:bg-gray-900" },
    {
      name: "Discord",
      icon: FaDiscord,
      color: "bg-indigo-600 hover:bg-indigo-700",
    },
    {
      name: "Facebook",
      icon: FaFacebook,
      color: "bg-blue-600 hover:bg-blue-700",
    },
  ];

  return (
    <div className="space-y-4 max-w-md mx-auto p-18 mt-8">
      <h3 className="text-2xl font-bold text-center text-gray-200 mb-6">
        Login dengan
      </h3>

      {providers.map((provider) => (
        <button
          key={provider.name}
          onClick={() => signIn(provider.name.toLowerCase())}
          className={`cursor-pointer w-full flex items-center justify-center gap-3 text-white px-6 py-3 rounded-lg transition-colors duration-300 ${provider.color}`}
        >
          <provider.icon className="text-xl" />
          <span>Continue with {provider.name}</span>
        </button>
      ))}
    </div>
  );
}
