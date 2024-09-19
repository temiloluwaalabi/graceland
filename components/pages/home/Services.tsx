"use client";
import IconBox from "@/components/cards/IconBox";
import TitleBox from "@/components/shared/TitleBox";
import { Separator } from "@/components/ui/separator";
import { servicesContent } from "@/constants";
import { fadeInUp } from "@/lib/animations/variants";
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

const Services = () => {
  // const controls = useAnimation();
  // const [ref, inView] = useInView();
  // useEffect(() => {
  //   if (inView) {
  //     controls.start({ opacity: 1, y: 0, transition: { duration: 0.6 } });
  //   }
  // }, [controls, inView]);

  return (
    <motion.section className="padding pt-10">
      <motion.div className="flex flex-col justify-center items-center gap-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <TitleBox
            title="Our Services"
            titleClass="h3-bold text-primary-500 text-center"
            desc="We offer personalized mental health services, from therapy and counseling to specialized treatment programs. Click read more to learn how we can support your well-being."
            descClass="text-center max-w-[800px]"
            alignment="flex flex-col items-center justify-center"
            btn
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          viewport={{ once: true }}
          className="pt-[30px] lg:pt-[120px] w-full flex flex-row justify-center items-center flex-wrap gap-x-20 gap-y-[30px] lg:gap-y-[100px]"
        >
          {/* Icon Box */}
          {servicesContent.map((item) => (
            <motion.div key={item.BoxTitle}>
              <IconBox
                icon={item.icon}
                BoxTitle={item.BoxTitle}
                boxDesc={item.boxDesc}
                serviceLink={item.serviceLink}
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
      {/* Separator */}
      <Separator className="mt-[100px] bg-black" />
    </motion.section>
  );
};

export default Services;
