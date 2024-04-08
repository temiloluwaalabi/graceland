"use client";
import { PhoneCallIcon } from "lucide-react";
import CustomButton from "./CustomButton";
import TitleBox from "./TitleBox";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations/variants";
const Newsletter = () => {
  return (
    <section className="padding">
      <div className="bg-black relative flex flex-col items-center justify-center h-[633px] max-lg:h-[400px] gap-10 p-4 text-white rounded-[50px] mb-6">
        <TitleBox
          title="Book an Appointment"
          desc="Ready to take the first step towards improved mental
          well-being? We're here to help you on your journey."
          descClass="body-medium max-w-[535px] max-lg:w-full text-center"
          titleClass="h2-semibold text-center"
          alignment="flex flex-col items-center justify-center gap-[20px]"
        />
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <CustomButton
            icon={PhoneCallIcon}
            title="Book an Appointment"
            btnLink="/contact"
            btnClass=" bg-primary-500 text-white"
          />
        </motion.div>
        <Image
          src="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761535/Graceland%20Psychiatry%20web%20design/Ellipse_33_2_h4pzbx.png"
          width={340}
          height={578}
          alt="Curve"
          priority
          className="object-cover w-[150px] sm:w-[340px] md:w-[250px] lg:w-[340px] h-auto absolute right-0 bottom-0 z-0"
        />
      </div>
    </section>
  );
};

export default Newsletter;
