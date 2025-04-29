import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Image from "next/image";
import Link from "next/link";

const page = () => {
  return (
    <div className="">
      <Header />
      <main>
        {/* banner */}
        <div className="flex justify-center items-center p-10">
          <Image
            src="/images/banner.jpg"
            alt="banner"
            width={500}
            height={500}
            className="banner rounded pt-14"
          />
        </div>

        {/* Card */}
        <div className="card flex justify-center items-center gap-20 p-16">
          <Link href="/" className="rounded bg-amber-800 w-48 h-52"></Link>
          <Link href="/" className="rounded bg-amber-800 w-48 h-52"></Link>
          <Link href="/" className="rounded bg-amber-800 w-48 h-52"></Link>
        </div>

        {/* banner */}
        <div className="flex justify-center items-center p-10">
          <Image
            src="/images/banner.jpg"
            alt="banner"
            width={500}
            height={500}
            className="rounded pt-14"
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};
export default page;
