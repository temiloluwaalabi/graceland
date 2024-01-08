import Container from "@/components/shared/Container";
import Navbar from "@/components/shared/navbar/Navbar";
import { ArrowDown, ChevronDown, PhoneCallIcon } from "lucide-react";
import Image from "next/image";

export default function Home() {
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
        <div className="z-10 mb-auto h-full flex px-[20px]">
          <div className="flex flex-col justify-center items-center gap-[15px] md:gap-[26px] text-white">
            <h1 className="h1-bold text-center">
              Embrace Great Care, <br className="hidden lg:flex" />
              Great Mind, Great Life!
            </h1>
            <p className="body-normal text-center">
              Experience Mental Health Care at its Best.
            </p>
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
        </div>
        <div className="w-[98px] h-[98px] flex items-center justify-center cursor-pointer z-50">
          <ChevronDown width={67.293} height={64.615} color="white" />
        </div>
      </section>
    </main>
  );
}
