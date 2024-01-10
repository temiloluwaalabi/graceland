"use client";
import About from "@/components/pages/home/About";
import Hero from "@/components/pages/home/Hero";
import PartnersComponent from "@/components/pages/home/Partners";
import PsychiatricComp from "@/components/pages/home/PsychiatricComp";
import Services from "@/components/pages/home/Services";
import TherapyComponent from "@/components/pages/home/TherapyComp";
import Newsletter from "@/components/shared/Newsletter";
import PartnerImage from "@/components/shared/PartnerImage";
import Footer from "@/components/shared/footer/Footer";
import Navbar from "@/components/shared/navbar/Navbar";
import { Partners, PaymentMethod } from "@/constants";
import { useRef } from "react";

export default function Home() {
  const nextSectionRef = useRef<HTMLDivElement>(null);
  return (
    <main className="">
      <Navbar transparent={true} />
      {/* Hero Section */}
      <Hero nextSectionRef={nextSectionRef} />
      {/* About Us Section */}
      <About nextSectionRef={nextSectionRef} />
      {/* Services section */}
      <Services />
      {/* Partner Section */}
      <PartnersComponent
        title="We accept the following insurances"
        partners={Partners}
      />
      {/* Therapy section */}
      <TherapyComponent />
      {/* Psychiatric Care */}
      <PsychiatricComp />
      {/* Payment Method */}
      <section className="px-[20px] sm:px-[64px] pt-[30px] mmd:pt-[90px] flex flex-col items-center justify-center gap-[50px]">
        <h5 className="h5-semibold">Accepted payment methods</h5>
        <div className="flex justify-center gap-[50px] lg:gap-[174px] flex-wrap w-full">
          {PaymentMethod.map((payment) => (
            <div key={payment}>
              <PartnerImage image={payment} />
            </div>
          ))}
        </div>
      </section>
      {/* Newsletter */}
      <Newsletter />
      <Footer />
    </main>
  );
}
