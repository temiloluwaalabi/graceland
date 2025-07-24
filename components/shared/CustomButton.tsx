import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import Link from "next/link";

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
      <button
        className={cn(
          "btn-medium mmd:px-[36px] mmd:py-[20px] flex items-center justify-center gap-[18px] rounded-[200px] px-[16.357px] py-[9.087px]",
          btnClass
        )}
      >
        {showIcon && <Icon width={24} height={24} color="white" />}
        {title}
      </button>
    </Link>
  );
};

export default CustomButton;
