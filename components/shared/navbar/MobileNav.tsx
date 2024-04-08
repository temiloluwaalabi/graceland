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
import { Button } from "@/components/ui/button";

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
        <div className="flex flex-col justify-start gap-[30px]">
          <SheetClose asChild>
            <NavContent />
          </SheetClose>
          <Link
            className=""
            target="_blank"
            href="https://phr.charmtracker.com/login.sas?FACILITY_ID=6272ed02550f148ad5039bdc4d23fede7640ec47ce4b24b62e62fe42203ae47d7a68c4657f2ee8b2"
          >
            <Button
              variant="default"
              size="sm"
              className={`flex rounded-lg no-focus focus:border-none bg-primary-500 text-white font-archivo body-medium `}
            >
              Patient Portal
            </Button>
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
