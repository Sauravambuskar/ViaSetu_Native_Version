import { View, Text, StyleSheet, ScrollView, TextInput, Pressable, Platform, useWindowDimensions } from 'react-native';
import { Truck, ScanLine } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';

export default function Track() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768 && Platform.OS === 'web';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      
      {/* Clean White Header */}
      <View style={[styles.header, isDesktop && styles.desktopHeader]}>
        <Text style={styles.headerTitle}>Track Package</Text>
      </View>
      
      <ScrollView contentContainerStyle={[styles.scrollContent, isDesktop && styles.desktopScrollContent]} showsVerticalScrollIndicator={false}>
        
          {/* Search Section */}
          <View style={[styles.searchSection, isDesktop && styles.desktopSearchSection]}>
            <Text style={styles.searchLabel}>Enter AWB, Order ID or Mobile Number</Text>
            <View style={styles.searchInputContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="e.g. AWB-482930211"
                placeholderTextColor="#94A3B8"
              />
              <Pressable style={styles.scanButton}>
                <ScanLine size={20} color="#052236" />
              </Pressable>
            </View>
            <Pressable style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Track Now</Text>
            </Pressable>
          </View>

          {/* Empty state — tracking results appear here after search */}
          <MotiView
            from={{ opacity: 0, translateY: 10 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 400, delay: 100 }}
            style={[styles.emptyCard, isDesktop && styles.desktopTrackingCard]}
          >
            <Truck size={40} color="#E2E8F0" />
            <Text style={styles.emptyTitle}>No tracking info yet</Text>
            <Text style={styles.emptySubtitle}>Enter an AWB or order ID above to see shipment status.</Text>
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
  desktopHeader: {
    paddingHorizontal: 32,
    paddingVertical: 24,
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
  desktopScrollContent: {
    padding: 32,
  },
  desktopRow: {
    flexDirection: 'row',
    gap: 32,
    alignItems: 'flex-start',
  },
  searchSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  desktopSearchSection: {
    flex: 1,
    padding: 32,
    marginBottom: 0,
  },
  searchLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 12,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingLeft: 16,
    height: 56,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    fontSize: 16,
    color: '#1E293B',
  },
  scanButton: {
    padding: 16,
  },
  primaryButton: {
    backgroundColor: '#54F6D4',
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#052236',
    fontSize: 16,
    fontWeight: '700',
  },
  desktopTrackingCard: {
    flex: 1,
    marginTop: 0,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    marginTop: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#94A3B8',
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#CBD5E1',
    textAlign: 'center',
    lineHeight: 20,
  },
});
