import Container from "@/components/shared/Container";
import CustomButton from "@/components/shared/CustomButton";
import ServiceHeader from "@/components/shared/ServiceHeader";
import TitleBox from "@/components/shared/TitleBox";
import Navbar from "@/components/shared/navbar/Navbar";
import { PhoneCallIcon } from "lucide-react";
import Image from "next/image";

const PsychiatricTesting = () => {
  return (
    <>
      <Navbar transparent={false} />
      <ServiceHeader
        title="Neuropsychological
        Testing for ADHD"
        backgroundImage="https://res.cloudinary.com/demw7uh0v/image/upload/v1706044113/048453a41771d38908435c0e9c83274d_1_mucuc6.png"
      />
      <Container extraClass="flex flex-col lg:flex-row gap-[36px] items-center justify-center mt-[30px] lg:mt-[80px]">
        <div className="flex flex-col gap-5 w-full">
          <h3 className="h3-bold">Neuropsychological Testing For ADHD</h3>
          <p className="body-normal">
            Attention-deficit hyperactivity disorder (often called ADHD, and
            incorrectly called ADD or attention deficit disorder) is a
            persisting condition that is generally identified in childhood, but
            may be identified in adults. The hallmark symptoms of ADHD include
            difficulty paying close attention , physical hyperactivity and
            impulsive behavior. Children with ADHD often have low self-esteem,
            difficulties with relationships and poor school performance. ADHD
            has three different sub-types including inattentive type,
            hyperactive-impulsive type and mixed type.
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
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1706044113/465c68f1d77ad7ea3e7bdfc25e979184_nbxfpa.jpg"
            alt="Psychiatric Image One"
            height={440}
            width={393}
            className="w-full md:w-[393px] h-[350px] md:h-[440px] object-cover rounded-[58px] z-10"
          />
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1706044113/4db35c8a93fee74f9aae9ce9c354fce0_1_z5m02h.png"
            alt="Psychiatric Image One"
            height={440}
            width={393}
            className="hidden md:flex w-[360px] md:w-[393px] h-[440px] object-cover rounded-[58px] absolute bottom-0 left-0 rotate-[8deg] translate-x-[0%] md:translate-x-[40%]"
          />
        </div>
      </Container>
      <Container extraClass="flex flex-col-reverse lg:flex-row-reverse gap-[36px] items-center justify-center mt-[50px] lg:mt-[80px]">
        <div className="flex flex-col gap-5 w-full pl-[40px]">
          <h3 className="h3-bold">Unveiling the Complexity of ADHD</h3>
          <p className="body-normal">
            ADHD involves a number of symptoms seen in other disorders, so it is
            essential that a full neuropsychological evaluation be conducted to
            determine the proper diagnosis – especially if medications may be
            involved. Formal testing is also important to determine the specific
            sub-type and identify the most effective recommendations for your
            child’s specific symptoms. It is also important to note that girls
            with ADHD often go undiagnosed because they tend to be better
            controlled than boys are, even though they may be similarly
            distracted in class.
          </p>
        </div>
        <div
          className="w-full flex relative
        "
        >
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1706044111/8a3a935aa2dddb14afd0c7abf0042eee_bst0bk.jpg"
            alt="Psychiatric Image One"
            height={440}
            width={393}
            className="w-[360px] md:w-[393px] h-[350px] md:h-[440px] object-cover rounded-[58px]"
          />
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1706044112/8061d0bd70d41b17f29be3dc3a850ade_1_od1psr.png"
            alt="Psychiatric Image One"
            height={440}
            width={393}
            className="hidden md:flex w-[360px] md:w-[393px] h-[440px] object-cover rounded-[58px] absolute bottom-0 left-0 rotate-[8deg] translate-x-[0%] md:translate-x-[40%]"
          />
        </div>
      </Container>
      <Container extraClass="flex flex-col lg:flex-row-reverse gap-x-[52px] gap-y-[30px] items-center justify-center">
        <div className="w-full">
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1706044116/a1f0d944f11a74b34f2441a29119e442_1_dlqain.png"
            alt="Evaluation Image"
            width={645}
            height={623}
            className="h-[350px] lg:h-[623px] w-full lg:w[645px] object-cover rounded-[53px]"
          />
        </div>
        <div className="w-full flex flex-col gap-5">
          <TitleBox
            title="ADHD Treatment"
            titleClass="h3-bold text-black"
            desc="The first step to treating ADHD is to obtain an accurate diagnosis. Our approach to diagnosing ADHD in adults includes obtaining a detailed history from the client and conducting a comprehensive neuropsychological evaluation to measure attention and other cognitive functions that can be negatively impacted by ADHD. Following completion of testing, our neuropsychologists meet with clients to review test results, answer questions and review treatment options, strategies, and resources for managing symptoms of ADHD."
            descClass=""
            alignment="flex flex-col justify-center gap-[20px]"
          />
        </div>
      </Container>
    </>
  );
};

export default PsychiatricTesting;
