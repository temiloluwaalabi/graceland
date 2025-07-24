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
    <section className="xxs:pt-[70px] xs:pt-[75px] mmd:pt-[150px] relative flex h-[600px] w-full flex-col items-center justify-center overflow-hidden bg-black pt-[30px] lg:h-auto">
      <div className="absolute top-0 left-0 z-10 h-full w-full bg-black/45" />
      <div className="absolute bottom-0 left-0 z-0 flex h-[600px] w-full items-center justify-end overflow-hidden bg-red-900 mix-blend-hard-light lg:h-full">
        <Image
          fill
          src="https://res.cloudinary.com/demw7uh0v/image/upload/v1707847754/Rectangle_11_ahc4zy.png"
          priority
          alt="hero image"
          className="h-auto w-auto object-cover"
        />
      </div>

      <div className="z-10 mb-auto flex h-full flex-col justify-center gap-[15px] px-[20px] md:gap-[26px]">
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
          className="flex flex-col items-center gap-8"
        >
          <div className="mmd:gap-x-10 mt-6 flex flex-row items-center justify-center gap-x-[18.174px] gap-y-4">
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
            <p className="text-xl text-white">
              contact@gracelandpsychiatry.com
            </p>
          </motion.div>
        </motion.div>
      </div>
      <div
        className="z-20 mt-5 mb-14 flex h-[98px] w-[98px] cursor-pointer items-center justify-center"
        onClick={handleClick}
      >
        <ChevronDown width={67.293} height={64.615} color="white" />
      </div>
    </section>
  );
};

export default Hero;
