"use client";
import { motion } from "framer-motion";
import Image from "next/image";

import ServicesCard from "@/components/cards/ServicesCard";
import MaxWidthContainer from "@/components/layout/max-width-container";
import Navbar from "@/components/shared/navbar/Navbar";
import Newsletter from "@/components/shared/Newsletter";
import SSServiceHeader from "@/components/shared/SSServiceHeader";
import TextBox from "@/components/shared/TextBox";
import { ServicesContent } from "@/constants";
import { delayedFadeInUp, fadeInUp } from "@/lib/animations/variants";

const ServicesPage = () => {
  return (
    <main className="">
      <Navbar transparent={false} />
      <section className="mmd:mx-8 mx-0 mt-6 lg:mx-10">
        <section className="mmd:rounded-[20px] relative flex h-[300px] w-full flex-col items-center justify-center overflow-hidden bg-black/45 px-[20px] py-[60px] sm:h-[350px] sm:rounded-[25px] sm:px-[30px] sm:py-[80px] md:h-[400px] md:rounded-[30px] md:px-[40px] md:py-[100px] lg:h-[480px] lg:rounded-[40px] lg:py-[150px] lg:pr-[53px] lg:pl-[129px]">
          <div className="absolute top-0 left-0 z-10 h-full w-full bg-black/45" />
          <div className="absolute bottom-0 left-0 z-0 flex h-[400px] w-full items-center justify-end overflow-hidden sm:h-[450px] md:h-[500px] lg:h-[600px] xl:h-full">
            <Image
              fill
              src="https://res.cloudinary.com/davidleo/image/upload/v1753771560/graceland/947e96ceefa1fbdcbb1dff8a282a716f4bd0f70b_ys6b4t.png"
              priority
              alt="hero image"
              quality={100}
              className="h-auto w-auto object-cover object-top"
            />
          </div>
          <div className="z-30 mt-2 flex w-full flex-col items-center justify-center gap-[10px] text-white sm:mt-3 sm:gap-[12px] md:mt-6 md:gap-[15px] lg:mt-3 lg:flex-row lg:items-center lg:justify-between lg:gap-[15px] xl:mt-10 xl:gap-[20px]">
            <motion.h1
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="h1-bold text-center text-[28px] leading-tight sm:text-[36px] md:text-[44px] lg:text-left lg:text-[52px] xl:text-[60px]"
            >
              Our Services
            </motion.h1>
            <motion.p
              variants={delayedFadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="body-normal max-w-[90%] text-center text-sm sm:max-w-[400px] sm:text-base md:max-w-[500px] lg:max-w-[535px] lg:text-left"
            >
              Discover a compassionate approach to comprehensive mental health
              services tailored to your well-being
            </motion.p>
          </div>
        </section>
      </section>

      <section className="mx-4 flex flex-col items-center justify-between gap-6 py-[40px] sm:mx-6 sm:gap-8 sm:py-[50px] md:mx-8 md:gap-10 md:py-[60px] lg:mx-10 lg:flex-row lg:py-[72px]">
        <div className="order-2 flex w-full items-center justify-center lg:order-1">
          <div className="">
            <Image
              width={672}
              height={745}
              src="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761659/Graceland%20Psychiatry%20web%20design/Union_y7eunf.png"
              className="h-auto w-auto max-w-[300px] object-contain sm:max-w-[400px] md:max-w-[500px] lg:max-w-[600px] xl:max-w-[672px]"
              alt="image"
            />
          </div>
        </div>
        <div className="relative order-1 w-full lg:order-2">
          <TextBox
            textTitle="Experience Mental health care at its best."
            titleClass="mr-4 sm:mr-6 md:mr-8 mmd:mr-8 xl:mr-28 h2-semibold text-primary-500 max-w-[600px] mb-[20px] sm:mb-[25px] md:mb-[30px] text-[20px] sm:text-[24px] md:text-[28px] lg:!text-[64px]"
            descClass="mr-4 sm:mr-6 md:mr-8 mmd:mr-8 xl:mr-28 max-w-[572px] text-sm sm:text-base"
            textDesc="The team here at GraceLand is led by a physician with specialized training in General Psychiatry, Child and Adolescent Psychiatry."
            secondDesc="Our goal is to provide patient-centered care with 100% satisfaction. You can be confident that the best treatment options will be offered throughout your care."
            btnTitle="Book an Appointment"
            btnLink="/book-an-appointment"
          />
        </div>
      </section>

      <div className="mx-4 sm:mx-6 md:mx-8 lg:mx-10">
        <MaxWidthContainer
          className="relative !mt-0 !mb-0 flex h-full flex-col !py-0"
          innerClass="!mt-0 !pt-0"
        >
          <div className="mmd:gap-[70px] flex flex-col gap-[20px] md:gap-[30px]">
            {ServicesContent.slice(0, 8).map((service) => (
              <div key={service.title}>
                <ServicesCard
                  backgd={service.background}
                  title={service.title}
                  desc={service.desc}
                  otherClasses={service.otherClasses}
                  serviceLink={service.serviceLink}
                  show={service.showbtn}
                  image={service.image}
                />
              </div>
            ))}
          </div>
        </MaxWidthContainer>
        {/* <div className="mmd:gap-[70px] flex flex-col gap-[20px] rounded-[30px] bg-white px-[20px] py-[30px] sm:gap-[25px] sm:rounded-[40px] sm:px-[30px] sm:py-[35px] md:gap-[30px] md:px-[35px] md:py-[40px] lg:rounded-[60px] lg:px-[42px] lg:py-[40px] 2xl:gap-[50px] 2xl:py-[90px]"></div> */}
      </div>

      <div className="mx-4 !py-0 sm:mx-6 md:mx-8 lg:mx-10">
        <MaxWidthContainer
          className="flex-col!py-0 relative !mt-0 !mb-0 flex h-full"
          innerClass="!mt-0 !pt-0 space-y-10"
        >
          <SSServiceHeader
            title="Interventional Psychiatry"
            extraClass="!px-0 !py-0"
            layoverClass="rounded-[20px] sm:rounded-[30px] md:rounded-[40px] lg:rounded-none xl:rounded-[56px]"
            minExtraClass="rounded-[20px] sm:rounded-[30px] md:rounded-[40px] lg:rounded-none xl:rounded-[56px] !h-[400px] sm:!h-[400px] md:!h-[500px] lg:!h-[624px]"
            btn
            desc="Discover how cutting-edge treatments in Interventional Psychiatry are transforming lives. Our specialized approaches offer hope and healing for those facing complex mental health challenges. Learn more about the innovative therapies available at Graceland Psychiatry."
            backgroundImage="https://res.cloudinary.com/demw7uh0v/image/upload/v1726128418/Graceland%20Psychiatry%20web%20design/interventional-psychiatry-1600x732_bin8t7.jpg"
          />
          <div className="mmd:gap-[70px] flex flex-col gap-[20px] md:gap-[30px]">
            {ServicesContent.slice(8).map((service) => (
              <div key={service.title}>
                <ServicesCard
                  backgd={service.background}
                  title={service.title}
                  desc={service.desc}
                  otherClasses={service.otherClasses}
                  serviceLink={service.serviceLink}
                  show={service.showbtn}
                  image={service.image}
                />
              </div>
            ))}
          </div>
        </MaxWidthContainer>
        {/* <div className="mmd:gap-[70px] flex flex-col gap-[20px] rounded-[30px] bg-white px-[20px] py-[40px] sm:gap-[25px] sm:rounded-[40px] sm:px-[30px] sm:py-[50px] md:gap-[40px] md:px-[35px] md:py-[60px] lg:rounded-[60px] lg:px-[42px] lg:py-[90px] xl:gap-[50px]">
          
        
        </div> */}
      </div>
      <Newsletter />
    </main>
  );
};

export default ServicesPage;
