interface ContainerProps {
  children: React.ReactNode;
}
const Container = ({ children }: ContainerProps) => {
  return (
    <section className="px-[24px] py-[29px] sm:px-[77px] sm:py-[30px] ">
      {children}
    </section>
  );
};

export default Container;
