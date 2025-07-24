"use client";
import { delayedFadeInUp, fadeInUp } from "@/lib/animations/variants";
import { motion } from "framer-motion";
interface TeamCardProps {
  name: string;
  position?: string;
  occu?: string;
  occuTwo?: string;
  image: string;
}
const TeamCard = ({ image, name, position, occu, occuTwo }: TeamCardProps) => {
  const divStyle = {
    backgroundImage: `url(${image})`,
    backgroundColor: "rgba(211, 211, 211, 0.5)", // Light gray with 50% opacity
    backgroundPosition: "top",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
  };
  return (
    <div
      style={divStyle}
      className={`sx:h-[441px] mmd:h-[550px] relative flex h-[380px] w-full items-end rounded-[57.279px] p-6 text-white md:p-10`}
    >
      <div className="bg-opacity-0 absolute top-0 left-0 h-full w-full rounded-[57.279px] bg-gradient-to-b from-transparent via-transparent to-black" />
      <div className="z-10 flex w-full flex-col gap-[10px]">
        <motion.h3
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="xxs:text-[17px] sx:text-[22px] xs:text-[25px] text-[25px] leading-[1.1em] font-semibold sm:text-[28px]"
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
            className="base-medium"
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
