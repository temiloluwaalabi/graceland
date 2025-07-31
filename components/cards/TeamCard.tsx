"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { delayedFadeInUp, fadeInUp } from "@/lib/animations/variants";
import { cn } from "@/lib/utils";
interface TeamCardProps {
  index: number;
  name: string;
  slug: string;
  position?: string;
  occu?: string;
  occuTwo?: string;
  image: string;
}
const TeamCard = ({
  index,
  image,
  name,
  position,
  slug,
  occu,
  occuTwo,
}: TeamCardProps) => {
  const imageHeight = index % 2 === 0 ? `h-[312px]` : `h-[378px]`;
  return (
    <div className="relative space-y-4">
      <Link
        href={`/team/${slug}`}
        className="absolute top-0 left-0 z-30 size-full"
      />
      <Image
        src={image}
        alt={name}
        width={302}
        height={1000}
        className={cn(
          "w-full rounded-[20px] object-cover object-top",
          imageHeight
        )}
      />
      <div className="z-10 flex w-full flex-col">
        <motion.h3
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="body-medium text-primary-500 !font-bold"
        >
          {name}
          {position && `, ${position}`}
        </motion.h3>
        <>
          <motion.h6
            variants={delayedFadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-[302px] text-base text-black/50"
          >
            <span>{occu}.</span>
            <br />
            <span>{occuTwo}</span>
          </motion.h6>
        </>
      </div>
    </div>
  );
};

export default TeamCard;
