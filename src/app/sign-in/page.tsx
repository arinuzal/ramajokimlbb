"use client";

import { providers } from "@/utils/constant";
import { signIn, useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { FaHome } from "react-icons/fa";

const SignIn = () => {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/dashboard");
    }
  }, [status, router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-6">
      <div className="w-full">
        <Link href="/">
          <FaHome
            className="mb-6 hover:text-amber-300 transition-all cursor-pointer"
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

        <div className="flex justify-center items-center">
          <div className="max-w-md bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
            <h3 className="text-2xl font-bold text-center text-white mb-6">
              Pilih Metode Login
            </h3>

            <div className="space-y-4">
              {providers.map((provider) => (
                <button
                  key={provider.name}
                  onClick={() => signIn(provider.name.toLowerCase())}
                  className={`cursor-pointer w-full flex items-center justify-center gap-3 text-white px-6 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 ${provider.color}`}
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
    </div>
  );
};
export default SignIn;
