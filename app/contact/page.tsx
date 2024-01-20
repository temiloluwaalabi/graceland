import Container from "@/components/shared/Container";
import Navbar from "@/components/shared/navbar/Navbar";

const ContactPage = () => {
  return (
    <>
      <Navbar />
      <Container extraClass="flex flex-col mmd:flex-row items-center justify-between gap-8">
        <h2>This is the contact page</h2>
      </Container>
    </>
  );
};

export default ContactPage;
