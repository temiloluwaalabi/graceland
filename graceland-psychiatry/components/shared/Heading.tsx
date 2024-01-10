interface HeadingProps {
  title: string;
  description: string;
}
const Heading = ({ title, description }: HeadingProps) => {
  return (
    <div className="flex flex-col justify-center items-center gap-[15px] md:gap-[26px] text-white mt-10">
      <h1 className="h1-bold text-center max-w-[100%] xl:max-w-[80%]">
        {title}
      </h1>
      <p className="body-normal text-center">{description}</p>
    </div>
  );
};

export default Heading;
