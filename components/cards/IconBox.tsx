"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { fadeIn } from "@/lib/animations/variants";
import { ServicesProps } from "@/types";

const IconBox = ({
  boxDesc,
  BoxTitle,
  icon,
  hasLink,
  serviceLink,
}: ServicesProps) => {
  return (
    <div className="shadow-custom flex h-auto !w-full items-center justify-start rounded-[36px] bg-[#BEEEFF] px-[30px] py-5 md:px-[60px] xl:h-[400px]">
      <motion.div
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col justify-center gap-[20px]"
      >
        <div className="flex h-[66px] w-[66px] items-center justify-center rounded-[14px] bg-[#DEF6FF]">
          <Image
            src={icon}
            alt="Service Icon"
            width={36}
            height={36}
            className="h-[38px] w-[38px] object-contain"
          />
        </div>
        <h5 className="h5-semibold line-clamp-2 max-w-[350px] text-black">
          {BoxTitle}
        </h5>
        <p className="body-normal line-clamp-2 max-w-[500px] text-ellipsis">
          {boxDesc}
        </p>
        {hasLink && serviceLink && (
          <Link
            className="link-semibold text-primary-500 w-fit !no-underline hover:!underline"
            href={serviceLink}
          >
            Read More
          </Link>
        )}
      </motion.div>
    </div>
  );
};

export default IconBox;
