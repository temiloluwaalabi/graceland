"use client";
import { fadeIn } from "@/lib/animations/variants";
import { motion } from "framer-motion";
import { ArrowUpCircle } from "lucide-react";
import { useState, useEffect } from "react";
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
      className={`fixed bottom-4 right-4 bg-primary-500 p-2 rounded-full transition-opacity z-10 ${
        showButton ? "opacity-100" : "opacity-0"
      }`}
      onClick={scrollToTop}
    >
      <ArrowUpCircle size={24} className="text-white" />
    </motion.button>
  );
};

export default BackToTop;
