"use client";

import { signIn, useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  FaGoogle,
  FaGithub,
  FaDiscord,
  FaFacebook,
  FaHome,
} from "react-icons/fa";

const SignIn = () => {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/dashboard");
    }
  }, [status, router]);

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
      <div className="relative max-w-md w-full">
        <Link href="/">
          <FaHome
            className="absolute hover:text-amber-300 cursor-pointer"
            size={40}
          />
        </Link>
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
};
export default SignIn;
