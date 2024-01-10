import Image from "next/image";
import Link from "next/link";
interface LogoProps {
  transparent?: boolean;
}
const Logo = ({ transparent }: LogoProps) => {
  const logoPath = transparent ? "logo-trans.png" : "logo.png";
  return (
    <Link
      href="/"
      className="w-[150px] h-[45px] mmd:w-[194.54px] mmd:h-[70px] relative"
    >
      <Image
        src={`/assets/images/${logoPath}`}
        fill={true}
        alt="logo"
        sizes="(max-width: 800px) 194.54px"
        className="object-contain w-auto h-auto"
      />
    </Link>
  );
};

export default Logo;
