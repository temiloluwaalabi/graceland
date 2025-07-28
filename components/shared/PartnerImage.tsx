import Image from "next/image";
interface PartnerImageProps {
  image: string;
}
const PartnerImage = ({ image }: PartnerImageProps) => {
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
        className="absolute object-cover"
      />
    </div>
  );
};

export default PartnerImage;
