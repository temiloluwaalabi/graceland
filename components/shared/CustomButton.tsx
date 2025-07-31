import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import Link from "next/link";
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
          "btn-medium flex !h-[64px] cursor-pointer items-center justify-center gap-[18px] rounded-[200px] px-[36px] !py-[20px]",
          btnClass
        )}
      >
        {showIcon && <Icon width={24} height={24} color="white" />}
        {title}
      </Button>
    </Link>
  );
};

export default CustomButton;
