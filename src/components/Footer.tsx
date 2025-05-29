import Link from "next/link";
import { FaGamepad, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";
import { FaEnvelope, FaPhone } from "react-icons/fa6";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  interface link {
    name: string;
    path: string;
  }

  const links: link[] = [
    { name: "Beranda", path: "/" },
    { name: "Paket Joki", path: "/priceJockey" },
    { name: "Login", path: "/login" },
    { name: "Daftar", path: "/register" },
  ];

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
      path: "https://www.instagram.com/ramajokimlbb",
      icon: FaInstagram,
    },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Company Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <FaGamepad className="text-blue-400 text-2xl" />
              <h3 className="text-xl font-bold">RamaJokiMLBB</h3>
            </div>
            
            <p className="text-gray-300 leading-relaxed">
              RamaJokiMLBB adalah tempat joki MLBB yang aman, murah dan
              terpercaya. Proses cepat dan professional.
            </p>
            
            <div className="flex space-x-4">
              {socialMediaLink.map((socialLink) => {
                const IconComponent = socialLink.icon;
                return (
                  <Link
                    key={socialLink.name}
                    href={socialLink.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transform hover:scale-110 transition-all duration-200"
                  >
                    <IconComponent className="text-2xl" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Link Cepat</h3>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.path}
                    className="text-gray-300 hover:text-white flex items-center space-x-2 transition-colors duration-200"
                  >
                    <span className="text-blue-400">›</span>
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Hubungi Kami</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <FaPhone className="text-blue-400 flex-shrink-0" />
                <span className="text-gray-300">+62 895 3921 41031</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-blue-400 flex-shrink-0" />
                <span className="text-gray-300">ramajokimlbb@gmail.com</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse flex-shrink-0"></div>
                <span className="text-gray-300">Online 24/7</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-gray-400 text-sm">
            © Copyright {currentYear} - RamaJokiMLBB. Hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;