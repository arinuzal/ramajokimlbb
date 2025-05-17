import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";

const page = () => {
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
    <div>
      <main>
        {/* banner */}
        <div className="relative flex justify-center items-center p-3">
          <div className="rounded-4xl relative">
          <Header />
            <Image
              src="/images/mainBanner.jpg"
              alt="banner"
              width={1100}
              height={500}
              className="mainBanner rounded-4xl"
            />
            {/* Elemen untuk memotong bagian bawah */}
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-56 h-20 bg-black rounded-t-full"></div>
          </div>
        </div>

        <div className="flex justify-between items-center">
          {/* Article */}
          <section>
            <div className="p-4 space-y-3">
              <h1 className="font-bold text-5xl">Judul sadfgsakdhsa</h1>
              <p>Isi disini sadsadsadasdsaaaaaaaaaaaaaaaaaaaaa</p>
            </div>
            <div className="p-4">
              <button className="cursor-pointer font-bold hover:bg-amber-300 hover:text-black transition-all border-3 border-amber-300 bg-black px-3 py-2 rounded-full text-white">
                Order Joki
              </button>
            </div>
            <ul className="flex gap-2 p-4">
              {socialMediaLink.map((socialLink) => (
                <li key={socialLink.path} className="flex space-x-4">
                  <Link
                    className="rounded-full bg-gray-800 p-2 hover:bg-amber-300 hover:text-black transition-colors"
                    href={socialLink.path}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <socialLink.icon size={20} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <div className="p-4 space-y-3">
              <h1 className="font-bold text-2xl">Judul sadfgsakdhsa</h1>
              <p>Isi disini sadsadsadasdsaaaaaaaaaaaaaaaaaaaaa</p>
            </div>
          </section>

          {/* Card */}
          <div className="gap-20 p-16">
            <Link href="/" className="relative rounded">
              <Image
                src="/images/banner.jpg"
                alt="banner"
                width={450}
                height={500}
                className="rounded-4xl mt-2"
              />
              <p className="absolute top-30 left-30 text-amber-300 font-bold text-4xl">
                Joki Eceran
              </p>
            </Link>
            <Link href="/" className="rounded relative">
              <Image
                src="/images/banner.jpg"
                alt="banner"
                width={450}
                height={500}
                className="rounded-4xl mt-8"
              />
              <p className="absolute top-30 left-30 text-amber-300 font-bold text-4xl">
                Joki Paketan
              </p>
            </Link>
            <Link href="/" className="rounded relative">
              <Image
                src="/images/banner.jpg"
                alt="banner"
                width={450}
                height={500}
                className="rounded-4xl mt-8"
              />
              <p className="absolute top-30 left-30 text-amber-300 font-bold text-4xl">
                Joki Gendong
              </p>
            </Link>
          </div>
        </div>

        {/* banner */}
        <div className="relative flex justify-center items-center p-14">
          <div className="absolute top-4 bg-black px-8 py-2 rounded-4xl ring-3 ring-amber-300">
            <h1 className="font-bold text-7xl">RamaJokiMLBB</h1>
          </div>
          <Image
            src="/images/footerBanner.jpg"
            alt="banner"
            width={1100}
            height={500}
            className="footerBanner rounded-4xl border-3 border-amber-300"
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};
export default page;
