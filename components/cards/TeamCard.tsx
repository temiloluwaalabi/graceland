"use client";
import { delayedFadeInUp, fadeInUp } from "@/lib/animations/variants";
import { motion } from "framer-motion";
interface TeamCardProps {
  name: string;
  position: string;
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
      className={`w-full h-[380px] sx:h-[441px] mmd:h-[490px] rounded-[57.279px] flex p-6 md:p-10  items-end text-white relative`}
    >
      <div className="w-full h-full absolute top-0 left-0 bg-gradient-to-b from-transparent via-transparent to-black bg-opacity-0 rounded-[57.279px]" />
      <div className=" flex flex-col gap-[10px] z-10 w-full">
        <motion.h3
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[30px] xxs:text-[17px] sx:text-[22px] xs:text-[28px] sm:text-[32px]  font-semibold leading-[1.1em]"
        >
          {name} <span className="text-[16px]">{position}</span>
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
