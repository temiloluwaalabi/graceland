"use client";

import { headerLinks } from "@/constants";
import Logo from "./Logo";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import MobileNav from "./MobileNav";
import { Button } from "@/components/ui/button";
interface NavbarProps {
  transparent?: boolean;
}

interface ContentProps extends NavbarProps {
  otherClasses?: string;
}

const NavContent = ({ transparent, otherClasses }: ContentProps) => {
  const pathname = usePathname();
  return (
    <section className={cn("", otherClasses)}>
      {headerLinks.map((item) => {
        const isActive =
          (pathname.includes(item.route) && item.route.length > 1) ||
          pathname === item.route;
        return (
          <Link
            key={item.route}
            href={item.route}
            className={`hover:text-primary-500  ${
              transparent
                ? isActive
                  ? "text-primary-500"
                  : "text-white"
                : isActive
                ? "text-primary-500"
                : "text-black"
            }`}
          >
            <p
              className={`${
                isActive ? "base-bold" : "base-medium"
              } hover:base-bold`}
            >
              {item.label}
            </p>
          </Link>
        );
      })}
    </section>
  );
};

const Navbar = ({ transparent }: NavbarProps) => {
  const pathname = usePathname();
  return (
    <nav
      className={`backdrop-blur flex justify-between items-center px-[20px] py-[29px] mmd:px-[77px] mmd:py-[30px] z-50 ${
        !transparent
          ? "bg-[rgba(0,0,0,0.05)]"
          : "bg-transparent w-full absolute top-0 left-0 z-10"
      }`}
    >
      <Logo transparent={transparent} />
      <div className="hidden mmd:flex ">
        <NavContent transparent={transparent} otherClasses="flex gap-[60px]" />
      </div>
      <div className="flex items-center justify-center">
        <Button
          variant="outline"
          size="lg"
          className={`ml-auto xl:flex hidden rounded-[200px] bg-transparent font-archivo body-medium ${
            transparent ? "border-white text-white" : "border-black text-black"
          }`}
        >
          Patient Portal
        </Button>
        <div className="">
          <MobileNav transparent={!transparent} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
