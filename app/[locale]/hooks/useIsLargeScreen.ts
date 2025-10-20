// hooks/useClientMediaQuery.ts
import { useState, useEffect, useRef } from "react";

export const useClientMediaQuery = () => {
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
    };

    const debouncedCheck = () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(checkScreenSize, 100);
    };

    checkScreenSize();

    window.addEventListener("resize", debouncedCheck);

    return () => {
      window.removeEventListener("resize", debouncedCheck);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return isLargeScreen;
};
