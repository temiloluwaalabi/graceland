import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import Image from "next/image";
import Logo from "./Logo";
import { headerLinks } from "@/constants";
import { usePathname } from "next/navigation";
import Link from "next/link";

interface MobileNavProps {
  transparent?: boolean;
  sticky?: boolean;
}
interface ContentProps extends MobileNavProps {
  otherClasses?: string;
}
const NavContent = () => {
  const pathname = usePathname();
  return (
    <section className="flex flex-col gap-[30px] mt-[30px]">
      {headerLinks.map((item) => {
        const isActive =
          (pathname.includes(item.route) && item.route.length > 1) ||
          pathname === item.route;
        return (
          <SheetClose asChild key={item.route}>
            <Link
              href={item.route}
              className={`${isActive ? "text-primary-500" : "text-black"}`}
            >
              <p className={`${isActive ? "base-bold" : "base-medium"}`}>
                {item.label}
              </p>
            </Link>
          </SheetClose>
        );
      })}
    </section>
  );
};

const MobileNav = ({ transparent, sticky }: MobileNavProps) => {
  const iconHam = sticky
    ? "hamburger.png"
    : !transparent
      ? "hamburger.png"
      : "hamburger.svg";
  // const icon = !transparent ? "hamburger.png" : "hamburger.svg";
  return (
    <Sheet>
      <SheetTrigger asChild className="">
        <Image
          src={`/assets/icons/${iconHam}`}
          width={21.684}
          height={16.263}
          alt="hamburger"
          className="cursor-pointer xl:hidden flex"
        />
      </SheetTrigger>
      <SheetContent
        side="left"
        className="xl:hidden overflow-y-auto border-none"
      >
        <Image
          width={150}
          height={45}
          alt="logo"
          className="object-contain"
          src="https://res.cloudinary.com/demw7uh0v/image/upload/v1705761541/Graceland%20Psychiatry%20web%20design/logo_2_fnigng.png"
        />
        <div>
          <SheetClose asChild>
            <NavContent />
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
