"use client";
import CustomButton from "@/components/shared/CustomButton";
import BoxIcon from "@/components/shared/IconBox";
import TitleBox from "@/components/shared/TitleBox";
import { HomeTherapyContent } from "@/constants";
import { PhoneCallIcon } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { slideInLeft, slideInRight } from "@/lib/animations/variants";
const TherapyComponent = () => {
  return (
    <section className="padding flex flex-col lg:flex-row gap-y-[50px] gap-[13px] justify-between relative">
      <motion.div
        variants={slideInLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="w-full lg:w-6/12 flex flex-col gap-[20px] pr-[20px]"
      >
        <TitleBox
          title="TMS Therapy"
          desc="TMS Therapy is a neuromodulation treatment cleared
            by the US Food and Drug Administration (FDA) for
            patients suffering from depression who have not
            achieved satisfactory improvement from prior anti-
            depressant medication and psychotherapy.
            TMS stands for “transcranial magnetic stimulation”"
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
          btnLink="appointment"
          btnClass=" bg-primary-500 text-white"
          icon={PhoneCallIcon}
        />
      </motion.div>
      <motion.div
        variants={slideInRight}
        initial="hidden"
        whileInView="visible"
        className="relative w-full lg:w-7/12 h-[200px] xs:h-[250px] sm:h-[350px] md:h-[450px] lg:h-[708px] z-10"
      >
        <Image
          fill
          src="https://res.cloudinary.com/demw7uh0v/image/upload/v1705423830/Graceland%20Psychiatry%20web%20design/Landing%20page%20images/tms_atw0vk.jpg"
          alt="Therapy Image"
          className="object-cover h-auto w-auto rounded-[30px] z-10"
        />
      </motion.div>
    </section>
  );
};

export default TherapyComponent;
