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
        "https://res.cloudinary.com/demw7uh0v/image/upload/v1705423835/Graceland%20Psychiatry%20web%20design/icon%20folder/Graceland_psychiatry_logo_apzdpx.png";
    }
  }
  return (
    <Link
      href="/"
      className={`mmd:w-[240px] mmd:h-[100px] transition-max-width relative h-[70px] w-[185px] sm:h-[80px] sm:w-[220px] lg:w-[280px] ${
        sticky === true ? "mmd:h-[72px] h-[35px]" : ""
      } `}
    >
      <Image
        src={newLogoPath}
        fill={true}
        alt="logo"
        sizes="(max-width: 800px) 194.54px"
        className="h-auto w-auto object-contain"
      />
    </Link>
  );
};

export default Logo;
