import Link from "next/link";
import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";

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
      <div className="p-10 bg-amber-950 grid grid-cols-3 w-full gap-10">
        <div className="description">
          <h1 className="">
            RamaJokiMLBB adalah tempat top up games yang aman, murah dan
            terpercaya. Proses cepat 1-3 Detik. Open 24 jam. Payment terlengkap.
            Jika ada kendala silahkan klik logo CS pada kanan bawah di website
            ini.
          </h1>
        </div>
        <div className="link">
          <h1 className="pb-2">Link Cepat</h1>
          {links.map((link) => (
            <div key={link.path}>
              <Link href={link.path}>{link.name}</Link>
            </div>
          ))}
        </div>
        <div className="socialMedia gap-6">
          <h1 className="pb-2">Dukungan</h1>
          {socialMediaLink.map((socialLink) => (
            <div className="flex gap-2" key={socialLink.path}>
              <Link href={socialLink.path}>{socialLink.name}</Link>
              <socialLink.icon size={20} />
            </div>
          ))}
        </div>
        
      </div>
        <div className="flex justify-center items-center p-6 md:pt-8 text-center text-gray-500 text-sm">
          <p>
            &copy; Copyright {currentYear} - RamaJokiMLBB. Hak cipta
            dilindungi.
          </p>
        </div>
    </footer>
  );
};
export default Footer;
