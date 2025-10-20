// hooks/useTailwindBreakpoint.ts
import { useState, useEffect } from "react";

const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

type Breakpoint = keyof typeof breakpoints | "base";

export default function useTailwindBreakpoint(): Breakpoint {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>("base");

  useEffect(() => {
    const calcBreakpoint = () => {
      const width = window.innerWidth;
      if (width >= breakpoints["2xl"]) return "2xl";
      if (width >= breakpoints["xl"]) return "xl";
      if (width >= breakpoints["lg"]) return "lg";
      if (width >= breakpoints["md"]) return "md";
      if (width >= breakpoints["sm"]) return "sm";
      return "base";
    };

    const handleResize = () => setBreakpoint(calcBreakpoint());

    handleResize(); // Set once on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return breakpoint;
}
