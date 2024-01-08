"use client";
import Container from "@/components/shared/Container";
import Heading from "@/components/shared/Heading";
import TextBox from "@/components/shared/TextBox";
import Navbar from "@/components/shared/navbar/Navbar";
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
      <section className="bg-black w-full h-[600px] lg:h-screen flex flex-col justify-center items-center pt-[30px] xxs:pt-[70px] xs:pt-[75px] mmd:pt-[150px]">
        <div className="absolute w-full top-0 right-0 flex items-center justify-end h-[600px] lg:h-full z-0 mix-blend-hard-light overflow-hidden">
          <Image
            fill
            src="/assets/images/hero-img.png"
            alt="hero image"
            className="object-cover translate-x-[30%]"
          />
        </div>
        <div className="z-10 mb-auto h-full flex flex-col justify-center px-[35px] gap-[15px] md:gap-[26px]">
          <Heading
            title={`Embrace Great Care,
            Great Mind, Great Life!`}
            description="Experience Mental Health Care at its Best.
            "
          />
          <div className="flex flex-col md:flex-row items-center justify-center gap-x-10 gap-y-4 mt-1">
            <button className="body-medium flex items-center justify-center gap-[18px] px-[36px] py-[15px] md:py-[20px] rounded-[200px] bg-primary-500 text-white">
              Book an Appointment
            </button>
            <button className="body-medium flex items-center justify-center gap-[18px] px-[36px] py-[15px] md:py-[20px] rounded-[200px] bg-transparent border border-white  text-white">
              <PhoneCallIcon width={24} height={24} color="white" />
              Contact Us
            </button>
          </div>
        </div>
        <div
          className="w-[98px] h-[98px] flex items-center justify-center cursor-pointer z-50 mt-5 mb-14"
          onClick={scrollToNextSection}
        >
          <ChevronDown width={67.293} height={64.615} color="white" />
        </div>
      </section>
      <section
        className="relative px-[24px] py-[30px] sm:px-[77px] sm:py-[30px] flex flex-col items-center gap-[52px] mmd:flex-row overflow-hidden"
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
            titleClass="mr-20 mmd:mr-8 xl:mr-20"
            descClass="mr-24 mmd:mr-8 xl:mr-24"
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
        {/* <div className="absolute right-0">
          <div className="w-[578px] flex items-end justify-end h-[578px] relative bg-red-900">
            
          </div>
        </div> */}

        {/* <div className="absolute right-0">
          <div className="w-[578px] flex items-end justify-end h-[578px] relative bg-red-900">
            <Image
              fill
              src="/assets/images/curvebg.png"
              className="object-contain absolute"
              alt="Curved Bg"
            />
          </div>
        </div> */}
      </section>
    </main>
  );
}
