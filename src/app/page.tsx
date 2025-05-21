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
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 bg-amber-300 rounded-full w-44 h-44"></div>
          </div>
        </div>

        <div className="flex justify-between items-center p-16">
          {/* Article */}
          <section>
            <div className="p-4 space-y-3">
              <h1 className="font-bold text-5xl text-amber-300">
                RamaJokiMLBB
              </h1>
              <p className="text-lg text-gray-300">
                Layanan joki Mobile Legends profesional dengan harga terjangkau.
                Tingkatkan rankmu sekarang juga!
              </p>
            </div>
            <div className="p-4">
              <button className="cursor-pointer font-bold hover:bg-amber-300 hover:text-black transition-all border-3 border-amber-300 bg-black px-6 py-2 rounded-full text-white">
                Order Joki
              </button>
            </div>

            <h1 className="text-xl font-bold text-gray-300 p-4">
              Hubungi Kami:
            </h1>
            <ul className="flex gap-2 p-4">
              {socialMediaLink.map((socialLink) => (
                <li key={socialLink.path} className="flex space-x-4">
                  <Link
                    className="rounded-full bg-gray-800 p-2 hover:bg-amber-300 hover:text-black transition-colors"
                    href={socialLink.path}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <socialLink.icon size={25} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* <section>
            <div className="p-4 space-y-3">
              <h1 className="font-bold text-2xl">Judul sadfgsakdhsa</h1>
              <p>Isi disini sadsadsadasdsaaaaaaaaaaaaaaaaaaaaa</p>
            </div>
          </section> */}

          {/* Card */}
          <section className="w-1/2 grid md:grid-cols-2 grid-cols-1 gap-6">
            <Link href="/" className="relative rounded">
              <Image
                src="/images/banner.jpg"
                alt="banner"
                width={400}
                height={300}
                className="rounded-4xl"
              />
              {/* <p className="absolute top-30 left-30 text-amber-300 font-bold text-4xl">
                Joki Eceran
              </p> */}
            </Link>
            <Link href="/" className="rounded relative">
              <Image
                src="/images/banner.jpg"
                alt="banner"
                width={400}
                height={300}
                className="rounded-4xl"
              />
              {/* <p className="absolute top-30 left-30 text-amber-300 font-bold text-4xl">
                Joki Paketan
              </p> */}
            </Link>
            <Link href="/" className="w-full rounded relative md:col-span-2">
              <Image
                src="/images/banner.jpg"
                alt="banner"
                width={800}
                height={300}
                className="rounded-4xl w-full h-48"
              />
              {/* <p className="absolute top-30 left-30 text-amber-300 font-bold text-4xl">
                Joki Gendong
              </p> */}
            </Link>
          </section>
        </div>

        {/* Why Choose Us*/}
        <div className="flex justify-center items-center p-14 flex-col gap-7 bg-gray-800">
          <h1 className="text-5xl font-bold text-amber-300">
            Mengapa Order di Kami?
          </h1>
          <p className="text-xl text-gray-300">
            Keunggulan layanan kami yang membuat klien selalu puas dan kembali
            lagi
          </p>
          <div className="grid grid-cols-3 gap-16">
            <div className="mt-8 w-72 h-36 bg-gray-300 rounded-xl"></div>
            <div className="mt-8 w-72 h-36 bg-gray-300 rounded-xl"></div>
            <div className="mt-8 w-72 h-36 bg-gray-300 rounded-xl"></div>
            <div className="mt-8 w-72 h-36 bg-gray-300 rounded-xl"></div>
            <div className="mt-8 w-72 h-36 bg-gray-300 rounded-xl"></div>
            <div className="mt-8 w-72 h-36 bg-gray-300 rounded-xl"></div>
          </div>
        </div>

        {/* Client Testimonials */}
        <div className="flex justify-center items-center p-14 flex-col gap-7">
          <h1 className="text-5xl font-bold text-amber-300">
            Testimoni Klien?
          </h1>
          <p className="text-xl text-gray-300">
            Apa kata mereka tentang pengalaman bekerja dengan kami.
          </p>
          <div className="flex justify-center items-center gap-16">
            <div className="mt-8 w-72 h-36 bg-gray-300 rounded-xl"></div>
            <div className="mt-8 w-72 h-36 bg-gray-300 rounded-xl"></div>
            <div className="mt-8 w-72 h-36 bg-gray-300 rounded-xl"></div>
          </div>
        </div>

        {/* banner */}
        <div className="relative flex justify-center items-center p-14">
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
        </div>

        {/* Frequently Asked Questions */}
        <div className="flex justify-center items-center p-14 flex-col gap-7">
          <h1 className="text-5xl font-bold text-amber-300">
            Pertanyaan yang Sering Diajukan
          </h1>
          <p className="text-xl text-gray-300">
            Kami tahu bahwa Anda mungkin memiliki pertanyaan...
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};
export default page;
