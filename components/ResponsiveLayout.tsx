import React from 'react';
import { View, StyleSheet, useWindowDimensions, Platform } from 'react-native';
import Sidebar from './Sidebar';

// ─── Breakpoints ──────────────────────────────────────────────────────────────
// Mobile  < 768px  → no sidebar, bottom tabs handle nav
// Tablet  768-1023 → collapsed icon-only sidebar (64px)
// Desktop ≥ 1024px → full sidebar (240px)

interface Props { children: React.ReactNode }

export default function ResponsiveLayout({ children }: Props) {
  const { width } = useWindowDimensions();
  const isWeb     = Platform.OS === 'web';

  const isDesktop  = isWeb && width >= 1024;
  const isTablet   = isWeb && width >= 768 && width < 1024;

  if (isDesktop) {
    return (
      <View style={s.desktop}>
        <Sidebar collapsed={false} />
        <View style={s.contentArea}>
          {children}
        </View>
      </View>
    );
  }

  if (isTablet) {
    return (
      <View style={s.desktop}>
        <Sidebar collapsed />
        <View style={s.contentArea}>
          {children}
        </View>
      </View>
    );
  }

  // Mobile — no sidebar, full width
  return <View style={s.mobile}>{children}</View>;
}

const s = StyleSheet.create({
  desktop: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#F0F4F8',
  },
  contentArea: {
    flex: 1,
    // Constrain max width on very large screens
    maxWidth: 1400,
  },
  mobile: {
    flex: 1,
  },
});
