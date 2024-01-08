import Image from "next/image";
import Link from "next/link";
interface LogoProps {
  transparent?: boolean;
}
const Logo = ({ transparent = false }: LogoProps) => {
  const logoPath = transparent ? "logo-trans.png" : "logo.png";
  return (
    <Link
      href="/"
      className="w-[150px] h-[45px] mmd:w-[194.54px] mmd:h-[70px] relative"
    >
      <Image
        fill={true}
        alt="logo"
        className="object-contain w-auto h-auto"
        src={`/assets/images/${logoPath}`}
      />
    </Link>
  );
};

export default Logo;
