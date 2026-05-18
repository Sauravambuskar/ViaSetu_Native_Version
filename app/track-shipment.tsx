import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { ArrowLeft, Bell, Truck, Copy, HelpCircle, MapPin, CheckCircle2, Circle } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TrackShipment() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const router = useRouter();

  const timeline = [
    {
      id: 1,
      title: 'Order Placed',
      desc: 'Successfully received by Vias Setu',
      time: 'OCT 20 • 09:30 AM',
      completed: true,
      current: false,
    },
    {
      id: 2,
      title: 'Picked Up',
      desc: 'Handed over to Delhivery Courier',
      time: 'OCT 21 • 02:45 PM',
      completed: true,
      current: false,
    },
    {
      id: 3,
      title: 'In Transit - Hub Delhi',
      desc: 'Package is moving through the transit hub',
      time: 'OCT 22 • 11:20 AM',
      completed: false,
      current: true,
    },
    {
      id: 4,
      title: 'Out for Delivery',
      desc: 'Will be assigned to delivery partner soon',
      time: '',
      completed: false,
      current: false,
    },
    {
      id: 5,
      title: 'Delivered',
      desc: 'Expect delivery by Oct 24',
      time: '',
      completed: false,
      current: false,
    }
  ];

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.iconButton}>
          <ArrowLeft size={24} color={theme.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Track Shipment</Text>
        <Pressable style={styles.iconButton}>
          <Bell size={24} color={theme.primary} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Tracking Card */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400 }}
          style={[styles.trackingCard, { backgroundColor: theme.surface }]}
        >
          <View style={styles.trackingHeaderRow}>
            <View style={[styles.truckIconBg, { backgroundColor: '#FFF0EA' }]}>
              <Truck size={24} color={theme.primaryDark} />
            </View>
            <View style={styles.awbContainer}>
              <Text style={[styles.awbLabel, { color: theme.textSecondary }]}>AWB Number</Text>
              <Text style={[styles.awbNumber, { color: theme.primaryDark }]}>#VS123456789</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: theme.infoBackground }]}>
              <Text style={[styles.statusText, { color: theme.info }]}>IN TRANSIT</Text>
            </View>
          </View>
          
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
          
          <View style={styles.trackingFooterRow}>
            <View>
              <Text style={[styles.deliveryLabel, { color: theme.textSecondary }]}>Estimated Delivery</Text>
              <Text style={[styles.deliveryDate, { color: theme.text }]}>Oct 24, 2023</Text>
            </View>
            <Pressable>
              <Text style={[styles.copyLinkText, { color: theme.primaryDark }]}>COPY LINK</Text>
            </Pressable>
          </View>
        </MotiView>

        {/* Timeline */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400, delay: 100 }}
          style={[styles.timelineCard, { backgroundColor: theme.surface }]}
        >
          <View style={styles.timelineHeader}>
            <Text style={[styles.timelineTitle, { color: theme.text }]}>Tracking History</Text>
            <Text style={[styles.timelineUpdate, { color: theme.textSecondary }]}>Last updated: 2 mins ago</Text>
          </View>

          <View style={styles.timelineList}>
            {timeline.map((item, index) => (
              <View key={item.id} style={styles.timelineItem}>
                <View style={styles.timelineLeft}>
                  <View style={styles.nodeContainer}>
                    {item.completed ? (
                      <CheckCircle2 size={24} color="#005A9E" fill="#FFF" />
                    ) : item.current ? (
                      <View style={[styles.currentNodeBg, { backgroundColor: theme.primary }]}>
                        <Truck size={14} color="#FFF" />
                      </View>
                    ) : (
                      <Circle size={24} color={theme.border} />
                    )}
                  </View>
                  {index < timeline.length - 1 && (
                    <View style={[
                      styles.timelineLine, 
                      { backgroundColor: item.completed ? '#005A9E' : theme.border }
                    ]} />
                  )}
                </View>
                
                <View style={styles.timelineContent}>
                  <Text style={[
                    styles.nodeTitle, 
                    { color: item.current ? theme.primary : item.completed ? theme.text : theme.textSecondary }
                  ]}>{item.title}</Text>
                  <Text style={[styles.nodeDesc, { color: theme.textSecondary }]}>{item.desc}</Text>
                  {item.time ? (
                    <Text style={[styles.nodeTime, { color: item.current ? theme.primaryDark : theme.textSecondary }]}>
                      {item.time}
                    </Text>
                  ) : null}
                </View>
              </View>
            ))}
          </View>
        </MotiView>

        {/* Support Button */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400, delay: 200 }}
        >
          <Pressable style={[styles.supportButton, { borderColor: theme.border, backgroundColor: theme.background }]}>
            <HelpCircle size={20} color={theme.textSecondary} />
            <Text style={[styles.supportText, { color: theme.textSecondary }]}>Need help? Contact Support</Text>
          </Pressable>
        </MotiView>

        {/* Location Card */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 400, delay: 300 }}
          style={[styles.locationCard, { backgroundColor: '#E8EDF1' }]}
        >
          {/* Abstract placeholder for isometric city */}
          <View style={styles.cityMapContainer}>
            <View style={styles.building1} />
            <View style={styles.building2} />
            <View style={styles.building3} />
            <View style={styles.road} />
          </View>
          
          <View style={[styles.locationOverlay, { backgroundColor: theme.surface }]}>
            <View style={[styles.pinBg, { backgroundColor: '#FFF0EA' }]}>
              <MapPin size={24} color={theme.primaryDark} />
            </View>
            <View>
              <Text style={[styles.locationLabel, { color: theme.textSecondary }]}>CURRENT LOCATION</Text>
              <Text style={[styles.locationName, { color: theme.text }]}>Okhla Industrial Hub, Delhi</Text>
            </View>
          </View>
        </MotiView>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  iconButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  scrollContent: {
    padding: 20,
    gap: 20,
    paddingBottom: 40,
  },
  trackingCard: {
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  trackingHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  truckIconBg: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  awbContainer: {
    flex: 1,
  },
  awbLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  awbNumber: {
    fontSize: 16,
    fontWeight: '700',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '800',
  },
  divider: {
    height: 1,
    marginVertical: 16,
  },
  trackingFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  deliveryLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  deliveryDate: {
    fontSize: 16,
    fontWeight: '500',
  },
  copyLinkText: {
    fontSize: 14,
    fontWeight: '700',
  },
  timelineCard: {
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  timelineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  timelineTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  timelineUpdate: {
    fontSize: 12,
  },
  timelineList: {
    paddingLeft: 4,
  },
  timelineItem: {
    flexDirection: 'row',
  },
  timelineLeft: {
    alignItems: 'center',
    width: 32,
    marginRight: 16,
  },
  nodeContainer: {
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    backgroundColor: '#FFF',
  },
  currentNodeBg: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timelineLine: {
    width: 2,
    flex: 1,
    marginVertical: -4,
    zIndex: 1,
  },
  timelineContent: {
    flex: 1,
    paddingBottom: 32,
  },
  nodeTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  nodeDesc: {
    fontSize: 13,
    marginBottom: 8,
    lineHeight: 18,
  },
  nodeTime: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  supportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    borderRadius: 28,
    borderWidth: 1,
    gap: 8,
  },
  supportText: {
    fontSize: 16,
    fontWeight: '600',
  },
  locationCard: {
    height: 200,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'flex-end',
    padding: 16,
  },
  cityMapContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#D0DBE5',
  },
  building1: {
    position: 'absolute',
    width: 40,
    height: 100,
    backgroundColor: '#9BAFB8',
    bottom: 60,
    left: 40,
    transform: [{ skewY: '-20deg' }],
  },
  building2: {
    position: 'absolute',
    width: 60,
    height: 140,
    backgroundColor: '#869CA7',
    bottom: 80,
    right: 60,
    transform: [{ skewY: '20deg' }],
  },
  building3: {
    position: 'absolute',
    width: 50,
    height: 80,
    backgroundColor: '#A8BFC9',
    bottom: 40,
    right: 120,
    transform: [{ skewY: '10deg' }],
  },
  road: {
    position: 'absolute',
    width: '120%',
    height: 40,
    backgroundColor: '#C0D0D9',
    bottom: 20,
    left: -10,
    transform: [{ rotate: '-10deg' }],
  },
  locationOverlay: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  pinBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  locationName: {
    fontSize: 15,
    fontWeight: '700',
  },
});
