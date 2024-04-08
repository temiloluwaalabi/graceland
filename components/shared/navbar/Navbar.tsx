"use client";

import { headerLinks } from "@/constants";
import Logo from "./Logo";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import MobileNav from "./MobileNav";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
interface NavbarProps {
  transparent?: boolean;
}

interface ContentProps extends NavbarProps {
  otherClasses?: string;
  sticky?: boolean;
}

const NavContent = ({ transparent, otherClasses, sticky }: ContentProps) => {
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
            className={`hover:text-primary-500 ${
              sticky && "hover:text-white"
            }   ${
              transparent
                ? isActive
                  ? `${sticky && "text-secondary-dark_blue "} text-primary-500`
                  : `text-white ${sticky && "hover:!text-secondary-dark_blue"}`
                : isActive
                  ? `${sticky && "text-white "} text-primary-500`
                  : "text-black"
            }`}
          >
            <p
              className={`${
                isActive ? "base-bold" : "base-medium"
              } hover:base-bold `}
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
  const [sticky, setSticky] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const srollY = window.scrollY;
      const triggerHeight = 200;

      setSticky(srollY > triggerHeight);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <nav
      className={`backdrop-blur flex justify-between items-center px-[20px] py-[10px] mmd:px-[30px] lg:px-[70px] mmd:py-[20px] z-50 w-full ${
        sticky
          ? "!fixed top-0 left-0 z-[30] !bg-primary-500 transition-all h-[80px]"
          : ""
      }  ${
        !transparent
          ? "bg-[rgba(0,0,0,0.05)]"
          : "bg-transparent absolute top-0 left-0 z-10"
      }`}
    >
      <Logo transparent={transparent} sticky={sticky} />
      <div className="hidden xl:flex ">
        <NavContent
          transparent={transparent}
          otherClasses={`flex gap-[20px] mmd:gap-[40px] lg:gap-[60px]`}
          sticky={sticky}
        />
      </div>
      <div className="flex items-center justify-center ">
        <Link
          target="_blank"
          href="https://phr.charmtracker.com/login.sas?FACILITY_ID=6272ed02550f148ad5039bdc4d23fede7640ec47ce4b24b62e62fe42203ae47d7a68c4657f2ee8b2"
        >
          <Button
            variant="outline"
            size="lg"
            className={`ml-auto xl:flex hidden rounded-[200px] bg-transparent font-archivo body-medium ${
              transparent
                ? "border-white text-white"
                : "border-black text-black"
            }`}
          >
            Patient Portal
          </Button>
        </Link>
        <div className="">
          <MobileNav sticky={sticky} transparent={!transparent} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
