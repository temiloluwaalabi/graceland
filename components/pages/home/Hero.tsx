"use client";
import { motion } from "framer-motion";
import { ChevronDown, MailCheckIcon, Phone } from "lucide-react";
import Image from "next/image";
// import Link from "next/link";

import CustomButton from "@/components/shared/CustomButton";
import Heading from "@/components/shared/Heading";
import useSmoothScroll from "@/hooks/useSmoothScroll";
import { fadeInUp, stagger } from "@/lib/animations/variants";
interface ScrollDownIconProps {
  nextSectionRef: React.RefObject<HTMLDivElement | null>;
}

const Hero = ({ nextSectionRef }: ScrollDownIconProps) => {
  const { scrollToSection } = useSmoothScroll();

  const handleClick = () => {
    scrollToSection(nextSectionRef as React.RefObject<HTMLDivElement>);
  };
  return (
    <section className="xxs:pt-[70px] xs:pt-[75px] mmd:pt-[150px] relative flex h-[85vh] w-full flex-col items-center justify-center overflow-hidden bg-black/45 pt-[30px] lg:h-full 2xl:h-[95vh]">
      <div className="absolute top-0 left-0 z-10 h-full w-full bg-black/45" />
      <div className="absolute bottom-0 left-0 z-0 flex size-full">
        <Image
          fill
          src="https://res.cloudinary.com/davidleo/image/upload/v1753561038/graceland/desktop-landing_qu0hrc.png"
          priority
          alt="hero image"
          quality={100}
          className="hidden h-auto w-auto object-cover md:flex"
        />
        <Image
          fill
          src="https://res.cloudinary.com/davidleo/image/upload/v1753561037/graceland/mobile-landing_lcmjm1.png"
          priority
          alt="hero image"
          quality={100}
          className="h-auto w-auto object-cover object-bottom md:hidden"
        />
      </div>

      <div className="z-10 mb-auto flex h-full flex-col justify-center gap-[8px] px-[20px] md:gap-[26px]">
        <Heading
          title={`Embrace Great Care,
            Great Mind, Great Life!`}
          description="Experience Mental Health Care at its Best.
            "
        />
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-4 lg:gap-8"
        >
          <div className="mmd:gap-x-10 mt-6 flex flex-col items-center justify-center gap-x-[18.174px] gap-y-4 lg:flex-row">
            <motion.div variants={fadeInUp} transition={{ duration: 0.6 }}>
              <CustomButton
                title="Call/Text 210-868-5801"
                btnLink="tel:+12108685801"
                btnClass="bg-transparent border border-white  text-white"
                icon={Phone}
                showIcon
              />
            </motion.div>
            <motion.div
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <CustomButton
                title="Book an Appointment"
                btnLink="/book-an-appointment"
                btnClass="bg-primary-500 text-white"
                icon={MailCheckIcon}
                // showIcon
              />
            </motion.div>
          </div>
          {/* <motion.div variants={fadeInUp} transition={{ duration: 0.12 }}>
            <Link
              href="mailto:contact@gracelandpsychiatry.com"
              className="text-sm text-white md:text-base lg:text-xl"
            >
              contact@gracelandpsychiatry.com
            </Link>
          </motion.div> */}
        </motion.div>
      </div>
      <div
        className="z-20 -mt-0 mb-16 flex h-[98px] w-[98px] cursor-pointer items-center justify-center lg:mb-14"
        onClick={handleClick}
      >
        <ChevronDown width={67.293} height={64.615} color="white" />
      </div>
    </section>
  );
};

export default Hero;
