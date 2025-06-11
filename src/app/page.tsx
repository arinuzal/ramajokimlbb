"use client";

import CTABanner from "@/components/CTABanner";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ScrollToTop from "@/components/ScrollToTop";
import Testimonials from "@/components/Testimonials";
import WhyChoose from "@/components/WhyChoose";

const Page = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <Header />
          <Hero />
        </section>

        {/* Why Choose Us Section */}
        <section
          id="priceJockey"
          className="py-20 lg:py-32 bg-gradient-to-b from-gray-900 to-black"
        >
          <WhyChoose />
        </section>

        {/* Client Testimonials Section */}
        <section className="py-20 lg:py-32 bg-gradient-to-b from-black to-gray-900">
          <Testimonials />
        </section>

        {/* CTA Banner Section */}
        <section className="relative py-20 overflow-hidden">
          <CTABanner />
        </section>

        {/* FAQ Section */}
        <section className="py-20 lg:py-32 bg-gradient-to-b from-gray-900 to-black">
          <FAQ />
        </section>

        {/* Scroll To Top Section */}
        <ScrollToTop />
      </main>
      <Footer />
    </div>
  );
};

export default Page;
