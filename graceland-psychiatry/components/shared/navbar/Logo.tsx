import Image from "next/image";
import Link from "next/link";
interface LogoProps {
  transparent?: boolean;
}
const Logo = ({ transparent = false }: LogoProps) => {
  const logoPath = transparent ? "logo-trans.png" : "logo.png";
  return (
    <Link href="/" className="">
      <Image
        height={130}
        width={130}
        alt="logo"
        src={`/assets/images/${logoPath}`}
      />
    </Link>
  );
};

export default Logo;
