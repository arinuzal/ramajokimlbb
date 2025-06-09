import Link from "next/link";
import { FaGamepad, FaHome } from "react-icons/fa";
import { FiMessageCircle } from "react-icons/fi";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Gaming-themed 404 illustration */}
        <div className="mb-8 relative">
          <div className="text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-4">
            404
          </div>
          <div className="absolute -top-0 -right-4 text-6xl animate-bounce">
            🎮
          </div>
          <div className="absolute -bottom-2 -left-4 text-4xl animate-pulse">
            ⚡
          </div>
        </div>

        {/* Error message */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-4">
            Oops! Halaman Tidak Ditemukan
          </h1>
          <p className="text-gray-300 text-lg mb-2">
            Sepertinya Anda tersesat di dunia RamaJokiMLBB! 🏆
          </p>
          <p className="text-gray-400">
            Halaman yang Anda cari mungkin telah dipindahkan atau tidak ada.
          </p>
        </div>

        {/* Action buttons */}
        <div className="space-y-4">
          <Link
            href="/"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
          >
            <FaHome size={20} />
            Kembali ke Beranda
          </Link>

          <div className="grid grid-cols-2 gap-4">
            <Link
              href="/all-services"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
            >
              <FaGamepad size={16} />
              Layanan Joki
            </Link>

            <Link
              href="https://wa.me/62895392141031?text=Halo%20kak%2C%20mau%20joki%20mlbb"
              className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
            >
              <FiMessageCircle size={16} />
              Kontak
            </Link>
          </div>
        </div>

        {/* Fun facts */}
        <div className="mt-12 p-6 bg-black/20 backdrop-blur-sm rounded-lg border border-purple-500/20">
          <p className="text-purple-300 text-sm">
            💡 <strong>Tahukah Anda?</strong> Sementara Anda di sini, tim joki
            kami sedang membantu player lain mencapai rank impian mereka!
          </p>
        </div>
      </div>
    </div>
  );
}
export default NotFound
