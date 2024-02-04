"use client";
import { fadeInUp } from "@/lib/animations/variants";
import Container from "./Container";
import { motion } from "framer-motion";
interface ServiceHeaderProps {
  title: string;
  backgroundImage: string;
}

const ServiceHeader = ({ title, backgroundImage }: ServiceHeaderProps) => {
  const divStyle = {
    backgroundImage: `url(${backgroundImage})`,
    backgroundColor: "rgba(211, 211, 211, 0.5)", // Light gray with 50% opacity
    backgroundPosition: "center",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
  };
  return (
    <Container extraClass="">
      <div
        className="h-[250px] sm:h-[380px] mmd:h-[507px] rounded-[56px] flex items-center justify-center px-[15px] relative"
        style={divStyle}
      >
        <div className="w-full h-full absolute top-0 left-0 bg-gradient-to-r from-[rgba(0,0,0,0.60)] rounded-[56px] to-[rgba(0,0,0,0.41)]" />
        <motion.h1
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="h1-bold text-center text-white z-10"
        >
          {title}
        </motion.h1>
      </div>
    </Container>
  );
};

export default ServiceHeader;
