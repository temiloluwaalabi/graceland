import Container from "@/components/shared/Container";
import Newsletter from "@/components/shared/Newsletter";
import TextBox from "@/components/shared/TextBox";
import Footer from "@/components/shared/footer/Footer";
import Navbar from "@/components/shared/navbar/Navbar";
import Image from "next/image";

const AboutPage = () => {
  return (
    <>
      <Navbar />
      <Container extraClass="flex items-center justify-between">
        <div>
          <TextBox
            textTitle="GraceLand
          Psychiatry."
            titleClass="mr-8 mmd:mr-8 xl:mr-28 h1-bold"
            descClass="mr-8 mmd:mr-8 xl:mr-28"
            textDesc={`Graceland Psychiatry is a team of Physician Psychiatrists,
          Physician Assistants, Psychiatric Nurse Practitioners and
          Nurses led by Femi Popoola, MD, MS. He is a United States
          Navy veteran and a physician psychiatrist who is double
          board-certified in General Psychiatry and Child and
          Adolescent Psychiatry. He is known for his sound clinical
          judgement, empathy and ability to connect with his patients.y.
              `}
            btnTitle="Book an Appointment"
            btnLink="/appointment"
          />
        </div>
        <Image
          src="/assets/images/aboutImage.png"
          width={610}
          height={655}
          alt="About Image"
          className="object-cover w-[610px] h-[655px] rounded-[54px]"
        />
      </Container>
      <Newsletter />
      <Footer />
    </>
  );
};

export default AboutPage;
