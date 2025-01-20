import ContactForm from "@/components/forms/Contact";
import ContactBox from "@/components/shared/ContactBox";
import Container from "@/components/shared/Container";
import HeaderWrapper from "@/components/shared/HeaderWrapper";
import Navbar from "@/components/shared/navbar/Navbar";

const ContactPage = () => {
  const texas = [
    "11212 State Hwy 151, Plaza 2, Suite 120, San Antonio, TX 78251",
    "2411 NE Loop 410, Suite 114, San Antonio, TX 78217",
    "790 Generations Drive, Suite 210, New Braunfels, TX 78130",
    "Opening Hours | 7am - 6pm | Mon - Fri",
  ];
  const missouri = [
    "619 N Providence Road, Columbia, MO 65203",
    "Opening Hours | 7am - 6pm | Mon - Fri",
  ];
  const number = ["210-868-5801"];
  const missouriNumber = ["573-606-8644"];
  const email = [
    "contact@gracelandpsychiatry.com",
    "info@gracelandpsychiatry.com",
  ];
  const fax = ["726-201-1558"];
  return (
    <>
      <Navbar transparent={true} />
      <HeaderWrapper
        title="Contact Us"
        description="Your bridge to compassionate mental health care"
      />
      <Container extraClass="">
        <div className="bg-white relative mt-[-20%] md:mt-[-10%] rounded-[80px] shadow-custom flex flex-col lg:flex-row h-full items-start justify-between px-[55px] lg:px-[115px] py-[30px] lg:py-[92px] ">
          <div className="flex flex-col gap-4">
            <ContactBox title="Texas Address" content={texas} />
            <ContactBox title="Call/Text" link tel content={number} />
            <ContactBox title="E-Mail" link email content={email} />
          </div>
          <div className="flex flex-col justify-between gap-10 lg:gap-20 h-full">
            <ContactBox title="Missouri Address" content={missouri} />
            <ContactBox title="Call/Text" link tel content={missouriNumber} />
            <ContactBox title="Fax" tel link content={fax} />
          </div>
        </div>
      </Container>
      <Container extraClass="gap-8">
        <h3 className="h3-bold text-primary-500">Contact Form</h3>
        <ContactForm />
      </Container>
    </>
  );
};

export default ContactPage;
