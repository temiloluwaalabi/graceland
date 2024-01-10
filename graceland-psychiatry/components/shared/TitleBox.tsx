interface TitleBoxProps {
  title: string;
  desc: string;
  alignment: string;
  titleClass?: string;
  descClass?: string;
}
const TitleBox = ({
  title,
  desc,
  alignment,
  titleClass,
  descClass,
}: TitleBoxProps) => {
  return (
    <div className={`${alignment}`}>
      <h3 className={`${titleClass} max-w-[500px] max-lg:w-full z-10`}>
        {title}
      </h3>
      <p className={`${descClass} body-medium`}>{desc}</p>
    </div>
  );
};

export default TitleBox;
