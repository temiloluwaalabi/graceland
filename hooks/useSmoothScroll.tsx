import { useRef } from "react";

const useSmoothScroll = () => {
  const scrollToSection = (ref: React.RefObject<HTMLDivElement>) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };
  return { scrollToSection };
};

export default useSmoothScroll;
