"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { delayedFadeInUp, fadeIn, fadeInUp } from "@/lib/animations/variants";
interface TextBoxProps {
  textTitle: string;
  textDesc: string;
  btnTitle?: string;
  titleClass?: string;
  btnLink: string;
  secondDesc?: string;
  descClass?: string;
}
const TextBox = ({
  textTitle,
  textDesc,
  btnTitle,
  titleClass,
  btnLink,
  secondDesc,
  descClass,
}: TextBoxProps) => {
  return (
    <div className="flex flex-col gap-[15px]">
      <motion.h4
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className={`${titleClass} mt-1`}
      >
        {textTitle}
      </motion.h4>
      <motion.div
        variants={delayedFadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className={`${descClass}`}
      >
        <p className="body-normal">{textDesc}</p>
        <br />
        <p className="body-normal">{secondDesc}</p>
      </motion.div>
      {btnTitle && (
        <Link href={btnLink}>
          <motion.button
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="body-medium bg-primary-500 flex !h-[64px] items-center justify-center gap-[18px] rounded-[200px] px-[36px] py-[15px] text-white md:py-[20px]"
          >
            {btnTitle}
          </motion.button>
        </Link>
      )}
    </div>
  );
};

export default TextBox;
