import { useState, useEffect } from "react";

interface BreakpointConfig {
  sm: number;
  md: number;
  lg: number;
  xl: number;
  "2xl": number;
}

const defaultBreakpoints: BreakpointConfig = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
};

export const useResponsive = (breakpoints: Partial<BreakpointConfig> = {}) => {
  const bp = { ...defaultBreakpoints, ...breakpoints };
  
  const [screenSize, setScreenSize] = useState<{
    width: number;
    height: number;
  }>({
    width: typeof window !== "undefined" ? window.innerWidth : 1024,
    height: typeof window !== "undefined" ? window.innerHeight : 768,
  });

  const [currentBreakpoint, setCurrentBreakpoint] = useState<keyof BreakpointConfig>("lg");

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      setScreenSize({ width, height });

      // Determine current breakpoint
      if (width >= bp["2xl"]) {
        setCurrentBreakpoint("2xl");
      } else if (width >= bp.xl) {
        setCurrentBreakpoint("xl");
      } else if (width >= bp.lg) {
        setCurrentBreakpoint("lg");
      } else if (width >= bp.md) {
        setCurrentBreakpoint("md");
      } else {
        setCurrentBreakpoint("sm");
      }
    };

    handleResize(); // Set initial values
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, [bp]);

  return {
    ...screenSize,
    currentBreakpoint,
    isMobile: screenSize.width < bp.md,
    isTablet: screenSize.width >= bp.md && screenSize.width < bp.lg,
    isDesktop: screenSize.width >= bp.lg,
    isLargeDesktop: screenSize.width >= bp.xl,
  };
};