"use client";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import Image from "next/image";
import React, { useRef, useState, useEffect } from "react";

import MaxWidthContainer from "@/components/layout/max-width-container";
import About from "@/components/pages/home/About";
import Hero from "@/components/pages/home/Hero";
import PartnersComponent from "@/components/pages/home/Partners";
import Services from "@/components/pages/home/Services";
import TherapyComponent from "@/components/pages/home/TherapyComp";
import Navbar from "@/components/shared/navbar/Navbar";
import Newsletter from "@/components/shared/Newsletter";
import PartnerImage from "@/components/shared/PartnerImage";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Partners, PaymentMethod } from "@/constants";
import AppUpRight from "@/icons/arrow-up-right";
import { fadeInUp } from "@/lib/animations/variants";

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
      <MaxWidthContainer className="relative z-40 -mt-14 rounded-t-[60px] bg-white !pt-[60px]">
        <div>
          {/* About Us Section */}
          <About nextSectionRef={nextSectionRef} />
        </div>
      </MaxWidthContainer>
      <MaxWidthContainer>
        <div>
          {/* Services section */}
          <Services />
        </div>
      </MaxWidthContainer>
      <MaxWidthContainer className="">
        <div>
          {/* Partner Section */}
          <PartnersComponent
            title="We accept the following insurances"
            partners={Partners}
          />
        </div>
      </MaxWidthContainer>
      <MaxWidthContainer className="bg-gradient-to-b from-white to-[#DEF6FF]">
        <div className="relative space-y-[40px] lg:space-y-[180px]">
          <Image
            src="https://res.cloudinary.com/davidleo/image/upload/v1753773393/graceland/Frame_1707479076_2_dryhzy.png"
            alt="drop"
            width={632}
            height={520}
            className="absolute mt-[2%] ml-[1%] w-[2000px] object-cover backdrop-blur-[100px]"
          />
          {/* Therapy section */}
          <TherapyComponent />
          <section className="mmd:grid-cols-2 grid grid-cols-1 gap-[30px]">
            <div className="flex flex-col justify-between space-y-[30px]">
              <div className="gradient-border-pseudo space-y-[34px] rounded-[15px] bg-gradient-to-br from-white/40 to-white/0 px-[23px] pt-[34px] backdrop-blur-[45px] lg:px-[41px] lg:pt-[61px]">
                <h2 className="h3-semibold text-primary-dark-blue">
                  Transparent & Affordable Psychiatric Care
                </h2>
                <Image
                  width={1000}
                  height={278}
                  alt="pys"
                  className="h-[158px] w-full rounded-t-[16px] lg:h-[278px]"
                  src="https://res.cloudinary.com/demw7uh0v/image/upload/v1705423830/Graceland%20Psychiatry%20web%20design/Landing%20page%20images/payment_gjy6sf.jpg"
                />
              </div>
              <div className="gradient-border-pseudo relative space-y-[34px] rounded-[15px] bg-gradient-to-br from-[#00ACEA66] to-white/0 px-[23px] py-[54px] backdrop-blur-[45px] lg:px-[41px] lg:py-[89px]">
                <p className="h5-normal text-primary-dark-blue max-w-[364px]">
                  We accept credit and debit cards for self-pay, co-pays and
                  other fees not paid by your insurance
                </p>
                <AppUpRight className="!absolute right-0 bottom-0 size-[60px] lg:size-[106px]" />
              </div>
            </div>
            <div className="flex flex-col justify-between space-y-[32px]">
              <div className="gradient-border-pseudo space-y-[34px] rounded-[15px] bg-gradient-to-br from-[#00ACEA66] to-white/0 px-[23px] py-[34px] backdrop-blur-[45px] lg:px-[41px] lg:py-[89px]">
                <h2 className="h3-semibold text-primary-dark-blue max-w-md">
                  Initial Psychiatric Evaluation
                </h2>
                <p className="body-normal text-primary-dark-blue">
                  Takes about one hour, and involves detailed psychiatric
                  history, mental status examination, assessment and treatment
                  plan formulation. Self-pay $300
                </p>
              </div>
              <div className="gradient-border-4 flex h-full flex-col justify-center space-y-[34px] rounded-[15px] bg-gradient-to-br from-[#00ACEA66] to-white/0 px-[41px] py-[60px] backdrop-blur-[45px]">
                <h2 className="h3-semibold text-primary-dark-blue max-w-md">
                  Follow-up Psychiatric Visit
                </h2>
                <p className="body-normal text-primary-dark-blue">
                  Takes about 20 minutes, and involves assessing changes since
                  the last visit, medication effectiveness and side effects,
                  reviewing relevant labs and coordinating <br />
                  referrals. <i>Self-pay $150</i>
                </p>
              </div>
            </div>
          </section>
        </div>
      </MaxWidthContainer>

      <MaxWidthContainer>
        {/* Payment Method */}
        <section className="flex flex-col items-center justify-center gap-[50px]">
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
                  className="md:basis-1/2 lg:!basis-1/4"
                >
                  <PartnerImage image={payment} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </section>
      </MaxWidthContainer>
      <Newsletter />
    </main>
  );
}
