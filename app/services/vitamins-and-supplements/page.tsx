import Container from "@/components/shared/Container";
import CustomButton from "@/components/shared/CustomButton";
import BoxIcon from "@/components/shared/IconBox";
import ServiceHeader from "@/components/shared/ServiceHeader";
import TitleBox from "@/components/shared/TitleBox";
import Navbar from "@/components/shared/navbar/Navbar";
import { MailCheckIcon, PhoneCallIcon } from "lucide-react";
import Image from "next/image";

const PsychiatricTesting = () => {
  const evaluationContent = [
    {
      title: "What Are Vitamins and Supplements?",
      desc: "There are over 90 000 different supplements on the market. Some are derived from natural sources such as fish oil; however, many are created in a laboratory.",
    },
    {
      title: "Do I Need to Take a Vitamin or Supplement?",
      desc: "For most people, the answer is no. Vitamins and supplements often advertise health benefits, such as improved thinking, better heart health, and a stronger immune system. For years, doctors have recommended certain supplements such as fish oil and multivitamins. However, these claims have not been supported by evidence from medical research.",
    },
  ];
  return (
    <>
      <Navbar transparent={false} />
      <ServiceHeader
        title="Vitamins and Supplements"
        backgroundImage="https://res.cloudinary.com/demw7uh0v/image/upload/v1705763675/Graceland%20Psychiatry%20web%20design/5ab6f78a0c23f23ab0baa346428f2817_xaokvy.png"
      />
      <Container extraClass="flex flex-col lg:flex-row gap-[40px] items-center justify-center mt-[15px] lg:mt-[80px]">
        <div className="flex flex-col gap-5 w-full md:pr-10">
          <h3 className="h3-bold">Vitamins and Supplements</h3>
          <p className="body-normal">
            Vitamins and nutritional supplements include a very wide range of
            vitamins, minerals, and chemicals meant to add to the nutrients that
            people get through their diet.
          </p>
          <CustomButton
            title="Book an Appointment"
            btnLink="/contact"
            btnClass="bg-primary-500 text-white mt-[10px]"
            icon={MailCheckIcon}
            showIcon
          />
        </div>
        <div
          className="w-full flex justify-center mt-[15px]
        "
        >
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1706873544/vitamin-one_yryrfw.png"
            alt="Psychiatric Image One"
            height={440}
            width={393}
            className="w-full h-full object-cover rounded-[58px]"
          />
        </div>
      </Container>
      <Container extraClass="flex flex-col lg:flex-row-reverse gap-[36px] items-center justify-center mt-[15px] lg:mt-[80px]">
        <div className="flex flex-col gap-5 w-full  xl:pl-[40px]">
          {evaluationContent.map((content) => (
            <div key={content.title}>
              <BoxIcon
                icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                title={content.title}
                desc={content.desc}
                serviceTitle
              />
            </div>
          ))}
        </div>
        <div
          className="w-full flex justify-start mt-[15px]
        "
        >
          <div className="relative w-full flex items-center">
            <Image
              src="https://res.cloudinary.com/demw7uh0v/image/upload/v1706873544/vitamin-two_pdktb9.png"
              alt="Psychiatric Image One"
              height={440}
              width={393}
              className="w-full h-full object-cover rounded-[58px]"
            />
          </div>
        </div>
      </Container>
      <Container extraClass="flex flex-col lg:flex-row gap-[36px] items-center justify-center mt-[15px] lg:mt-[80px]">
        <div className="flex flex-col gap-5 w-full">
          <BoxIcon
            icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
            title="Are Vitamins and
                Supplements Safe?"
            desc="Most basic vitamins and minerals are presumed to be safe to take at the recommended doses. However, bad reactions to supplements are possible. An estimated 23 000 emergency department visits every year are directly related to taking nutritional supplements. These visits often result from toxic ingredients in some supplements such as heavy metals, steroids, and stimulants. Bad reactions can also happen owing to an overdose of a certain ingredient or because children accidentally take the supplement. Be honest with your physician about any supplements you are considering taking. Dispose of any old vitamins and supplements that are not being used.
                "
            serviceTitle
          />
        </div>
        <div
          className="w-full flex justify-center mt-[30px]
        "
        >
          <div className="relative w-full flex md:justify-center items-center">
            <Image
              src="https://res.cloudinary.com/demw7uh0v/image/upload/v1706873542/vitamin-three_zjuw0z.png"
              alt="Psychiatric Image One"
              height={440}
              width={393}
              className="w-full h-full object-cover rounded-[58px]"
            />
          </div>
        </div>
      </Container>
      <Container extraClass="flex flex-col lg:flex-row-reverse gap-[36px] items-center justify-center mt-[20px] lg:mt-[80px]">
        <div className="flex flex-col gap-5 w-full xl:pl-[40px]">
          <BoxIcon
            icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
            title="Who Makes Sure That Vitamins and
                Supplements Are Effective and Safe?"
            desc="The US Food and Drug Administration (FDA) oversees the vitamin and dietary supplement industry. In contrast to prescribed drugs, vitamins and supplements are assumed to be safe without any testing. The lack of requirement to show safety and effectiveness and the huge number of supplements on the market means that effective regulation is impossible.
                "
            serviceTitle
          />
        </div>
        <div
          className="w-full flex justify-center mt-[15px]
        "
        >
          <div className="relative w-full flex md:justify-center items-center">
            <Image
              src="https://res.cloudinary.com/demw7uh0v/image/upload/v1706873543/vitamin-four_kets3i.png"
              alt="Psychiatric Image One"
              height={440}
              width={393}
              className="w-full h-full object-cover rounded-[58px]"
            />
          </div>
        </div>
      </Container>
      <Container extraClass="flex flex-col lg:flex-row gap-[36px] items-center justify-center mt-[15px] lg:mt-[80px]">
        <div className="flex flex-col gap-5 w-full">
          <BoxIcon
            icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
            title="Is a Balanced Diet Better Than
                a Supplement?"
            desc="A balanced diet of fruits, vegetables, whole grains, some cheeses, fish, poultry, or lean meats provides all needed vitamins and nutrients. Evidence suggests that our body is better at absorbing nutrients from food than from supplements. Whole foods also provide the amounts and ratios of nutrients that our body can most efficiently use. Evidence shows that people who eat a balanced diet have positive health benefits, and these benefits are not found in supplements. Vitamins and supplements cannot make up for a less-than-healthy diet."
            serviceTitle
          />
        </div>
        <div
          className="w-full flex justify-center mt-[30px]
        "
        >
          <div className="relative w-full flex md:justify-center items-center">
            <Image
              src="https://res.cloudinary.com/demw7uh0v/image/upload/v1706873543/vitamin-five_mvs5fa.png"
              alt="Psychiatric Image One"
              height={440}
              width={393}
              className="w-full h-full object-cover rounded-[58px]"
            />
          </div>
        </div>
      </Container>
      <Container extraClass="flex flex-col-reverse lg:flex-row gap-x-[52px] gap-y-[30px] items-center justify-center mt-[30px] lg:mt-[80px]">
        <div className="w-full">
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1705763675/Graceland%20Psychiatry%20web%20design/5ab6f78a0c23f23ab0baa346428f2817_xaokvy.png"
            alt="Evaluation Image"
            width={645}
            height={623}
            className="h-[350px] lg:h-[623px] w-full lg:w[645px] object-cover rounded-[53px]"
          />
        </div>
        <div className="w-full flex flex-col gap-5">
          <TitleBox
            title="What our Specialists do"
            titleClass="h3-bold text-black"
            desc="Our Specialist takes time to study the body of all our patients. From there they advice the patients on the type of vitamins or supplements that is good for them and also to live long and healthy."
            descClass=""
            alignment="flex flex-col justify-center gap-[20px]"
          />
          {/* {evaluationContent.map((content, i) => (
            <div key={`${i}-${content}`}>
              <BoxIcon
                icon="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761658/Graceland%20Psychiatry%20web%20design/verified_1_of7boi.png"
                title={content}
                serviceTitle
              />
            </div>
          ))} */}
        </div>
      </Container>
    </>
  );
};

export default PsychiatricTesting;
