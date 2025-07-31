import { MailCheckIcon } from "lucide-react";
import Image from "next/image";

import Container from "@/components/shared/Container";
import CustomButton from "@/components/shared/CustomButton";
import Navbar from "@/components/shared/navbar/Navbar";
import Newsletter from "@/components/shared/Newsletter";
import ServiceHeader from "@/components/shared/ServiceHeader";
import TitleBox from "@/components/shared/TitleBox";

const PsychiatricTesting = () => {
  return (
    <>
      <Navbar transparent={false} />
      <ServiceHeader
        title="Neuropsychological
        Testing for ADHD"
        minExtraClass="!h-[350px]"
        backgroundImage="https://res.cloudinary.com/demw7uh0v/image/upload/v1706044113/048453a41771d38908435c0e9c83274d_1_mucuc6.png"
      />
      <Container extraClass="flex flex-col lg:flex-row gap-[36px] items-center justify-center mt-[15px] lg:mt-[80px]">
        <div className="flex w-full flex-col gap-5">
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
            btnLink="/book-an-appointment"
            btnClass="bg-primary-500 text-white mt-[10px]"
            icon={MailCheckIcon}
            showIcon
          />
        </div>
        <div className="flex w-full justify-center">
          <div className="relative">
            <Image
              src="https://res.cloudinary.com/demw7uh0v/image/upload/v1706873543/nuero-one_ue3cvc.png"
              alt="Psychiatric Image One"
              height={440}
              width={393}
              className="z-10 h-full w-full rounded-[58px] object-cover"
            />
          </div>
        </div>
      </Container>
      <Container extraClass="flex flex-col lg:flex-row-reverse gap-[36px] items-center justify-center mt-[30px] lg:mt-[80px]">
        <div className="flex w-full flex-col gap-5 xl:pl-[40px]">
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
        <div className="relative flex w-full">
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1706873544/neuro-two_gacmk8.png"
            alt="Psychiatric Image One"
            height={440}
            width={393}
            className="h-full w-full rounded-[58px] object-cover"
          />
        </div>
      </Container>
      <Container extraClass="flex flex-col-reverse lg:flex-row-reverse gap-x-[52px] gap-y-[15px] mt-[15px] lg:mt-[80px] items-center justify-center">
        <div className="w-full">
          <Image
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1706044116/a1f0d944f11a74b34f2441a29119e442_1_dlqain.png"
            alt="Evaluation Image"
            width={645}
            height={623}
            className="lg:w[645px] h-[350px] w-full rounded-[53px] object-cover lg:h-[623px]"
          />
        </div>
        <div className="flex w-full flex-col gap-5">
          <TitleBox
            title="ADHD Treatment"
            titleClass="h3-bold text-black"
            desc="The first step to treating ADHD is to obtain an accurate diagnosis. Our approach to diagnosing ADHD in adults includes obtaining a detailed history from the client and conducting a comprehensive neuropsychological evaluation to measure attention and other cognitive functions that can be negatively impacted by ADHD. Following completion of testing, our neuropsychologists meet with clients to review test results, answer questions and review treatment options, strategies, and resources for managing symptoms of ADHD."
            descClass=""
            alignment="flex flex-col justify-center gap-[20px]"
          />
        </div>
      </Container>
      <Newsletter />
    </>
  );
};

export default PsychiatricTesting;
