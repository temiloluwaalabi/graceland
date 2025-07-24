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
    <Image
      width={127}
      height={50}
      src={image}
      alt="Partner Image"
      className="h-[50px] w-[127px] flex-shrink-0 object-contain"
    />
  );
};

export default PartnerImage;
