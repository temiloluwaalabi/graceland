import Image from "next/image";
import TextBox from "../shared/TextBox";
import CustomButton from "../shared/CustomButton";
import { PhoneCallIcon } from "lucide-react";

interface ServicesCardProps {
  backgd: string;
  title: string;
  desc: string;
  otherClasses: string;
  serviceLink: string;
  image: string;
}
const ServicesCard = ({
  backgd,
  title,
  desc,
  otherClasses,
  serviceLink,
  image,
}: ServicesCardProps) => {
  return (
    <section className="padding mt-zero mb-zero">
      <div
        style={{
          background: `${backgd}`,
        }}
        className={` rounded-[60px] p-[30px] lg:p-[60px] flex flex-col items-center lg:flex-row w-full gap-y-[20px]`}
      >
        <div className="flex w-full lg:w-[50%] flex-col gap-[20px] pr-10 lg:pr-20">
          <h3 className="h3-bold text-white">{title}</h3>
          <p className="body-medium text-white mb-[10px]">{desc}</p>
          <CustomButton
            title="Learn More"
            btnLink={serviceLink}
            icon={PhoneCallIcon}
            btnClass={otherClasses}
          />
        </div>
        <div className="relative w-full lg:w-[50%] h-[280px] sm:h-[400px] lg:h-[555px]">
          <Image
            src={image}
            alt={`${title} image`}
            fill
            className="rounded-[20px] w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default ServicesCard;
