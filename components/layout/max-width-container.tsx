import React from "react";

import { cn } from "@/lib/utils";

interface MaxWidthContainerProps {
  children: React.ReactNode;
  className?: string;
  innerClass?: string;
}

const MaxWidthContainer = ({
  children,
  className,
  innerClass,
}: MaxWidthContainerProps) => {
  return (
    <section
      className={cn(
        "mb-2 overflow-hidden px-[10px] py-[20px] md:px-[30px] md:py-[25px] lg:px-[40px] lg:!py-[60px] 2xl:px-[85px] 2xl:!py-[77px]",
        className
      )}
    >
      <div
        className={cn(
          "mx-auto size-full max-w-screen-2xl px-[10px]",
          innerClass
        )}
      >
        {children}
      </div>
    </section>
  );
};

export default MaxWidthContainer;
