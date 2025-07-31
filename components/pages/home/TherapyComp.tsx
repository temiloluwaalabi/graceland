"use client";
import CustomButton from "@/components/shared/CustomButton";
import BoxIcon from "@/components/shared/IconBox";
import TitleBox from "@/components/shared/TitleBox";
import { HomeTherapyContent } from "@/constants";
import { PhoneCallIcon } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp, slideInLeft, slideInRight } from "@/lib/animations/variants";
const TherapyComponent = () => {
  return (
    <section className="relative grid grid-cols-12 gap-[13px]">
      <motion.div
        variants={slideInLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="col-span-12 flex w-full flex-col gap-[20px] pr-[20px] lg:col-span-5"
      >
        <TitleBox
          title="TMS Therapy"
          desc="Transcranial Magnetic Stimulation (TMS) Therapy
          is a neuromodulation treatment  for
          patients suffering from depression who have not
          achieved satisfactory improvement from prior anti-
          depressant medication and psychotherapy."
          alignment="flex flex-col items-start justify-center gap-[20px]"
          titleClass="text-primary-500 h3-bold"
          descClass="text-black"
        />
        <div className="flex flex-col gap-[20px]">
          {HomeTherapyContent.map((content) => (
            <div key={content.title}>
              <BoxIcon
                icon={content.icon}
                title={content.title}
                desc={content.desc}
              />
            </div>
          ))}
        </div>
        <CustomButton
          title="Book an Appointment"
          btnLink="contact"
          btnClass=" bg-primary-500 text-white"
          icon={PhoneCallIcon}
        />
      </motion.div>
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative z-10 col-span-12 h-[300px] w-full lg:col-span-7 lg:h-full"
      >
        <Image
          fill
          src="https://res.cloudinary.com/demw7uh0v/image/upload/v1705423830/Graceland%20Psychiatry%20web%20design/Landing%20page%20images/tms_atw0vk.jpg"
          alt="Therapy Image"
          className="z-10 h-full w-auto rounded-[30px] object-cover"
        />
      </motion.div>
    </section>
  );
};

export default TherapyComponent;
