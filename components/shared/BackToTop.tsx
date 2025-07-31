"use client";
import { motion } from "framer-motion";
import { ArrowUpCircle } from "lucide-react";
import { useState, useEffect } from "react";

import { fadeIn } from "@/lib/animations/variants";
const BackToTop = () => {
  const [showButton, setShowButton] = useState(true);
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const showThreshold = 400;
      setShowButton(scrollY > showThreshold);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <motion.button
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={`bg-primary-500 fixed bottom-4 left-4 z-50 cursor-pointer rounded-full p-2 transition-opacity ${
        showButton ? "opacity-100" : "opacity-0"
      }`}
      onClick={scrollToTop}
    >
      <ArrowUpCircle size={24} className="size-[40px] text-white" />
    </motion.button>
  );
};

export default BackToTop;
