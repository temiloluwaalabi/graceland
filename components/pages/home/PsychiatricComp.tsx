"use client";
import CustomButton from "@/components/shared/CustomButton";
import BoxIcon from "@/components/shared/IconBox";
import TitleBox from "@/components/shared/TitleBox";
import { psychiatricContent } from "@/constants";
import { PhoneCallIcon } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations/variants";
const PsychiatricComp = () => {
  return (
    <section className="bg-black flex flex-col lg:flex-row relative">
      <Image
        src="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761533/Graceland%20Psychiatry%20web%20design/Ellipse_33_1_hvz5g4.png"
        width={240}
        height={578}
        alt="Curve"
        className="object-cover w-auto h-auto absolute left-0 top-0 z-0 translate-y-[-36%]"
      />
      <div className="flex flex-col gap-[30px] px-[32px] lg:px-[65px] py-[57px] lg:py-[107px] w-full lg:w-6/12">
        <TitleBox
          title="Transparent &
            Affordable
            Psychiatric Care"
          titleClass="h2-semibold text-white max-w-[660px] max-lg:w-full"
          descClass="text-white"
          desc="We accept credit and debit cards for self-pay,
            co-pays and other fees not paid by your insurance"
          alignment="flex flex-col items-start justify-center gap-[20px]"
        />
        <div className="flex flex-col gap-[20px]">
          {psychiatricContent.map((content) => (
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              key={content.title}
              className="text-white"
            >
              <BoxIcon
                icon={content.icon}
                desc={content.desc}
                title={content.title}
                payment={content.payment}
              />
            </motion.div>
          ))}
        </div>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-white"
        >
          <CustomButton
            title="Contact Us"
            icon={PhoneCallIcon}
            showIcon
            btnLink="contact"
            btnClass=" bg-primary-500 text-white"
          />
        </motion.div>
      </div>
      <div className="bg-[url('https://res.cloudinary.com/demw7uh0v/image/upload/v1705423830/Graceland%20Psychiatry%20web%20design/Landing%20page%20images/payment_gjy6sf.jpg')] w-full h-[450px] lg:h-auto lg:w-6/12 bg-center bg-no-repeat bg-cover"></div>
    </section>
  );
};

export default PsychiatricComp;
