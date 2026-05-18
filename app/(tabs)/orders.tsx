import { View, Text, StyleSheet, ScrollView, Pressable, Platform, useWindowDimensions } from 'react-native';
import { Package, Truck, Filter, Search, ChevronRight } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { useState } from 'react';
import { useRouter } from 'expo-router';

export default function Orders() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState('All');
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768 && Platform.OS === 'web';

  const filters = ['All', 'In Transit', 'Delivered', 'Exceptions'];

  // Replace with real API data
  const orders = [
    { id: '1', awb: 'VS984210543', status: 'In Transit', date: 'May 04, 2026', courier: 'BlueDart Express', amount: '₹637', iconBg: '#F8FAFC' },
    { id: '2', awb: 'VS885231092', status: 'Delivered',  date: 'May 02, 2026', courier: 'Delhivery',       amount: '₹420', iconBg: '#F8FAFC' },
    { id: '3', awb: 'VS774120394', status: 'Exception',  date: 'Apr 28, 2026', courier: 'Ecom Express',    amount: '₹580', iconBg: '#F8FAFC' },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      
      {/* Clean White Header */}
      <View style={[styles.header, isDesktop && styles.desktopHeader]}>
        <View style={styles.headerTopRow}>
          <Text style={styles.headerTitle}>Your Orders</Text>
          <View style={styles.headerActions}>
            <Pressable style={styles.iconButton}>
              <Search size={20} color="#334155" />
            </Pressable>
            <Pressable style={styles.iconButton}>
              <Filter size={20} color="#334155" />
            </Pressable>
          </View>
        </View>
        
        {/* Filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersContent}>
          {filters.map((filter) => (
            <Pressable 
              key={filter}
              style={[
                styles.filterPill,
                activeFilter === filter ? styles.filterPillActive : styles.filterPillInactive
              ]}
              onPress={() => setActiveFilter(filter)}
            >
              <Text style={[
                styles.filterText,
                activeFilter === filter ? styles.filterTextActive : styles.filterTextInactive
              ]}>
                {filter}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={[styles.scrollContent, isDesktop && styles.desktopScrollContent]} showsVerticalScrollIndicator={false}>
        
        {orders.length === 0 ? (
          <MotiView
            from={{ opacity: 0, translateY: 10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 400 }}
            style={styles.emptyState}
          >
            <Package size={48} color="#E2E8F0" />
            <Text style={styles.emptyTitle}>No orders yet</Text>
            <Text style={styles.emptySubtitle}>Your orders will appear here once you ship a package.</Text>
          </MotiView>
        ) : (
          <View style={isDesktop ? styles.desktopGrid : undefined}>
            {orders.map((order, index) => (
              <MotiView
                key={order.id}
                from={{ opacity: 0, translateY: 10 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 400, delay: index * 100 }}
                style={isDesktop ? styles.desktopGridItem : undefined}
              >
                <Pressable style={styles.orderCard} onPress={() => router.push('/track-shipment')}>
                  <View style={styles.orderTopRow}>
                    <View style={styles.orderLeft}>
                      <View style={[styles.orderIconBg, { backgroundColor: '#F8FAFC' }]}>
                        <Package size={20} color="#64748B" />
                      </View>
                      <View>
                        <Text style={styles.orderAwb}>{order.awb}</Text>
                        <Text style={styles.orderCourier}>{order.courier}</Text>
                      </View>
                    </View>
                    <View style={styles.orderRight}>
                      <Text style={styles.orderAmount}>{order.amount}</Text>
                    </View>
                  </View>
                  <View style={styles.divider} />
                  <View style={styles.orderBottomRow}>
                    <View style={styles.statusContainer}>
                      <View style={[
                        styles.statusDot,
                        order.status === 'Delivered' ? { backgroundColor: '#059669' } :
                        order.status === 'Exception' ? { backgroundColor: '#DC2626' } :
                        { backgroundColor: '#0284C7' },
                      ]} />
                      <Text style={styles.orderStatus}>{order.status}</Text>
                      <Text style={styles.orderDate}> • {order.date}</Text>
                    </View>
                    <ChevronRight size={18} color="#94A3B8" />
                  </View>
                </Pressable>
              </MotiView>
            ))}
          </View>
        )}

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
    backgroundColor: '#FFFFFF',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  desktopHeader: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filtersContent: {
    paddingHorizontal: 20,
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterPillActive: {
    backgroundColor: '#E6FFF9',
    borderColor: '#54F6D4',
  },
  filterPillInactive: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#059669',
  },
  filterTextInactive: {
    color: '#64748B',
  },
  scrollContent: {
    padding: 16,
    paddingTop: 24,
    paddingBottom: 40,
    backgroundColor: '#F8FAFC',
    flexGrow: 1,
  },
  desktopScrollContent: {
    padding: 32,
  },
  desktopGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
  desktopGridItem: {
    width: '48%',
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  orderTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  orderIconBg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  orderAwb: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 2,
  },
  orderCourier: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  orderRight: {
    alignItems: 'flex-end',
  },
  orderAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#334155',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 16,
  },
  orderBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  orderStatus: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
  },
  orderDate: {
    fontSize: 13,
    color: '#94A3B8',
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#94A3B8',
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#CBD5E1',
    textAlign: 'center',
    paddingHorizontal: 32,
    lineHeight: 20,
  },
});
