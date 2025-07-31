import Image from "next/image";

import { cn } from "@/lib/utils";
interface PartnerImageProps {
  image: string;
  imageClass?: string;
}
const PartnerImage = ({ image, imageClass }: PartnerImageProps) => {
  return (
    // <div className="relative w-[220px] h-[45px] flex-shrink-0 flex items-center justify-center">
    //   <Image
    //     fill
    //     src={image}
    //     alt="Partner Image"
    //     className="object-cover w-auto h-auto"
    //   />
    // </div>
    <div className="relative flex h-[50px] w-[190px]">
      <Image
        fill
        src={image}
        alt="Partner Image"
        className={cn("absolute object-contain", imageClass)}
      />
    </div>
  );
};

export default PartnerImage;
