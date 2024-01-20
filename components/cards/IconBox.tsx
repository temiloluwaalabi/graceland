import { ServicesProps } from "@/types";
import Image from "next/image";
import Link from "next/link";

const IconBox = ({ boxDesc, BoxTitle, icon, serviceLink }: ServicesProps) => {
  return (
    <div className="w-full mmd:w-[500px] h-[400px] px-[30px] md:px-[60px] py-5 shadow-custom bg-white rounded-[36px] flex items-center justify-center">
      <div className="flex flex-col justify-center gap-[20px]">
        <div className="w-[66px] h-[66px] bg-[#DEF6FF] rounded-[14px] flex items-center justify-center">
          <Image
            src={icon}
            alt="Service Icon"
            width={36}
            height={36}
            className="object-contain w-[38px] h-[38px]"
          />
        </div>
        <h5 className="h5-semibold text-black">{BoxTitle}</h5>
        <p className="body-medium">{boxDesc}</p>
        <Link
          className="link-semibold text-primary-500 underline"
          href={serviceLink}
        >
          Read More
        </Link>
      </div>
    </div>
  );
};

export default IconBox;
