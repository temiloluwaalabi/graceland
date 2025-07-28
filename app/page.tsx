"use client";
import About from "@/components/pages/home/About";
import Hero from "@/components/pages/home/Hero";
import PartnersComponent from "@/components/pages/home/Partners";
import PsychiatricComp from "@/components/pages/home/PsychiatricComp";
import Services from "@/components/pages/home/Services";
import TherapyComponent from "@/components/pages/home/TherapyComp";
import PartnerImage from "@/components/shared/PartnerImage";
import Navbar from "@/components/shared/navbar/Navbar";
import { Partners, PaymentMethod } from "@/constants";
import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { delayedFadeInUp, fadeInUp } from "@/lib/animations/variants";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import MaxWidthContainer from "@/components/layout/max-width-container";

export default function Home() {
  const plug = React.useRef(Autoplay({ delay: 2000, stopOnInteraction: true }));
  const nextSectionRef = useRef<HTMLDivElement>(null);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="">
      <Navbar transparent={true} />
      {/* Hero Section */}
      <Hero nextSectionRef={nextSectionRef} />
      <MaxWidthContainer className="relative z-50 -mt-14 rounded-t-[60px] bg-white">
        <div>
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
          <section className="mmd:pt-[90px] flex flex-col items-center justify-center gap-[50px] px-[20px] pt-[30px] sm:px-[64px]">
            <motion.h5
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="h5-semibold"
            >
              Accepted payment methods
            </motion.h5>
            <Carousel
              plugins={[plug.current]}
              onMouseEnter={plug.current.stop}
              onMouseLeave={plug.current.reset}
              opts={{ align: "start" }}
              className="w-full"
            >
              <CarouselContent>
                {PaymentMethod.map((payment, index) => (
                  <CarouselItem
                    key={index}
                    className="md:basis-1/2 lg:basis-1/3"
                  >
                    <PartnerImage image={payment} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex" />
              <CarouselNext className="hidden md:flex" />
            </Carousel>
          </section>
        </div>
      </MaxWidthContainer>
    </main>
  );
}
