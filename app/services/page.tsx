import ServicesCard from "@/components/cards/ServicesCard";
import PartnersComponent from "@/components/pages/home/Partners";
import PsychiatricComp from "@/components/pages/home/PsychiatricComp";
import CustomButton from "@/components/shared/CustomButton";
import HeaderWrapper from "@/components/shared/HeaderWrapper";
import PartnerImage from "@/components/shared/PartnerImage";
import ServiceHeader from "@/components/shared/ServiceHeader";
import TextBox from "@/components/shared/TextBox";
import Navbar from "@/components/shared/navbar/Navbar";
import { Separator } from "@/components/ui/separator";
import { Partners, PaymentMethod, ServicesContent } from "@/constants";
import Image from "next/image";

const ServicesPage = () => {
  return (
    <main>
      <Navbar transparent={true} />
      <HeaderWrapper
        title="Our Services"
        description="Discover a compassionate approach to comprehensive
        mental health services tailored to your well-being"
      />
      <section className="relative mt-[-15%] xl:mt-[-10%] px-[24px] py-[30px] sm:px-[64px] sm:py-[80px] flex flex-col items-center gap-[52px] mmd:flex-row overflow-hidden ">
        <div className=" w-full">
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
            titleClass="mr-8 mmd:mr-8 xl:mr-28 h5-semibold"
            descClass="mr-8 mmd:mr-8 xl:mr-28"
            textDesc="Transcranial Magnetic Stimulation (TMS) Therapy
            is a neuromodulation treatment for patients suffering from depression who have not achieved satisfactory improvement from prior anti-depressant medication and psychotherapy."
            btnTitle="Book an Appointment"
            btnLink="/contact"
          />
        </div>
      </section>

      <div className="flex flex-col gap-[30px] sm:gap-[50px] mmd:gap-[70px]">
        {ServicesContent.slice(0, 6).map((service) => (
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
      <ServiceHeader
        title="Interventional Psychiatry"
        extraClass="!px-0 md:!px-[77px] my-[50px] lg:my-[100px]"
        minExtraClass="rounded-none md:rounded-[56px] "
        btn
        desc="Discover how cutting-edge treatments in Interventional Psychiatry are transforming lives. Our specialized approaches offer hope and healing for those facing
complex mental health challenges. Learn more about the innovative therapies available at Graceland Psychiatry."
        backgroundImage="https://res.cloudinary.com/demw7uh0v/image/upload/v1726128418/Graceland%20Psychiatry%20web%20design/interventional-psychiatry-1600x732_bin8t7.jpg"
      />

      <div className="flex flex-col gap-[30px] sm:gap-[50px] mmd:gap-[70px]">
        {ServicesContent.slice(6).map((service) => (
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
      <div className="padding mt-zero">
        <Separator className="mt-[100px] bg-black" />
      </div>
      {/* Separator */}
      {/* Partner Section */}
      <PartnersComponent
        title="We accept the following insurances"
        partners={Partners}
      />
      <div className="mt-[120px]">
        <PsychiatricComp />
      </div>
      {/* Payment Method */}
      <section className="px-[20px] sm:px-[64px] pt-[30px] mmd:pt-[90px] flex flex-col items-center justify-center gap-[50px]">
        <h5 className="h5-semibold">Accepted payment methods</h5>
        <div className="flex justify-center gap-[50px] lg:gap-[174px] flex-wrap w-full">
          {PaymentMethod.map((payment) => (
            <div key={payment}>
              <PartnerImage image={payment} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default ServicesPage;
