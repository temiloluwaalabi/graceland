"use client";
import PartnerImage from "@/components/shared/PartnerImage";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

import { fadeIn, fadeInUp } from "@/lib/animations/variants";
import { motion } from "framer-motion";
import React from "react";
interface PartnersComponentProps {
  title: string;
  partners: string[];
}

const PartnersComponent = ({ title, partners }: PartnersComponentProps) => {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );
  return (
    <section className="flex flex-col items-center justify-center gap-[50px] px-[20px] py-[30px] sm:px-[64px] sm:py-[10px]">
      <motion.h5
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="h5-semibold"
      >
        {title}
      </motion.h5>
      <Carousel
        plugins={[plugin.current]}
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
        opts={{ align: "start" }}
        className="w-full"
      >
        <CarouselContent>
          {partners.map((partner, index) => (
            <CarouselItem
              key={index}
              className="basis-1/2 md:basis-1/4 lg:basis-1/5"
            >
              <PartnerImage image={partner} imageClass="object-cover" />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex" />
        <CarouselNext className="hidden md:flex" />
      </Carousel>
      {/* <motion.div
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        transition={{ delay: 0.6 }}
        className="flex justify-between gap-[16px] flex-wrap w-full"
      >
        {partners.map((partner, index) => (
          <div key={index}>
            <PartnerImage image={partner} />
          </div>
        ))}
      </motion.div> */}
    </section>
  );
};

export default PartnersComponent;
