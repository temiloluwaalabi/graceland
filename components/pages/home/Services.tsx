"use client";
import { motion } from "framer-motion";

import IconBox from "@/components/cards/IconBox";
import TitleBox from "@/components/shared/TitleBox";
import { servicesContent } from "@/constants";

const Services = () => {
  // const controls = useAnimation();
  // const [ref, inView] = useInView();
  // useEffect(() => {
  //   if (inView) {
  //     controls.start({ opacity: 1, y: 0, transition: { duration: 0.6 } });
  //   }
  // }, [controls, inView]);

  return (
    <motion.section className="w-full">
      <motion.div className="flex w-full flex-col items-center justify-center gap-5 space-y-[30px] lg:space-y-[80px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="w-full"
        >
          <TitleBox
            title="Our Services"
            titleClass="h3-bold text-primary-500 text-center"
            desc="We offer personalized mental health services, from therapy and counseling to specialized treatment programs. Click read more to learn how we can support your well-being."
            descClass="text-left max-w-[800px]"
            alignment="flex flex-col lg:flex-row items-start lg:items-center justify-between !w-full"
            btn
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          viewport={{ once: true }}
          className="mmd:grid-cols-2 grid w-full grid-cols-1 gap-[30px]"
        >
          {/* Icon Box */}
          {servicesContent.map((item) => (
            <motion.div key={item.BoxTitle} className="">
              <IconBox
                icon={item.icon}
                BoxTitle={item.BoxTitle}
                boxDesc={item.boxDesc}
                serviceLink={item.serviceLink}
                hasLink={item.hasLink}
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
      {/* Separator */}
      {/* <Separator className="mt-[100px] bg-black" /> */}
    </motion.section>
  );
};

export default Services;
