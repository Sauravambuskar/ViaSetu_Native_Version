import { useWindowDimensions, Platform } from 'react-native';

// ─── Breakpoints ──────────────────────────────────────────────────────────────
// xs  < 360   very small phones
// sm  360-479 standard phones
// md  480-767 large phones
// lg  768-1023 tablets
// xl  ≥ 1024  desktop

export function useBreakpoint() {
  const { width, height } = useWindowDimensions();
  const isWeb = Platform.OS === 'web';

  const isMobile   = width < 768;
  const isTablet   = width >= 768 && width < 1024;
  const isDesktop  = width >= 1024 && isWeb;
  const isWebTablet = isTablet && isWeb;

  // Sidebar widths per tier
  const sidebarW  = isDesktop ? 260 : isWebTablet ? 64 : 0;
  // Usable content width after subtracting sidebar
  const contentW  = width - sidebarW;

  // Typography & spacing helpers
  const isSmallPhone = width < 380;
  const isTinyScreen = width < 360;

  // Scale factor for tight components (stepper, etc.)
  const scale = isTinyScreen ? 0.8 : isSmallPhone ? 0.88 : 1;

  return {
    width,
    height,
    isMobile,
    isTablet,
    isDesktop,
    isWebTablet,
    contentW,
    sidebarW,
    scale,
    isSmallPhone,
    isTinyScreen,
    // Convenience: show 2-column layout only when content area is wide enough
    showTwoCol: contentW >= 680 && isWeb,
  };
}
