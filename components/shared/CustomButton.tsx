import { LucideIcon } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { Button } from "../ui/button";

interface CustomButtonProps {
  title: string;
  btnLink: string;
  icon: LucideIcon;
  btnClass: string;
  showIcon?: boolean;
}
const CustomButton = ({
  title,
  btnLink,
  icon: Icon,
  btnClass,
  showIcon,
}: CustomButtonProps) => {
  return (
    <Link href={btnLink} className="z-10">
      <Button
        className={cn(
          "btn-medium flex h-[40px] cursor-pointer items-center justify-center gap-[8px] rounded-[90.87px] px-[16.36px] py-[10px] lg:!h-[64px] lg:gap-[18px] lg:rounded-[200px] lg:px-[36px] lg:!py-[20px]",
          btnClass
        )}
      >
        {showIcon && (
          <Icon
            width={24}
            height={24}
            color="white"
            className="size-4 lg:size-6"
          />
        )}
        {title}
      </Button>
    </Link>
  );
};

export default CustomButton;
