"use client";
import IconBox from "@/components/cards/IconBox";
import Container from "@/components/shared/Container";
import CustomButton from "@/components/shared/CustomButton";
import Heading from "@/components/shared/Heading";
import BoxIcon from "@/components/shared/IconBox";
import Newsletter from "@/components/shared/Newsletter";
import PartnerImage from "@/components/shared/PartnerImage";
import TextBox from "@/components/shared/TextBox";
import TitleBox from "@/components/shared/TitleBox";
import Navbar from "@/components/shared/navbar/Navbar";
import { Separator } from "@/components/ui/separator";
import {
  HomeTherapyContent,
  Partners,
  psychiatricContent,
  servicesContent,
} from "@/constants";
import { ArrowDown, ChevronDown, PhoneCallIcon } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

export default function Home() {
  const nextSectionRef = useRef<HTMLDivElement>(null);

  const scrollToNextSection = () => {
    if (nextSectionRef.current) {
      nextSectionRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };
  return (
    <main className="">
      <Navbar transparent={true} />
      {/* Hero Section */}
      <section className="bg-black w-full h-[600px] lg:h-screen flex flex-col justify-center items-center pt-[30px] xxs:pt-[70px] xs:pt-[75px] mmd:pt-[150px]">
        <div className="absolute w-full top-0 right-0 flex items-center justify-end h-[600px] lg:h-full z-0 mix-blend-hard-light overflow-hidden">
          <Image
            fill
            src="/assets/images/hero-img.png"
            alt="hero image"
            className="object-cover w-auto h-auto translate-x-[30%]"
          />
        </div>
        <div className="z-10 mb-auto h-full flex flex-col justify-center px-[20px] gap-[15px] md:gap-[26px]">
          <Heading
            title={`Embrace Great Care,
            Great Mind, Great Life!`}
            description="Experience Mental Health Care at its Best.
            "
          />
          <div className="flex flex-col md:flex-row items-center justify-center gap-x-10 gap-y-4 mt-1">
            <CustomButton
              title="Book an Appointment"
              btnLink="appointment"
              btnClass="bg-primary-500 text-white"
              icon={PhoneCallIcon}
            />
            <CustomButton
              title="Contact Us"
              btnLink="contact"
              btnClass="bg-transparent border border-white  text-white"
              icon={PhoneCallIcon}
              showIcon
            />
          </div>
        </div>
        <div
          className="w-[98px] h-[98px] flex items-center justify-center cursor-pointer z-50 mt-5 mb-14"
          onClick={scrollToNextSection}
        >
          <ChevronDown width={67.293} height={64.615} color="white" />
        </div>
      </section>
      {/* About Us Section */}
      <section
        className="relative px-[24px] py-[30px] sm:px-[64px] sm:py-[80px] flex flex-col items-center gap-[52px] mmd:flex-row overflow-hidden"
        ref={nextSectionRef}
      >
        <div className=" w-full">
          <div className="">
            <Image
              width={672}
              height={745}
              src="/assets/images/union.png"
              className="object-contain"
              alt="image"
            />
          </div>
        </div>
        <div className="relative w-full">
          <TextBox
            textTitle="Experience Mental health care at its
              best."
            titleClass="mr-8 mmd:mr-8 xl:mr-28"
            descClass="mr-8 mmd:mr-8 xl:mr-28"
            textDesc={`The team here at GraceLand is led by a physician with specialized training in Psychiatry and Child and
              Adolescent Psychiatry.
              `}
            secondDesc="Our goal is to provide patient-centered care with 100%
              satisfaction. You can be confident that the best treatment
              options will be offered throughout your care."
            btnTitle="About Us"
            btnLink="/about"
          />
          <Image
            width={578}
            height={578}
            src="/assets/images/curvebg.png"
            className="object-contain absolute w-[578px] h-[578px] top-0 right-0 translate-x-[32%] xs:translate-x-[35%] md:translate-x-[48%] translate-y-[-10%] md:translate-y-[-10%] mmd:translate-y-[-1%] xl:translate-y-[-25%]"
            alt="Curved Bg"
          />
        </div>
      </section>
      {/* Services section */}
      <section className="padding">
        <div className="flex flex-col justify-center items-center gap-5">
          <TitleBox
            title="Our Services"
            titleClass="h3-bold text-primary-500"
            desc="We diagnose and treat mental health issues in children, adolescents
            and adults."
            alignment="flex flex-col items-center justify-center"
          />

          <div className="pt-[30px] lg:pt-[120px] w-full flex flex-row justify-center items-center flex-wrap gap-x-20 gap-y-[30px] lg:gap-y-[100px]">
            {/* Icon Box */}
            {servicesContent.map((item) => (
              <div key={item.BoxTitle}>
                <IconBox
                  icon={item.icon}
                  BoxTitle={item.BoxTitle}
                  boxDesc={item.boxDesc}
                  serviceLink={item.serviceLink}
                />
              </div>
            ))}
          </div>
        </div>
        {/* Separator */}
        <Separator className="mt-[100px] bg-black" />
      </section>
      {/* Partner Section */}
      <section className="px-[20px] py-[30px] sm:px-[64px] sm:py-[10px] flex flex-col items-center justify-center gap-[50px]">
        <h5 className="h5-semibold">We accept the following insurances</h5>
        <div className="flex justify-between gap-[16px] flex-wrap w-full">
          {Partners.map((partner) => (
            <div key={partner}>
              <PartnerImage image={partner} />
            </div>
          ))}
        </div>
      </section>
      {/* Therapy section */}

      <section className="padding flex flex-col lg:flex-row gap-y-[50px] gap-[13px] justify-between relative">
        <div className="w-full lg:w-6/12 flex flex-col gap-[20px] pr-[20px]">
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
        </div>
        <div className="relative w-full lg:w-7/12 h-[450px] lg:h-[708px] z-10">
          <Image
            fill
            src="/assets/images/therapysec.png"
            alt="Therapy Image"
            className="object-cover h-auto w-auto rounded-[30px] z-10"
          />
        </div>
      </section>
      {/* Psychiatric Care */}
      <section className="bg-black flex flex-col mmd:flex-row relative">
        <Image
          src="/assets/images/curv.png"
          width={240}
          height={578}
          alt="Curve"
          className="object-cover absolute left-0 top-0 z-0 translate-y-[-36%]"
        />
        <div className="flex flex-col gap-[30px] px-[32px] mmd:px-[72px] py-[57px] mmd:py-[107px] w-full mmd:w-6/12">
          <TitleBox
            title="Transparent &
            Affordable
            Psychiatric Care"
            titleClass="h2-semibold text-white max-w-[500px] max-lg:w-full"
            descClass="text-white"
            desc="We accept credit and debit cards for self-pay,
            co-pays and other fees not paid by your insurance"
            alignment="flex flex-col items-start justify-center gap-[20px]"
          />
          <div className="flex flex-col gap-[20px]">
            {psychiatricContent.map((content) => (
              <div key={content.title} className="text-white">
                <BoxIcon
                  icon={content.icon}
                  desc={content.desc}
                  title={content.title}
                  payment={content.payment}
                />
              </div>
            ))}
          </div>
          <CustomButton
            title="Contact Us"
            icon={PhoneCallIcon}
            showIcon
            btnLink="contact"
            btnClass=" bg-primary-500 text-white"
          />
        </div>
        <div className="bg-[url('/assets/images/psybg.png')] w-full h-[450px] mmd:h-auto mmd:w-6/12 bg-center bg-no-repeat bg-cover"></div>
      </section>

      {/* Newsletter */}
      <Newsletter />
    </main>
  );
}
