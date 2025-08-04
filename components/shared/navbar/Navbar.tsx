"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { headerLinks } from "@/constants";
import { cn } from "@/lib/utils";

import Logo from "./Logo";
import MobileNav from "./MobileNav";

interface NavbarProps {
  transparent?: boolean;
  className?: string;
  innerClass?: string;
}

interface NavContentProps extends NavbarProps {
  className?: string;
  sticky?: boolean;
}

const PATIENT_PORTAL_URL =
  "https://phr.charmtracker.com/login.sas?FACILITY_ID=6272ed02550f148ad5039bdc4d23fede7640ec47ce4b24b62e62fe42203ae47d7a68c4657f2ee8b2";
const SCROLL_TRIGGER_HEIGHT = 200;

const NavContent = ({
  transparent = false,
  className,
  sticky = false,
}: NavContentProps) => {
  const pathname = usePathname();

  const getLinkClasses = (route: string) => {
    const isActive =
      (pathname.includes(route) && route.length > 1) || pathname === route;

    let classes = "hover:text-primary-500 transition-colors";

    if (sticky) {
      classes += "hover:text-white";
    }

    // if (sticky) {
    //   if (isActive) {
    //     classes += "text-primary-dark-blue";
    //   }
    // }
    if (transparent) {
      if (isActive) {
        classes += ` text-primary-500 ${sticky ? "text-primary-dark-blue hover:text-primary-dark-blue" : ""}`;
      } else {
        classes += ` text-white ${sticky ? "hover:!text-primary-dark-blue" : ""}`;
      }
    } else {
      if (isActive) {
        classes += ` text-primary-500 ${sticky ? "text-white" : ""}`;
      } else {
        classes += " text-white";
      }
    }

    return classes;
  };

  const getTextClasses = (route: string) => {
    const isActive =
      (pathname.includes(route) && route.length > 1) || pathname === route;
    return `${isActive ? "base-bold" : "base-medium"} hover:base-bold transition-all`;
  };

  return (
    <section className={cn("flex gap-4 2xl:gap-10", className)}>
      {headerLinks.map((item) => (
        <Link
          key={item.route}
          href={item.route}
          className={getLinkClasses(item.route)}
        >
          <p className={getTextClasses(item.route)}>{item.label}</p>
        </Link>
      ))}
    </section>
  );
};

const Navbar = ({
  transparent = false,
  className,
  innerClass,
}: NavbarProps) => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsSticky(scrollY > SCROLL_TRIGGER_HEIGHT);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getNavClasses = () => {
    const baseClasses =
      "z-50 flex w-full mt-6 items-center text-white justify-between rounded-[40px] mmd:rounded-full px-5 py-2.5 bg-black/30 backdrop-blur-[10px] mmd:px-7.5 mmd:py-3 2xl:px-17.5";

    if (isSticky) {
      return `w-full backdrop-blur px-5 py-2.5 mmd:px-7.5 mmd:py-10 lg:px-17.5 flex items-center justify-between !bg-primary-500 fixed !top-0 left-0 z-50 h-24 max-w-full rounded-none transition-all duration-300`;
    }

    if (transparent) {
      return `${baseClasses} absolute top-0 left-0 z-10 rounded-[40px] mmd:rounded-full bg-black/40`;
    }

    return `${baseClasses} ${className} bg-black/40 rounded-[40px] mmd:rounded-full`;
  };

  const getButtonClasses = () => {
    const baseClasses =
      "font-archivo body-medium ml-auto cursor-pointer hidden rounded-full bg-transparent lg:flex transition-colors";

    if (transparent) {
      return `${baseClasses} border-white text-white hover:bg-white/10`;
    }

    return `${baseClasses} border-white text-white hover:bg-black/10 hover:text-white`;
  };

  return (
    <section className={cn("relative mx-6 lg:mx-10", innerClass)}>
      <nav className={getNavClasses()}>
        <Logo transparent={transparent} sticky={isSticky} />

        <div className="hidden lg:flex">
          <NavContent transparent={transparent} sticky={isSticky} />
        </div>

        <div className="flex items-center justify-center gap-4">
          <Link
            href={PATIENT_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" size="lg" className={getButtonClasses()}>
              Patient Portal
            </Button>
          </Link>

          <MobileNav sticky={isSticky} transparent={!transparent} />
        </div>
      </nav>
    </section>
  );
};

export default Navbar;
