import Image from "next/image";

interface BoxIconProps {
  icon: string;
  title: string;
  desc?: string;
  payment?: string;
  serviceTitle?: boolean;
}
const BoxIcon = ({
  icon,
  title,
  desc,
  payment,
  serviceTitle,
}: BoxIconProps) => {
  return (
    <div className="flex flex-col gap-[22.5px]">
      <div className="flex items-center gap-[20px]">
        <Image
          src={icon}
          alt="BoxIcon Image"
          width={44}
          height={44}
          className="object-contain"
        />
        <h5 className={`${serviceTitle ? "body-normal" : "h5-semibold"}`}>
          {title}
        </h5>
      </div>
      <div className="flex items-start">
        <p className="body-normal">
          {desc} <i>{payment}</i>
        </p>
      </div>
    </div>
  );
};

export default BoxIcon;
