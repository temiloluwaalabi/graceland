"use client";
import { motion } from "framer-motion";
import Image from "next/image";

import Navbar from "@/components/shared/navbar/Navbar";
import Newsletter from "@/components/shared/Newsletter";
import { delayedFadeInUp, fadeInUp } from "@/lib/animations/variants";
const AboutPage = () => {
  return (
    <>
      <Navbar transparent={true} />
      <Image
        src="https://res.cloudinary.com/davidleo/image/upload/v1753773393/graceland/Frame_1707479076_2_dryhzy.png"
        alt="drop"
        width={632}
        height={520}
        className="absolute top-0 left-0 -mt-[40%] w-[2000px] object-cover object-top backdrop-blur-[100px]"
      />
      <section className="mmd:grid-cols-2 grid grid-cols-1 items-center justify-center gap-6 px-10 pt-[160px] pb-[140px] 2xl:pt-[250px]">
        <div className="mmd:ml-10 mmd:w-[823px] mmd:px-[53px] z-40 rounded-[40px] bg-[#00ACEA]/40 px-6 py-[63px] 2xl:ml-60">
          <motion.h4
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`text-primary-dark-blue !font-mona-sans mt-1 text-[30px] leading-[1.1em] font-medium lg:text-[52px] 2xl:text-[70px]`}
          >
            Led by Excellence. Driven by Empathy. Focused on You.
          </motion.h4>
          <motion.div
            variants={delayedFadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="body-normal font-archivo mt-4 !font-light">
              Graceland Psychiatry is a team of Physicans, Physician Assistants,
              Nurses, Psychiatric Nurse Practitioners and Therapists led by Femi
              Popoola, MD, MS. He is a United States Navy veteran and a
              physician psychiatrist who is double board - certified in General
              Psychiatry and Child and Adolescent Psychiatry. He is known for
              his sound clinical judgement, empathy and ability to connect with
              his patients. Our Physicians at Graceland are board-certified in
              General Psychiatry, Child and Adolescent Psychiatry, and Addiction
              Psychiatry.
            </p>
          </motion.div>
        </div>
        <div className="relative">
          <div className="xxs:h-[300px] relative flex h-[250px] w-full items-end justify-end sm:h-[400px] md:!h-[785px] xl:!w-full">
            <Image
              fill
              src="https://res.cloudinary.com/demw7uh0v/image/upload/v1705424856/Graceland%20Psychiatry%20web%20design/Dr_Femi_picture_jnjczc.jpg"
              alt="About Image"
              className="mmd:rounded-l-[40px] h-auto w-auto rounded-[40px] object-cover object-top"
            />
          </div>
          <h2 className="text-primary-dark-blue font-mona-sans mmd:text-[60px] absolute right-0 mt-4 mr-10 text-right text-[35px] leading-tight font-bold">
            Femi Popoola <br /> MD, MS
          </h2>
        </div>
      </section>
      <Newsletter />
    </>
  );
};

export default AboutPage;
