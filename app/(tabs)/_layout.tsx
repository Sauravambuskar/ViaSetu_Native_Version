import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, useWindowDimensions } from 'react-native';
import { Home, Truck, MapPin, Package, User } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ResponsiveLayout from '@/components/ResponsiveLayout';

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  // Hide bottom tabs on web (sidebar handles navigation on tablet + desktop)
  const isDesktop = width >= 768 && Platform.OS === 'web';

  return (
    <ResponsiveLayout>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: '#54F6D4',
          tabBarInactiveTintColor: '#94A3B8',
          headerShown: false,
          tabBarStyle: isDesktop ? { display: 'none' } : {
            backgroundColor: '#FFFFFF',
            borderTopColor: '#F1F5F9',
            borderTopWidth: 1,
            height: 64 + (insets.bottom > 0 ? insets.bottom : 12),
            paddingBottom: insets.bottom > 0 ? insets.bottom : 12,
            paddingTop: 12,
            elevation: 10,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -4 },
            shadowOpacity: 0.05,
            shadowRadius: 16,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '700',
            marginTop: 4,
          },
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color }) => <Home size={24} color={color} strokeWidth={color === '#54F6D4' ? 2 : 1.5} />,
          }}
        />
        <Tabs.Screen
          name="ship"
          options={{
            title: 'Ship',
            tabBarIcon: ({ color }) => <Truck size={24} color={color} strokeWidth={color === '#54F6D4' ? 2 : 1.5} />,
          }}
        />
        <Tabs.Screen
          name="track"
          options={{
            title: 'Track',
            tabBarIcon: ({ color }) => <MapPin size={24} color={color} strokeWidth={color === '#54F6D4' ? 2 : 1.5} />,
          }}
        />
        <Tabs.Screen
          name="orders"
          options={{
            title: 'Orders',
            tabBarIcon: ({ color }) => <Package size={24} color={color} strokeWidth={color === '#54F6D4' ? 2 : 1.5} />,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color }) => <User size={24} color={color} strokeWidth={color === '#54F6D4' ? 2 : 1.5} />,
          }}
        />
      </Tabs>
    </ResponsiveLayout>
  );
}
