import { View, Text, StyleSheet, ScrollView, Pressable, Platform, Switch, Alert } from 'react-native';
import { User, MapPin, CreditCard, Bell, HelpCircle, LogOut, ChevronRight } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { useRouter } from 'expo-router';
import { supabase } from '@/lib/supabase';

import { useSelector } from 'react-redux';
import { RootState } from '@/store';

const COMING_SOON = (title: string) =>
  Alert.alert(title, 'This feature is coming soon.', [{ text: 'OK' }]);

export default function Profile() {
  const router = useRouter();
  const user = useSelector((state: RootState) => state.user);
  
  const menuItems = [
    { id: '1', title: 'Account Settings', icon: <User size={20} color="#334155" />,     onPress: () => COMING_SOON('Account Settings') },
    { id: '2', title: 'Saved Addresses',  icon: <MapPin size={20} color="#334155" />,   onPress: () => COMING_SOON('Saved Addresses') },
    { id: '3', title: 'Payment Methods',  icon: <CreditCard size={20} color="#334155" />, onPress: () => router.push('/payment') },
    { id: '4', title: 'Help & Support',   icon: <HelpCircle size={20} color="#334155" />, onPress: () => COMING_SOON('Help & Support') },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      
      {/* Clean White Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Profile Card */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'spring', delay: 100 }}
          style={styles.profileCard}
        >
          <View style={styles.profileInfoRow}>
            <View style={styles.profileImageContainer}>
              <Text style={styles.profileInitials}>{user.name?.substring(0, 2).toUpperCase() ?? '--'}</Text>
            </View>
            <View style={styles.profileDetails}>
              <Text style={styles.profileName}>{user.name ?? 'Guest User'}</Text>
              <Text style={styles.profileEmail}>arjun.reddy@example.com</Text>
              <Text style={styles.profilePhone}>+91 98765 43210</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>14</Text>
              <Text style={styles.statLabel}>Shipments</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>₹12k</Text>
              <Text style={styles.statLabel}>Spent</Text>
            </View>
          </View>
        </MotiView>

        <Text style={styles.sectionTitle}>General</Text>

        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400, delay: 200 }}
          style={styles.menuCard}
        >
          {menuItems.map((item, index) => (
            <View key={item.id}>
              <Pressable
                style={({ pressed }) => [styles.menuItem, pressed && { opacity: 0.7 }]}
                onPress={item.onPress}
              >
                <View style={styles.menuIconBg}>{item.icon}</View>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <ChevronRight size={20} color="#CBD5E1" />
              </Pressable>
              {index < menuItems.length - 1 && <View style={styles.menuDivider} />}
            </View>
          ))}
        </MotiView>

        <Text style={styles.sectionTitle}>Preferences</Text>
        
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400, delay: 300 }}
          style={styles.menuCard}
        >
          <View style={styles.menuItem}>
            <View style={styles.menuIconBg}>
              <Bell size={20} color="#334155" />
            </View>
            <Text style={styles.menuTitle}>Push Notifications</Text>
            <Switch 
              trackColor={{ false: '#E2E8F0', true: '#54F6D4' }}
              thumbColor={Platform.OS === 'ios' ? '#FFFFFF' : '#FFFFFF'}
              ios_backgroundColor="#E2E8F0"
              value={true}
            />
          </View>
        </MotiView>

        {/* Logout Button */}
        <MotiView
          from={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'timing', duration: 400, delay: 400 }}
        >
          <Pressable 
            style={styles.logoutButton}
            onPress={async () => {
              const { error } = await supabase.auth.signOut();
              if (!error) {
                router.replace('/login');
              }
            }}
          >
            <LogOut size={20} color="#EF4444" />
            <Text style={styles.logoutText}>Log Out</Text>
          </Pressable>
        </MotiView>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: '#F8FAFC',
    flexGrow: 1,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  profileInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImageContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#052236',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  profileInitials: {
    fontSize: 24,
    fontWeight: '800',
    color: '#54F6D4',
  },
  profileDetails: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 2,
  },
  profileEmail: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 2,
  },
  profilePhone: {
    fontSize: 13,
    fontWeight: '500',
    color: '#64748B',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    color: '#64748B',
  },
  statDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#E2E8F0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 12,
    marginLeft: 4,
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 8,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  menuIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
  },
  menuDivider: {
    height: 1,
    backgroundColor: '#F8FAFC',
    marginLeft: 72,
    marginRight: 16,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    borderRadius: 16,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FEE2E2',
    gap: 8,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#EF4444',
  },
});
