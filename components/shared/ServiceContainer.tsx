import { PhoneCallIcon } from "lucide-react";
import Image from "next/image";

import Container from "./Container";
import CustomButton from "./CustomButton";

// interface ServiceContainerProps {
//   reverse?: boolean;
//   showBtn: boolean;
//   title: string;
//   desc: string;
//   imageOne: string;
//   imageTwo: string;
// }

const ServiceContainer = () => {
  return (
    <Container extraClass="flex flex-col lg:flex-row gap-[36px] items-center justify-center">
      <div className="flex w-full flex-col gap-5">
        <h3 className="h3-bold">Psychiatric Evaluation and Testing</h3>
        <p className="body-normal">
          At Graceland Psychiatry, our evaluations are customized and tailored
          to the individual’s needs. We specialize in providing truly
          comprehensive health and wellness evaluations and a workable plan for
          future health to those who want to improve their quality of life. If
          you would like to learn more about Graceland Psychiatry, please do not
          hesitate to reach out.
        </p>
        <CustomButton
          title="Book an Appointment"
          btnLink="/book-an-appointment"
          btnClass="bg-primary-500 text-white mt-[10px]"
          icon={PhoneCallIcon}
        />
      </div>
      <div className="relative flex w-full">
        <Image
          src="https://res.cloudinary.com/demw7uh0v/image/upload/v1706022182/9dc24467105bfb1d65a85c1c275db18f_1_usbgqu.png"
          alt="Psychiatric Image One"
          height={440}
          width={393}
          className="h-[350px] w-[360px] rounded-[58px] object-cover md:h-[440px] md:w-[393px]"
        />
        <Image
          src="https://res.cloudinary.com/demw7uh0v/image/upload/v1706022186/33815933870c4a5f1aaf6a2a3b084785_1_gxgthm.png"
          alt="Psychiatric Image One"
          height={440}
          width={393}
          className="absolute bottom-0 left-0 hidden h-[440px] w-[360px] translate-x-[0%] rotate-[8deg] rounded-[58px] object-cover md:flex md:w-[393px] md:translate-x-[40%]"
        />
      </div>
    </Container>
  );
};

export default ServiceContainer;
