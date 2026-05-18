import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { ArrowLeft, MapPin, Star, Clock, Zap, Box } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { useRouter } from 'expo-router';
import { useState } from 'react';

export default function SelectCourier() {
  const router = useRouter();
  const [selectedCourier, setSelectedCourier] = useState('bluedart');

  const couriers = [
    {
      id: 'bluedart',
      name: 'BlueDart Express',
      rating: '4.8',
      reviews: '2.1k',
      price: '₹540',
      time: 'Delivery in 2 Days',
      badge: 'BEST VALUE',
      badgeColor: '#EF4444', // Red badge like Delhivery
      iconBg: '#F8FAFC',
    },
    {
      id: 'delhivery',
      name: 'National Courier',
      rating: '4.5',
      reviews: '1.5k',
      price: '₹680',
      time: 'Delivery Tomorrow',
      badge: 'FASTEST',
      badgeColor: '#F59E0B',
      iconBg: '#F8FAFC',
    },
    {
      id: 'ecom',
      name: 'Ecom Express',
      rating: '4.2',
      reviews: '850',
      price: '₹420',
      time: 'Delivery in 4-5 Days',
      badge: null,
      iconBg: '#F8FAFC',
    }
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      
      {/* Clean Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.iconButton}>
          <ArrowLeft size={24} color="#334155" />
        </Pressable>
        <Text style={styles.headerTitle}>Select Courier</Text>
        <View style={styles.placeholderIcon} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Trip Summary Card */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400 }}
          style={styles.summaryCard}
        >
          <View style={styles.summaryTopRow}>
            <View style={styles.routeContainer}>
              <Text style={styles.routeText}>Delhi</Text>
              <Text style={styles.routeArrow}>→</Text>
              <Text style={styles.routeText}>Mumbai</Text>
            </View>
            <View style={styles.weightBadge}>
              <Text style={styles.weightText}>2.5 KG</Text>
            </View>
          </View>
          <Text style={styles.packageDetails}>
            Standard Parcel • Electronics
          </Text>
        </MotiView>

        {/* Couriers List */}
        {couriers.map((courier, index) => {
          const isSelected = selectedCourier === courier.id;
          return (
            <MotiView
              key={courier.id}
              from={{ opacity: 0, translateY: 10 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ type: 'timing', duration: 400, delay: index * 100 }}
            >
              <Pressable 
                onPress={() => setSelectedCourier(courier.id)}
                style={[
                  styles.courierCard, 
                  isSelected && styles.courierCardSelected
                ]}
              >
                {courier.badge && (
                  <View style={[styles.badge, { backgroundColor: courier.badgeColor }]}>
                    <Text style={styles.badgeText}>{courier.badge}</Text>
                  </View>
                )}
                
                <View style={styles.courierInfoRow}>
                  <View style={[styles.courierLogo, { backgroundColor: courier.iconBg }]}>
                     <Box size={24} color="#64748B" />
                  </View>
                  <View style={styles.courierDetails}>
                    <Text style={styles.courierName}>{courier.name}</Text>
                    <View style={styles.ratingRow}>
                      <Star size={12} color="#F59E0B" fill="#F59E0B" />
                      <Text style={styles.ratingText}>{courier.rating}</Text>
                      <Text style={styles.reviewsText}>({courier.reviews})</Text>
                    </View>
                  </View>
                  <View style={styles.priceContainer}>
                    <Text style={styles.price}>{courier.price}</Text>
                  </View>
                </View>

                <View style={styles.deliveryRow}>
                  <View style={styles.deliveryTimeContainer}>
                    <Clock size={14} color="#64748B" />
                    <Text style={styles.deliveryTimeText}>{courier.time}</Text>
                  </View>
                  
                  <Pressable 
                    style={[
                      styles.selectButton,
                      isSelected ? styles.selectButtonActive : styles.selectButtonInactive
                    ]}
                    onPress={() => setSelectedCourier(courier.id)}
                  >
                    <Text style={[
                      styles.selectButtonText,
                      isSelected ? { color: '#FFFFFF' } : { color: '#334155' }
                    ]}>
                      {isSelected ? 'SELECTED' : 'SELECT'}
                    </Text>
                  </Pressable>
                </View>
              </Pressable>
            </MotiView>
          );
        })}

      </ScrollView>

      {/* Clean Bottom Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomDetails}>
          <Text style={styles.bottomSelectedText}>Total Amount</Text>
          <Text style={styles.bottomTotalText}>
            {couriers.find(c => c.id === selectedCourier)?.price}
          </Text>
        </View>
        <Pressable 
          style={({ pressed }) => [
            styles.reviewButton,
            pressed && { opacity: 0.9 }
          ]}
          onPress={() => router.push(`/payment?courier=${couriers.find(c => c.id === selectedCourier)?.name ?? 'Courier'}&service=Standard+Delivery&total=${couriers.find(c => c.id === selectedCourier)?.price?.replace('₹','') ?? '540'}`)}
        >
          <Text style={styles.reviewButtonText}>Confirm Order</Text>
        </Pressable>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
  },
  iconButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#334155',
    flex: 1,
    marginLeft: 16,
  },
  placeholderIcon: {
    width: 32,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100, // Extended space for bottom bar
    backgroundColor: '#F8FAFC',
    flexGrow: 1,
  },
  summaryCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  summaryTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  routeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  routeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  routeArrow: {
    fontSize: 16,
    color: '#64748B',
  },
  weightBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
  },
  weightText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#334155',
  },
  packageDetails: {
    fontSize: 13,
    color: '#64748B',
  },
  courierCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  courierCardSelected: {
    borderColor: '#54F6D4',
    borderWidth: 2,
  },
  badge: {
    position: 'absolute',
    top: -10,
    left: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    zIndex: 2,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '700',
  },
  courierInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  courierLogo: {
    width: 48,
    height: 48,
    borderRadius: 12,
    marginRight: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  courierDetails: {
    flex: 1,
  },
  courierName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
  },
  reviewsText: {
    fontSize: 12,
    color: '#94A3B8',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E293B',
  },
  deliveryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  deliveryTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  deliveryTimeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
  },
  selectButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  selectButtonActive: {
    backgroundColor: '#54F6D4', // Cyan accent
  },
  selectButtonInactive: {
    backgroundColor: '#F1F5F9', // Gray accent
  },
  selectButtonText: {
    fontSize: 12,
    fontWeight: '700',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  bottomDetails: {
    gap: 2,
  },
  bottomSelectedText: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '500',
  },
  bottomTotalText: {
    color: '#1E293B',
    fontSize: 24,
    fontWeight: '800',
  },
  reviewButton: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: '#54F6D4',
  },
  reviewButtonText: {
    color: '#052236',
    fontSize: 16,
    fontWeight: '700',
  },
});
