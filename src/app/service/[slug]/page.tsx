
"use client";

import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { FaArrowLeft, FaWhatsapp, FaClock, FaShieldAlt } from "react-icons/fa";
import { serviceData } from "@/utils/constant";

const DetailedServices = () => {
  const { slug } = useParams();
  
  const serviceSlug = Array.isArray(slug) ? slug[0] : slug;

  if (!serviceSlug || typeof serviceSlug !== 'string') {
    notFound();
    return null;
  }
  
  const service = serviceData[serviceSlug];
  
  if (!service) {
    notFound();
    return null;
  }

  const IconComponent = service.icon;

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <div className={`bg-gradient-to-br ${service.gradient} py-20`}>
        <div className="max-w-7xl mx-auto px-4">
          {/* Back Button */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors"
          >
            <FaArrowLeft />
            Kembali ke Beranda
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
              <IconComponent className="text-4xl text-white" />
            </div>
            <div>
              <h1 className="text-5xl font-bold text-white mb-2">
                {service.title}
              </h1>
              <p className="text-xl text-white/80">
                {service.subtitle}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Column - Description & Features */}
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-3xl font-bold mb-4">
                Apa itu {service.title}?
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                {service.description}
              </p>
            </section>

            <section>
              <h3 className="text-2xl font-semibold mb-6 text-amber-400">
                Keuntungan & Fitur
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {service.features.map((feature, index) => (
                  <div 
                    key={index}
                    className="flex items-start gap-3 bg-gray-800/50 p-4 rounded-xl backdrop-blur-sm"
                  >
                    <div className="w-2 h-2 bg-amber-400 rounded-full mt-2"></div>
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Service Info Cards */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-gray-800 p-6 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <FaClock className="text-amber-400 text-xl" />
                  <h4 className="text-lg font-semibold">Estimasi Waktu</h4>
                </div>
                <p className="text-gray-300">{service.estimatedTime}</p>
              </div>

              <div className="bg-gray-800 p-6 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <FaShieldAlt className="text-green-400 text-xl" />
                  <h4 className="text-lg font-semibold">Garansi</h4>
                </div>
                <p className="text-gray-300">{service.guarantee}</p>
              </div>
            </div>
          </div>

          {/* Right Column - Pricing & CTA */}
          <div className="space-y-6">
            {/* Pricing Card */}
            <div className="bg-gray-800 rounded-2xl p-6 sticky top-8">
              <h3 className="text-2xl font-bold mb-6 text-center">
                Daftar Harga
              </h3>
              
              <div className="space-y-4 mb-8">
                {service.pricing.map((item, index) => (
                  <div 
                    key={index}
                    className="flex justify-between items-center py-3 border-b border-gray-700 last:border-b-0"
                  >
                    <span className="text-gray-300 text-sm">{item.rank}</span>
                    <span className="text-amber-400 font-semibold">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Link
                href={`https://wa.me/62895392141031?text=Halo%20kak%2C%20mau%20${service.title}%20MLBB`}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full inline-flex items-center justify-center gap-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-black px-6 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <FaWhatsapp className="text-xl" />
                Order {service.title}
              </Link>

              <p className="text-xs text-gray-400 text-center mt-4">
                * Harga dapat berubah sewaktu-waktu
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailedServices;