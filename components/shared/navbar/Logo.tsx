import Image from "next/image";
import Link from "next/link";
interface LogoProps {
  transparent?: boolean;
}
const Logo = ({ transparent }: LogoProps) => {
  const logoPath = transparent
    ? "https://res.cloudinary.com/demw7uh0v/image/upload/v1705423835/Graceland%20Psychiatry%20web%20design/icon%20folder/Graceland_psychiatry_logo_apzdpx.png"
    : "https://res.cloudinary.com/demw7uh0v/image/upload/v1705423835/Graceland%20Psychiatry%20web%20design/icon%20folder/Graceland_psychiatry_logo_apzdpx.png";
  return (
    <Link
      href="/"
      className="w-[150px] h-[45px] mmd:w-[194.54px] mmd:h-[70px] relative"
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
