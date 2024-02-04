import Image from "next/image";
import Link from "next/link";
interface LogoProps {
  transparent?: boolean;
  sticky?: boolean;
}
const Logo = ({ transparent, sticky }: LogoProps) => {
  const logoPath = transparent
    ? "https://res.cloudinary.com/demw7uh0v/image/upload/v1705423835/Graceland%20Psychiatry%20web%20design/icon%20folder/Graceland_psychiatry_logo_apzdpx.png"
    : "https://res.cloudinary.com/demw7uh0v/image/upload/v1705761541/Graceland%20Psychiatry%20web%20design/logo_2_fnigng.png";
  return (
    <Link
      href="/"
      className={`w-[150px] h-[30px] sm:h-[45px] mmd:w-[194.54px] mmd:h-[70px] relative transition-max-width ${
        sticky ? "h-[35px] mmd:h-[50px]" : ""
      } `}
    >
      <Image
        src={logoPath}
        fill={true}
        alt="logo"
        sizes="(max-width: 800px) 194.54px"
        className="object-contain w-auto h-auto"
      />
    </Link>
  );
};

export default Logo;
