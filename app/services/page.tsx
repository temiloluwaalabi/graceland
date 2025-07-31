"use client";
import ServicesCard from "@/components/cards/ServicesCard";
import TextBox from "@/components/shared/TextBox";
import Navbar from "@/components/shared/navbar/Navbar";
import { ServicesContent } from "@/constants";
import Image from "next/image";
import { delayedFadeInUp, fadeInUp } from "@/lib/animations/variants";
import { motion } from "framer-motion";
import SSServiceHeader from "@/components/shared/SSServiceHeader";
const ServicesPage = () => {
  return (
    <main className="2xl:space-y-10">
      <Navbar transparent={false} />
      <section className="mx-10">
        <section className="relative flex h-[480px] w-full flex-col items-center justify-center overflow-hidden rounded-[40px] bg-black/45 py-[150px] pr-[53px] pl-[129px]">
          <div className="absolute top-0 left-0 z-10 h-full w-full bg-black/45" />
          <div className="absolute bottom-0 left-0 z-0 flex h-[600px] w-full items-center justify-end overflow-hidden mix-blend-hard-light lg:h-full">
            <Image
              fill
              src="https://res.cloudinary.com/davidleo/image/upload/v1753771560/graceland/947e96ceefa1fbdcbb1dff8a282a716f4bd0f70b_ys6b4t.png"
              priority
              alt="hero image"
              quality={100}
              className="h-auto w-auto object-cover object-top"
            />
          </div>
          <div className="z-30 mt-3 flex w-full items-center justify-between gap-[15px] text-white md:mt-10 md:gap-[20px]">
            <motion.h1
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="h1-bold text-center"
            >
              Our Services
            </motion.h1>
            <motion.p
              variants={delayedFadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="body-normal max-w-[535px] text-left"
            >
              Discover a compassionate approach to comprehensive mental health
              services tailored to your well-being
            </motion.p>
          </div>
        </section>
      </section>

      <section className="mx-10 flex items-center justify-between gap-10 py-[72px]">
        <div className="flex w-full items-center justify-center">
          <div className="">
            <Image
              width={672}
              height={745}
              src="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761659/Graceland%20Psychiatry%20web%20design/Union_y7eunf.png"
              className="object-contain"
              alt="image"
            />
          </div>
        </div>
        <div className="relative w-full">
          <TextBox
            textTitle="Experience Mental health care at its
              best."
            titleClass="mr-8 mmd:mr-8 xl:mr-28 h2-semibold text-primary-500 max-w-[547px] mb-[30px]"
            descClass="mr-8 mmd:mr-8 xl:mr-28 max-w-[572px]"
            textDesc="The team here at GraceLand is led by a physician with
specialized training in General Psychiatry and Child and
Adolescent Psychiatry.

"
            secondDesc="Our goal is to provide patient-centered care with 100%
satisfaction. You can be confident that the best treatment
options will be offered throughout your care."
            btnTitle="Book an Appointment"
            btnLink="/contact"
          />
        </div>
      </section>

      <div className="mx-10">
        <div className="mmd:gap-[70px] flex flex-col gap-[30px] rounded-[60px] bg-white px-[42px] py-[40px] 2xl:gap-[50px] 2xl:py-[90px]">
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
      </div>

      <div className="mx-10">
        <div className="mmd:gap-[70px] flex flex-col gap-[30px] rounded-[60px] bg-white px-[42px] py-[90px] sm:gap-[50px]">
          <SSServiceHeader
            title="Interventional Psychiatry"
            extraClass="!px-0 !py-0"
            minExtraClass="rounded-none md:rounded-[56px] !h-[624px] "
            btn
            desc="Discover how cutting-edge treatments in Interventional Psychiatry are transforming lives. Our specialized approaches offer hope and healing for those facing
complex mental health challenges. Learn more about the innovative therapies available at Graceland Psychiatry."
            backgroundImage="https://res.cloudinary.com/demw7uh0v/image/upload/v1726128418/Graceland%20Psychiatry%20web%20design/interventional-psychiatry-1600x732_bin8t7.jpg"
          />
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
      </div>
    </main>
  );
};

export default ServicesPage;
