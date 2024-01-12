interface ContainerProps {
  extraClass?: string;
  children: React.ReactNode;
}
const Container = ({ children, extraClass }: ContainerProps) => {
  return (
    <section
      className={`${extraClass} px-[24px] py-[29px] sm:px-[77px] sm:py-[30px]`}
    >
      {children}
    </section>
  );
};

export default Container;
