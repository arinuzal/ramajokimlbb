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
    { name: "PaketJoki", path: "/priceJockey" },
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
      path: "https://www.instagram.com/arnzlrd",
      icon: FaInstagram,
    },
  ];

  return (
    <footer>
      <div className="p-10 bg-black grid grid-cols-3 w-full gap-10">
        {/* Company Desciption */}
        <div className="px-6">
          <h1 className="text-2xl text-amber-300 font-bold mb-4">
            RamaJokiMLBB
          </h1>
          <h1 className="mb-2">
            RamaJokiMLBB adalah tempat top up games yang aman, murah dan
            terpercaya. Proses cepat 1-3 Detik. Open 24 jam. Payment terlengkap.
            Jika ada kendala silahkan klik logo CS pada kanan bawah di website
            ini.
          </h1>
          <ul className="flex gap-2">
            {socialMediaLink.map((socialLink) => (
              <li key={socialLink.path} className="flex space-x-4">
                <Link className="rounded-full bg-gray-800 p-2 hover:bg-amber-300 hover:text-black transition-colors" href={socialLink.path} target="_blank" rel="noopener noreferrer">
                <socialLink.icon size={20}/>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h1 className="pb-2 font-bold border-b border-amber-300 mb-4">
            Link Cepat
          </h1>
          <ul className="space-y-2">
            {links.map((link) => (
              <li
                key={link.path}
                className="hover:text-amber-300 transition-colors"
              >
                <span className="text-amber-300 mr-2">{">"}</span>
                <Link href={link.path}>{link.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h1 className="pb-2 font-bold border-b border-amber-300 mb-4">
            Hubungi Kami
          </h1>
          <ul className="space-y-2">
            <li className="flex items-center">
              <FaPhone className="mr-3 text-amber-300" />
              <span>+62 895 3921 41031</span>
            </li>
            <li className="flex items-center">
              <FaEnvelope className="mr-3 text-amber-300" />
              <span>ramajokimlbb@gmail.com</span>
            </li>
            <li className="flex items-center">
              <FaGamepad className="mr-3 text-amber-300" />
              <span>Online 24/7</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t-2 border-gra y-800 flex justify-center items-center p-6 md:pt-8 text-center bg-black text-gray-500 text-sm">
        <p>
          &copy; Copyright {currentYear} - RamaJokiMLBB. Hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
};
export default Footer;
