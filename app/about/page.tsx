import Container from "@/components/shared/Container";
import TextBox from "@/components/shared/TextBox";
import Navbar from "@/components/shared/navbar/Navbar";
import Image from "next/image";

const AboutPage = () => {
  return (
    <>
      <Navbar transparent={false} />
      <Container extraClass="flex flex-col-reverse xl:flex-row items-center justify-between gap-8">
        <div className="flex-1">
          <TextBox
            textTitle="Femi Popoola, MD, MS, Medical Director."
            titleClass="mr-4 mmd:mr-8 xl:mr-28 max-w-[85%] mmd:max-w-[70%] xl:max-w-[75%] 2xl:max-w-[65%] h3-bold"
            descClass="mr-8 mmd:mr-8 xl:mr-28"
            textDesc={`Graceland Psychiatry is a team of Physician Psychiatrists,
          Physician Assistants, Psychiatric Nurse Practitioners and
          Nurses led by Femi Popoola, MD, MS. He is a United States
          Navy veteran and a physician psychiatrist who is double
          board-certified in General Psychiatry and Child and
          Adolescent Psychiatry. He is known for his sound clinical
          judgement, empathy and ability to connect with his patients. Our Physicians at Graceland are board-certified in general psychiatry, child and adolescent psychiatry and addiction psychiatry
              `}
            btnTitle="Book an Appointment"
            btnLink="/contact"
          />
        </div>
        <div className="relative w-full xl:w-[610px] h-[250px] xxs:h-[300px] sm:h-[400px] md:h-[655px] flex items-end justify-end ">
          <Image
            fill
            src="https://res.cloudinary.com/demw7uh0v/image/upload/v1705424856/Graceland%20Psychiatry%20web%20design/Dr_Femi_picture_jnjczc.jpg"
            alt="About Image"
            className="object-cover object-top w-auto h-auto rounded-[36px] md:rounded-[54px]"
          />
        </div>
      </Container>
    </>
  );
};

export default AboutPage;
