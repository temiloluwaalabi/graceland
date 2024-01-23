import Container from "@/components/shared/Container";
import CustomButton from "@/components/shared/CustomButton";
import BoxIcon from "@/components/shared/IconBox";
import ServiceHeader from "@/components/shared/ServiceHeader";
import TitleBox from "@/components/shared/TitleBox";
import Navbar from "@/components/shared/navbar/Navbar";
import { PhoneCallIcon } from "lucide-react";
import Image from "next/image";

const PsychiatricTesting = () => {
  const evaluationContent = [
    "Include the patient while making decisions about an initial treatment plan",
    "Rule out other physical conditions that might be causing the symptoms",
    "Densify long-term problems that might emerge in the future",
    "Make changes in the treatment if needed, for those who have had a psychiatric evaluation in the past",
    "Confirm the diagnosis of a mental disorder that requires treatment by a psychiatrist",
  ];
  return (
    <>
      <Navbar transparent={false} />
      <ServiceHeader
        title="Psychiatric Evaluation
        and Testing"
        backgroundImage="https://res.cloudinary.com/demw7uh0v/image/upload/v1705763675/Graceland%20Psychiatry%20web%20design/5ab6f78a0c23f23ab0baa346428f2817_xaokvy.png"
      />
      <Container extraClass="flex flex-col lg:flex-row gap-[36px] items-center justify-center mt-[30px] lg:mt-[80px]">
        <div className="flex flex-col gap-5 w-full">
          <h3 className="h3-bold">Psychiatric Evaluation and Testing</h3>
          <p className="body-normal">
            At Graceland Psychiatry, our evaluations are customized and tailored
            to the individual’s needs. We specialize in providing truly
            comprehensive health and wellness evaluations and a workable plan
            for future health to those who want to improve their quality of
            life. If you would like to learn more about Graceland Psychiatry,
            please do not hesitate to reach out.
          </p>
          <CustomButton
            title="Book an Appointment"
            btnLink="appointment"
            btnClass="bg-primary-500 text-white mt-[10px]"
            icon={PhoneCallIcon}
          />
        </div>
        <div
          className="w-full flex relative
        "
        >
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1706022182/9dc24467105bfb1d65a85c1c275db18f_1_usbgqu.png"
            alt="Psychiatric Image One"
            height={440}
            width={393}
            className="w-full md:w-[393px] h-[350px] md:h-[440px] object-cover rounded-[58px]"
          />
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1706022186/33815933870c4a5f1aaf6a2a3b084785_1_gxgthm.png"
            alt="Psychiatric Image One"
            height={440}
            width={393}
            className="hidden md:flex w-[360px] md:w-[393px] h-[440px] object-cover rounded-[58px] absolute bottom-0 left-0 rotate-[8deg] translate-x-[0%] md:translate-x-[40%]"
          />
        </div>
      </Container>
      {/* <Container extraClass="flex flex-col-reverse lg:flex-row-reverse gap-[36px] items-center justify-center mt-[50px] lg:mt-[80px]">
        <div className="flex flex-col gap-5 w-full pl-[40px]">
          <h3 className="h3-bold">Psychiatric Evaluation and Testing</h3>
          <p className="body-normal">
            At Graceland Psychiatry, our evaluations are customized and tailored
            to the individual’s needs. We specialize in providing truly
            comprehensive health and wellness evaluations and a workable plan
            for future health to those who want to improve their quality of
            life. If you would like to learn more about Graceland Psychiatry,
            please do not hesitate to reach out.
          </p>
          <CustomButton
            title="Book an Appointment"
            btnLink="appointment"
            btnClass="bg-primary-500 text-white mt-[10px]"
            icon={PhoneCallIcon}
          />
        </div>
        <div
          className="w-full flex relative
        "
        >
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1706022182/9dc24467105bfb1d65a85c1c275db18f_1_usbgqu.png"
            alt="Psychiatric Image One"
            height={440}
            width={393}
            className="w-[360px] md:w-[393px] h-[350px] md:h-[440px] object-cover rounded-[58px]"
          />
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1706022186/33815933870c4a5f1aaf6a2a3b084785_1_gxgthm.png"
            alt="Psychiatric Image One"
            height={440}
            width={393}
            className="hidden md:flex w-[360px] md:w-[393px] h-[440px] object-cover rounded-[58px] absolute bottom-0 left-0 rotate-[8deg] translate-x-[0%] md:translate-x-[40%]"
          />
        </div>
      </Container> */}
      <Container extraClass="flex flex-col-reverse lg:flex-row gap-x-[52px] gap-y-[30px] items-center justify-center">
        <div className="w-full">
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1705763675/Graceland%20Psychiatry%20web%20design/5ab6f78a0c23f23ab0baa346428f2817_xaokvy.png"
            alt="Evaluation Image"
            width={645}
            height={746}
            className="h-[350px] lg:h-[746px] w-full lg:w[645px] object-cover rounded-[53px]"
          />
        </div>
        <div className="w-full flex flex-col gap-5">
          <TitleBox
            title="What is a Psychiatric
          Evaluation?"
            titleClass="h3-bold text-black"
            desc="A psychiatric evaluation is a diagnostic tool employed
          by a psychiatrist. It may be used to diagnose problems
          with memory, thought processes, and behaviors.
          Diagnoses can include depression, schizophrenia, anxiety,
          bipolar disorder, and addiction. A psychiatric evaluation
          aims to:"
            descClass=""
            alignment="flex flex-col items-center justify-center gap-[20px]"
          />
          {evaluationContent.map((content, i) => (
            <div key={`${i}-${content}`}>
              <BoxIcon
                icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                title={content}
                serviceTitle
              />
            </div>
          ))}
        </div>
      </Container>
    </>
  );
};

export default PsychiatricTesting;
