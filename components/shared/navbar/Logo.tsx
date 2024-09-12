import Image from "next/image";
import Link from "next/link";
interface LogoProps {
  transparent?: boolean;
  sticky?: boolean;
}
//
const Logo = ({ transparent, sticky }: LogoProps) => {
  let newLogoPath;
  if (sticky) {
    newLogoPath = "/assets/icons/logo.svg";
  } else {
    if (transparent) {
      newLogoPath =
        "https://res.cloudinary.com/demw7uh0v/image/upload/v1705423835/Graceland%20Psychiatry%20web%20design/icon%20folder/Graceland_psychiatry_logo_apzdpx.png";
    } else {
      newLogoPath =
        "https://res.cloudinary.com/demw7uh0v/image/upload/v1705761541/Graceland%20Psychiatry%20web%20design/logo_2_fnigng.png";
    }
  }
  return (
    <Link
      href="/"
      className={`w-[185px] h-[70px] sm:h-[80px] sm:w-[220px] mmd:w-[240px] lg:w-[280px] mmd:h-[100px] relative transition-max-width ${
        sticky === true ? "h-[35px] mmd:h-[72px]" : ""
      } `}
    >
      <Image
        src={newLogoPath}
        fill={true}
        alt="logo"
        sizes="(max-width: 800px) 194.54px"
        className="object-contain w-auto h-auto"
      />
    </Link>
  );
};

export default Logo;
