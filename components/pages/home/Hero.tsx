"use client";
import CustomButton from "@/components/shared/CustomButton";
import Heading from "@/components/shared/Heading";
import useSmoothScroll from "@/hooks/useSmoothScroll";
import { ChevronDown, MailCheckIcon, PhoneCallIcon } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp, stagger, staggerChildren } from "@/lib/animations/variants";
interface ScrollDownIconProps {
  nextSectionRef: React.RefObject<HTMLDivElement>;
}

const Hero = ({ nextSectionRef }: ScrollDownIconProps) => {
  const { scrollToSection } = useSmoothScroll();

  const handleClick = () => {
    scrollToSection(nextSectionRef);
  };
  return (
    <section className="bg-black w-full h-[600px] lg:h-auto flex flex-col justify-center items-center pt-[30px] xxs:pt-[70px] xs:pt-[75px] mmd:pt-[150px] overflow-hidden relative">
      <div className="absolute top-0 z-10 left-0 bg-black/45 w-full h-full" />
      <div className="absolute w-full bottom-0 left-0 flex items-center justify-end h-[600px] lg:h-full bg-red-900 z-0 mix-blend-hard-light overflow-hidden">
        <Image
          fill
          src="https://res.cloudinary.com/demw7uh0v/image/upload/v1707847754/Rectangle_11_ahc4zy.png"
          priority
          alt="hero image"
          className="object-cover w-auto h-auto "
        />
      </div>

      <div className="z-10 mb-auto h-full flex flex-col justify-center px-[20px] gap-[15px] md:gap-[26px]">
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
          className="flex-col flex items-center gap-8"
        >
          <div className="flex flex-row items-center justify-center gap-x-[18.174px] mmd:gap-x-10 gap-y-4 mt-6">
            <motion.div variants={fadeInUp} transition={{ duration: 0.6 }}>
              <CustomButton
                title="Call/Text 210-868-5801"
                btnLink="tel:+12108685801"
                btnClass="bg-transparent border border-white  text-white"
                icon={PhoneCallIcon}
                showIcon
              />
            </motion.div>
            <motion.div
              variants={fadeInUp}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <CustomButton
                title="Book an Appointment"
                btnLink="contact"
                btnClass="bg-primary-500 text-white"
                icon={MailCheckIcon}
                showIcon
              />
            </motion.div>
          </div>
          <motion.div variants={fadeInUp} transition={{ duration: 0.12 }}>
            <p className="text-white text-xl">
              contact@gracelandpsychiatry.com
            </p>
          </motion.div>
        </motion.div>
      </div>
      <div
        className="w-[98px] h-[98px] flex items-center justify-center cursor-pointer z-20 mt-5 mb-14"
        onClick={handleClick}
      >
        <ChevronDown width={67.293} height={64.615} color="white" />
      </div>
    </section>
  );
};

export default Hero;
