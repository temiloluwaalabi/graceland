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
}
interface ContentProps extends MobileNavProps {
  otherClasses?: string;
}
const NavContent = ({ transparent }: ContentProps) => {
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
              className={`${
                transparent
                  ? isActive
                    ? "text-primary-500"
                    : "text-white"
                  : isActive
                  ? "text-primary-500"
                  : "text-black"
              }`}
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

const MobileNav = ({ transparent }: MobileNavProps) => {
  return (
    <Sheet className="">
      <SheetTrigger asChild className="">
        <Image
          src="/assets/icons/hamburger.png"
          width={21.684}
          height={16.263}
          alt="hamburger"
          className="cursor-pointer mmd:hidden flex"
        />
      </SheetTrigger>
      <SheetContent
        side="left"
        className="mmd:hidden overflow-y-auto border-none"
      >
        <Logo />
        <div>
          <SheetClose asChild>
            <NavContent transparent={transparent} />
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
