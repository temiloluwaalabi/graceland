import { MailCheckIcon } from "lucide-react";
import Image from "next/image";

import Container from "@/components/shared/Container";
import CustomButton from "@/components/shared/CustomButton";
import Navbar from "@/components/shared/navbar/Navbar";
import Newsletter from "@/components/shared/Newsletter";
import ServiceHeader from "@/components/shared/ServiceHeader";
import TitleBox from "@/components/shared/TitleBox";

const InterventionalPsychiatry = () => {
  return (
    <>
      <Navbar transparent={false} />
      <ServiceHeader
        title="Interventional Psychiatry"
        backgroundImage="https://res.cloudinary.com/demw7uh0v/image/upload/v1726128418/Graceland%20Psychiatry%20web%20design/interventional-psychiatry-1600x732_bin8t7.jpg"
      />
      <Container extraClass="flex flex-col lg:flex-row gap-[36px] items-center justify-center mt-[15px] lg:mt-[60px]">
        <div className="flex w-full flex-col gap-5">
          <h3 className="h3-bold">Interventional Psychiatry</h3>
          <p className="body-normal">
            Discover how cutting-edge treatments in Interventional Psychiatry
            are transforming lives. Our specialized approaches offer hope and
            healing for those facing complex mental health challenges. Learn
            more about the innovative therapies available at Graceland
            Psychiatry.
          </p>
          <CustomButton
            title="Book an Appointment"
            btnLink="/book-an-appointment"
            btnClass="bg-primary-500 text-white mt-[10px]"
            icon={MailCheckIcon}
            showIcon
          />
        </div>
        <div className="flex w-full justify-center">
          <div className="relative">
            <Image
              src="https://res.cloudinary.com/demw7uh0v/image/upload/v1726135902/Graceland%20Psychiatry%20web%20design/Group_4_xunibk.png"
              alt="Psychiatric Image One"
              height={440}
              width={655}
              className="z-10 h-full w-full rounded-[58px] object-cover"
            />
          </div>
        </div>
      </Container>
      <Container extraClass="flex flex-col-reverse lg:flex-row gap-x-[52px] gap-y-[30px] mt-[15px] lg:mt-[60px] items-center justify-center">
        <div className="w-full">
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1726128412/Graceland%20Psychiatry%20web%20design/7xm.xyz310439_udh8k9.jpg"
            alt="Evaluation Image"
            width={645}
            height={623}
            className="h-[350px] w-full rounded-[53px] object-cover lg:h-[623px] lg:w-[645px]"
          />
        </div>
        <div className="flex w-full flex-col gap-5">
          <TitleBox
            title="BrainView NeuralScan Testing"
            titleClass="h3-bold text-black"
            desc="What if you were wrongly diagnosed? At Graceland, we employ EEG brain testing to identify biological markers of psychiatric disorders. This improves our diagnostic accuracy and assists us in better understanding how your brain works."
            descClass="!body-normal"
            alignment="flex flex-col justify-center gap-[20px]"
          />
        </div>
      </Container>
      <Container extraClass="flex flex-col-reverse lg:flex-row-reverse gap-x-[52px] gap-y-[30px] mt-[15px] lg:mt-[60px] items-center justify-between">
        <div className="flex w-full items-center justify-end">
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1726128412/Graceland%20Psychiatry%20web%20design/7xm.xyz238788_xrbx4m.jpg"
            alt="Evaluation Image"
            width={645}
            height={623}
            className="h-[350px] w-full rounded-[53px] object-cover lg:h-[623px] lg:w-[645px]"
          />
        </div>
        <div className="flex w-full flex-col gap-5">
          <TitleBox
            title="Highly-skilled
medication
management"
            titleClass="h3-bold text-black"
            desc="Sometimes this may be all
you need to feel better. "
            descClass=""
            alignment="flex flex-col justify-center gap-[20px]"
          />
        </div>
      </Container>
      <Container extraClass="flex flex-col-reverse lg:flex-row gap-x-[52px] gap-y-[30px] mt-[15px] lg:mt-[60px] items-center justify-center">
        <div className="w-full">
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1726128411/Graceland%20Psychiatry%20web%20design/7xm.xyz233184_umg4d7.jpg"
            alt="Evaluation Image"
            width={645}
            height={623}
            className="h-[350px] w-full rounded-[53px] object-cover lg:h-[623px] lg:w-[645px]"
          />
        </div>
        <div className="flex w-full flex-col gap-5">
          <TitleBox
            title="Rejoyn"
            titleClass="h3-bold text-black"
            desc="The first and only FDA-
approved prescription
app for the treatment of
depression.  "
            descClass=""
            alignment="flex flex-col justify-center gap-[20px]"
          />
        </div>
      </Container>
      <Container extraClass="flex flex-col-reverse lg:flex-row-reverse gap-x-[52px] gap-y-[30px] mt-[15px] lg:mt-[60px] items-center justify-between">
        <div className="flex w-full items-center justify-end">
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1726128411/Graceland%20Psychiatry%20web%20design/7xm.xyz731021_hy08o3.jpg"
            alt="Evaluation Image"
            width={645}
            height={623}
            className="h-[350px] w-full rounded-[53px] object-cover lg:h-[623px] lg:w-[645px]"
          />
        </div>
        <div className="flex w-full flex-col gap-5">
          <TitleBox
            title="MDMA-Assisted
Psychotherapy"
            titleClass="h3-bold text-black"
            desc="MDMA used alongside
psychological intervention
can be helpful in moderate
or severe PTSD."
            descClass=""
            alignment="flex flex-col justify-center gap-[20px]"
          />
        </div>
      </Container>
      <Container extraClass="flex flex-col-reverse lg:flex-row gap-x-[52px] gap-y-[30px] mt-[15px] lg:mt-[60px] items-center justify-center">
        <div className="w-full">
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1705763688/Graceland%20Psychiatry%20web%20design/316ef21a010a5c4d0bf0ddb9102e8997_vlqroc.png"
            alt="Evaluation Image"
            width={645}
            height={623}
            className="h-[350px] w-full rounded-[53px] object-cover lg:h-[623px] lg:w-[645px]"
          />
        </div>
        <div className="flex w-full flex-col gap-5">
          <TitleBox
            title="Spravato"
            titleClass="h3-bold text-black"
            desc="Intranasal Esketamine
administered in-office.
Can help with anxiety and
depression, and cause rapid
resolution of suicidal thoughts
within a few days.  "
            descClass=""
            alignment="flex flex-col justify-center gap-[20px]"
          />
        </div>
      </Container>
      <Container extraClass="flex flex-col-reverse lg:flex-row-reverse gap-x-[52px] gap-y-[30px] mt-[15px] lg:mt-[60px] items-center justify-between">
        <div className="flex w-full items-center justify-end">
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1726128413/Graceland%20Psychiatry%20web%20design/7xm.xyz591440_xzla7e.jpg"
            alt="Evaluation Image"
            width={645}
            height={623}
            className="h-[350px] w-full rounded-[53px] object-cover lg:h-[623px] lg:w-[645px]"
          />
        </div>
        <div className="flex w-full flex-col gap-5">
          <TitleBox
            title="Ketamine injection"
            titleClass="h3-bold text-black"
            desc="Administered in-office for
the treatment of depression,
anxiety and PTSD. "
            descClass=""
            alignment="flex flex-col justify-center gap-[20px]"
          />
        </div>
      </Container>
      <Container extraClass="flex flex-col-reverse lg:flex-row gap-x-[52px] gap-y-[30px] mt-[15px] lg:mt-[60px] items-center justify-center">
        <div className="w-full">
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1726128411/Graceland%20Psychiatry%20web%20design/7xm.xyz194198_mi0uvp.jpg"
            alt="Evaluation Image"
            width={645}
            height={623}
            className="h-[350px] w-full rounded-[53px] object-cover lg:h-[623px] lg:w-[645px]"
          />
        </div>
        <div className="flex w-full flex-col gap-5">
          <TitleBox
            title="Vitamins and Supplements"
            titleClass="h3-bold text-black"
            desc="We may suggest some of
these as adjuncts in your
treatment.  "
            descClass=""
            alignment="flex flex-col justify-center gap-[20px]"
          />
        </div>
      </Container>
      <Container extraClass="flex flex-col-reverse lg:flex-row-reverse gap-x-[52px] gap-y-[30px] mt-[15px] lg:mt-[60px] items-center justify-between">
        <div className="flex w-full items-center justify-end">
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1726128412/Graceland%20Psychiatry%20web%20design/tms_ijjlfo.jpg"
            alt="Evaluation Image"
            width={645}
            height={623}
            className="h-[350px] w-full rounded-[53px] object-cover lg:h-[623px] lg:w-[645px]"
          />
        </div>
        <div className="flex w-full flex-col gap-5">
          <TitleBox
            title="TMS"
            titleClass="h3-bold text-black"
            desc="We use magnetic energy
to treat a specific part of
your brain to achieve high
level success in the treatment
of depression, anxiety, or OCD.
This treatment has the least
amount of potential side effects
compared with any other available
treatment modalities for mental
illnesses."
            descClass=""
            alignment="flex flex-col justify-center gap-[20px]"
          />
        </div>
      </Container>
      <Newsletter />
    </>
  );
};

export default InterventionalPsychiatry;
