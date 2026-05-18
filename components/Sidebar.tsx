import React from 'react';
import {
  View, Text, StyleSheet, Pressable, ImageBackground,
} from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import { Home, Truck, MapPin, Package, User, LogOut } from 'lucide-react-native';
import { supabase } from '@/lib/supabase';

const MENU_ITEMS = [
  { name: 'Home',    icon: Home,    path: '/(tabs)' },
  { name: 'Ship',    icon: Truck,   path: '/(tabs)/ship' },
  { name: 'Track',   icon: MapPin,  path: '/(tabs)/track' },
  { name: 'Orders',  icon: Package, path: '/(tabs)/orders' },
  { name: 'Profile', icon: User,    path: '/(tabs)/profile' },
];

// ─── Background image – place your file at assets/images/sidebar-bg.png ──────
// eslint-disable-next-line @typescript-eslint/no-var-requires
const BG_IMAGE = require('../assets/images/sidebar-bg.png');

interface SidebarProps {
  collapsed?: boolean;
}

export default function Sidebar({ collapsed = false }: SidebarProps) {
  const router   = useRouter();
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/(tabs)' && (pathname === '/' || pathname === '/(tabs)/')) return true;
    return pathname.includes(path.replace('/(tabs)/', '').replace('/(tabs)', ''));
  };

  // ── Collapsed: icon-only strip, solid dark (no image — too narrow) ───────────
  if (collapsed) {
    return (
      <View style={[st.base, st.collapsed]}>
        {/* Logo icon */}
        <View style={st.logoIconOnly}>
          <Truck size={22} color="#54F6D4" />
        </View>

        {/* Icons */}
        <View style={st.menuCollapsed}>
          {MENU_ITEMS.map((item) => {
            const active = isActive(item.path);
            return (
              <Pressable
                key={item.name}
                style={[st.iconItem, active && st.iconItemActive]}
                onPress={() => router.push(item.path as any)}
              >
                {active && <View style={st.activeBarCollapsed} />}
                <item.icon
                  size={22}
                  color={active ? '#FFFFFF' : '#64748B'}
                  strokeWidth={active ? 2.5 : 1.5}
                />
              </Pressable>
            );
          })}
        </View>

        {/* Logout */}
        <Pressable 
          style={st.iconItem}
          onPress={async () => {
            const { error } = await supabase.auth.signOut();
            if (!error) {
              router.replace('/login');
            }
          }}
        >
          <LogOut size={20} color="#475569" />
        </Pressable>
      </View>
    );
  }

  // ── Full sidebar: image background + dark overlay ─────────────────────────
  return (
    <ImageBackground
      source={BG_IMAGE}
      style={st.base}
      resizeMode="cover"
      imageStyle={st.bgImage}
    >
      {/* Dark overlay — top section darker for readability, bottom reveals truck */}
      <View style={[StyleSheet.absoluteFillObject, st.overlayFull]} />
      {/* Extra darkening only over logo + menu area */}
      <View style={st.overlayTop} />

      {/* ── Logo ── */}
      <View style={st.logo}>
        <View style={st.logoIcon}>
          <Truck size={22} color="#54F6D4" />
        </View>
        <Text style={st.logoText}>Via Setu</Text>
      </View>

      {/* ── Menu ── */}
      <View style={st.menu}>
        {MENU_ITEMS.map((item) => {
          const active = isActive(item.path);
          return (
            <Pressable
              key={item.name}
              style={[st.menuItem, active && st.menuItemActive]}
              onPress={() => router.push(item.path as any)}
            >
              {active && <View style={st.activeBar} />}
              <item.icon
                size={21}
                color={active ? '#FFFFFF' : '#94A3B8'}
                strokeWidth={active ? 2.5 : 1.5}
              />
              <Text style={[st.menuText, active && st.menuTextActive]}>
                {item.name}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* ── Footer — sits near the truck in the image ── */}
      <View style={st.footer}>
        <Pressable 
          style={st.logoutRow}
          onPress={async () => {
            const { error } = await supabase.auth.signOut();
            if (!error) {
              router.replace('/login');
            }
          }}
        >
          <LogOut size={18} color="#64748B" />
          <Text style={st.logoutText}>Logout</Text>
        </Pressable>
        <Text style={st.version}>v1.0.0</Text>
      </View>
    </ImageBackground>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const DARK   = '#050F1E';   // matches image sky colour
const ACCENT = '#54F6D4';

const st = StyleSheet.create({
  // Shared container base
  base: {
    width: 240,
    height: '100%',
    borderRightWidth: 1,
    borderRightColor: 'rgba(255,255,255,0.06)',
  },

  // ── Full sidebar extras ──────────────────────────────────────────────────
  bgImage: {
    // Keep image right-aligned so truck stays in frame
  },
  // Soft dark veil over the entire sidebar
  overlayFull: {
    backgroundColor: 'rgba(4, 12, 26, 0.58)',
    zIndex: 0,
  },
  // Extra darkening only over the top 68% (logo + nav area)
  overlayTop: {
    position: 'absolute',
    top: 0, left: 0, right: 0,
    height: '68%',
    backgroundColor: 'rgba(4, 12, 26, 0.28)',
    zIndex: 1,
  },

  // Logo
  logo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 28,
    marginBottom: 32,
    paddingHorizontal: 16,
    zIndex: 10,
  },
  logoIcon: {
    width: 38, height: 38, borderRadius: 10,
    backgroundColor: 'rgba(84,246,212,0.15)',
    justifyContent: 'center', alignItems: 'center',
  },
  logoText: {
    fontSize: 20, fontWeight: '800',
    color: '#FFFFFF', letterSpacing: -0.4,
  },

  // Menu
  menu: {
    flex: 1,
    paddingHorizontal: 10,
    gap: 2,
    zIndex: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    paddingHorizontal: 12,
    borderRadius: 12,
    position: 'relative',
    gap: 13,
  },
  menuItemActive: {
    backgroundColor: 'rgba(20, 83, 45, 0.85)', // dark green, semi-transparent
  },
  menuText: {
    fontSize: 14, fontWeight: '600',
    color: 'rgba(255,255,255,0.55)',
  },
  menuTextActive: {
    color: '#FFFFFF', fontWeight: '700',
  },
  activeBar: {
    position: 'absolute',
    left: 0,
    width: 3, height: 20,
    backgroundColor: ACCENT,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
  },

  // Footer
  footer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.07)',
    paddingTop: 16,
    zIndex: 10,
  },
  logoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  logoutText: {
    fontSize: 13, fontWeight: '600',
    color: '#64748B',
  },
  version: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.2)',
    textAlign: 'center',
  },

  // ── Collapsed sidebar ────────────────────────────────────────────────────
  collapsed: {
    width: 64,
    backgroundColor: DARK,
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 8,
    justifyContent: 'flex-start',
  },
  logoIconOnly: {
    width: 38, height: 38, borderRadius: 10,
    backgroundColor: 'rgba(84,246,212,0.12)',
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 28,
  },
  menuCollapsed: {
    flex: 1,
    gap: 4,
    alignItems: 'center',
    width: '100%',
  },
  iconItem: {
    width: 44, height: 44, borderRadius: 12,
    justifyContent: 'center', alignItems: 'center',
    position: 'relative',
  },
  iconItemActive: {
    backgroundColor: '#14532D',
  },
  activeBarCollapsed: {
    position: 'absolute',
    left: 0,
    width: 3, height: 20,
    backgroundColor: ACCENT,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
  },
});
