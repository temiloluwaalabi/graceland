interface HeadingProps {
  title: string;
  description: string;
}
const HeaderWrapper = ({ title, description }: HeadingProps) => {
  return (
    <section className="flex w-full items-start pt-[90px] lg:pt-[270px] justify-center h-[800px] bg-gradient-to-b from-black to-white bg-opacity-[0.69] backdrop-blur-four flex-shrink-0 z-0">
      <div className="flex flex-col justify-center items-center gap-[15px] md:gap-[20px] text-white mt-3 md:mt-10">
        <h1 className="h1-bold text-center">{title}</h1>
        <p className="body-normal text-center xxs:max-w-[80%] sx:max-w-[250px] sm:max-w-[300px] md:max-w-[400px] lg:max-w-[683px]">
          {description}
        </p>
      </div>
    </section>
  );
};

export default HeaderWrapper;
