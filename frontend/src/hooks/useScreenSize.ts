import { useEffect, useState } from "react";

export default function useScreenSize() {
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isXSmallSize = screenWidth < 640;
  const isSmallSize = screenWidth < 768;
  const isMediumSize = screenWidth < 1024;
  const isLargeSize = screenWidth < 1280;
  const isXLargeSize = screenWidth < 1536;
  const isTabletSize = screenWidth >= 768 && screenWidth < 1024;
  const isDesktopSize = screenWidth >= 1024;

  return {
    screenWidth,
    isXSmallSize,
    isSmallSize,
    isMediumSize,
    isLargeSize,
    isXLargeSize,
    isTabletSize,
    isDesktopSize,
  };
}
