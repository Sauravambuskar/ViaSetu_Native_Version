import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, Pressable,
} from 'react-native';
import {
  Search, MapPin, ChevronDown, MessageSquare, Package, ChevronRight,
  Clock, Zap, Shield, ArrowRight,
} from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { useRouter } from 'expo-router';
import LottieWrapper from '@/components/LottieWrapper';
import { useBreakpoint } from '@/lib/useBreakpoint';

// ─── Static data (replace with API response) ─────────────────────────────────
const SHIPMENTS: { awb: string; status: string; date: string; time: string }[] = [];

const WHY_ITEMS = [
  { Icon: Zap,    title: 'Fast & Reliable Delivery', desc: 'On-time shipments you can count on.' },
  { Icon: MapPin, title: 'Real-time Tracking',       desc: 'Track your shipments in real-time.' },
  { Icon: Shield, title: 'Secure & Safe',            desc: 'Your goods are safe with us.' },
];

// ─── Hero Banner ──────────────────────────────────────────────────────────────
function HeroBanner({ router, compact }: { router: any; compact: boolean }) {
  return (
    <MotiView
      from={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', damping: 18 }}
      style={[s.banner, compact && s.bannerCompact]}
    >
      <View style={s.bannerContent}>
        <Text style={[s.bannerTitle, !compact && s.bannerTitleLarge]}>
          Vias Setu Logistics are special,{'\n'}
          <Text style={s.bannerGreen}>ship yours with us.</Text>
        </Text>

        <View style={s.couponCard}>
          <Text style={s.couponOffer}>Get 15% OFF</Text>
          <Text style={s.couponCode}>Use Code: VIASETU15</Text>
        </View>

        <Pressable style={s.shipBtn} onPress={() => router.push('/(tabs)/ship')}>
          <Text style={s.shipBtnTxt}>Ship now</Text>
          <ArrowRight size={14} color="#052236" style={{ marginLeft: 6 }} />
        </Pressable>
      </View>

      <View style={s.lottieWrap}>
        <LottieWrapper
          source={require('../../assets/animations/truck.json')}
          autoPlay
          loop
          style={compact ? s.lottieSm : s.lottieLg}
        />
      </View>
    </MotiView>
  );
}

// ─── Live Shipments ───────────────────────────────────────────────────────────
function LiveShipments({ router }: { router: any }) {
  return (
    <MotiView
      from={{ opacity: 0, translateY: 8 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 380, delay: 80 }}
      style={s.card}
    >
      <View style={s.liveHead}>
        <View style={s.liveIconBox}>
          <Package size={20} color="#052236" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={s.cardTitle}>Live Shipments</Text>
          <View style={s.arrivingRow}>
            <Clock size={11} color="#64748B" />
            <Text style={s.cardSub}>No active shipments</Text>
          </View>
        </View>
      </View>

      {SHIPMENTS.length === 0 ? (
        <View style={s.emptyState}>
          <Package size={32} color="#E2E8F0" />
          <Text style={s.emptyTxt}>No shipments yet</Text>
        </View>
      ) : (
        SHIPMENTS.map(({ awb, status, date }) => (
          <View key={awb} style={s.shipRow}>
            <View style={s.rowIcon}>
              <Package size={16} color="#64748B" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.awbTxt}>{awb}</Text>
              <Text style={s.statusTxt}>{status}</Text>
            </View>
            <View style={s.dateBadge}>
              <Text style={s.dateBadgeTxt}>{date}</Text>
            </View>
          </View>
        ))
      )}

      <Pressable style={s.viewAllRow} onPress={() => router.push('/(tabs)/track')}>
        <Text style={s.viewAllTxt}>View all shipments</Text>
        <ChevronRight size={14} color="#64748B" />
      </Pressable>
    </MotiView>
  );
}

// ─── Recent Activity ──────────────────────────────────────────────────────────
function RecentActivity() {
  return (
    <MotiView
      from={{ opacity: 0, translateY: 8 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 380, delay: 130 }}
      style={[s.card, { marginBottom: 0 }]}
    >
      <Text style={s.sectionHead}>Recent Activity</Text>

      {SHIPMENTS.length === 0 ? (
        <View style={s.emptyState}>
          <Clock size={32} color="#E2E8F0" />
          <Text style={s.emptyTxt}>No recent activity</Text>
        </View>
      ) : (
        SHIPMENTS.map(({ awb, status, date, time }) => (
          <View key={awb} style={s.actRow}>
            <View style={s.rowIcon}>
              <Package size={16} color="#64748B" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.awbTxt}>{awb}</Text>
              <Text style={s.statusTxt}>{status}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={s.actDate}>{date}</Text>
              <Text style={s.actTime}>{time}</Text>
            </View>
          </View>
        ))
      )}

      <Pressable style={s.viewAllRow} onPress={() => {}}>
        <Text style={s.viewAllTxt}>View all activity</Text>
        <ChevronRight size={14} color="#64748B" />
      </Pressable>
    </MotiView>
  );
}

// ─── Why Via Setu ─────────────────────────────────────────────────────────────
function WhyViaSetu() {
  return (
    <MotiView
      from={{ opacity: 0, translateY: 8 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 380, delay: 180 }}
      style={[s.card, s.whyCard]}
    >
      <Text style={s.sectionHead}>Why choose Via Setu?</Text>

      {WHY_ITEMS.map(({ Icon, title, desc }, i) => (
        <View key={title} style={[s.whyRow, i === WHY_ITEMS.length - 1 && { marginBottom: 0 }]}>
          <View style={s.whyIconBox}>
            <Icon size={17} color="#052236" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.whyTitle}>{title}</Text>
            <Text style={s.whyDesc}>{desc}</Text>
          </View>
        </View>
      ))}
    </MotiView>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function Dashboard() {
  const router = useRouter();
  const { showTwoCol, isDesktop, isTablet, isSmallPhone } = useBreakpoint();

  // Two-column layout only when content area has enough width
  const twoCol   = showTwoCol;
  const compact  = isSmallPhone;                // tighter spacing on tiny screens
  const padH     = isDesktop ? 28 : isTablet ? 20 : 14;
  const padTop   = isDesktop ? 24 : 16;

  return (
    <SafeAreaView style={s.safe} edges={['top']}>

      {/* ── Header ── */}
      <View style={[s.header, { paddingHorizontal: padH }]}>
        <Pressable style={s.location}>
          <MapPin size={17} color="#EF4444" />
          <View style={{ marginLeft: 8 }}>
            <View style={s.locationRow}>
              <Text style={[s.pickupLabel, compact && { fontSize: 14 }]}>Pickup From</Text>
              <ChevronDown size={12} color="#64748B" style={{ marginLeft: 2 }} />
            </View>
            <Text style={s.locationAddr}>Wagholi kesnand road</Text>
          </View>
        </Pressable>

        <View style={s.headerRight}>
          {(isDesktop || isTablet) && (
            <View style={s.searchBox}>
              <Search size={16} color="#94A3B8" />
              <Text style={s.searchPlaceholder}>Search AWB or Orders...</Text>
            </View>
          )}
          <Pressable style={s.helpBtn}>
            <MessageSquare size={13} color="#334155" />
            <Text style={s.helpTxt}>Help</Text>
          </Pressable>
        </View>
      </View>

      {/* ── Content ── */}
      <ScrollView
        contentContainerStyle={[
          s.scroll,
          { paddingHorizontal: padH, paddingTop: padTop },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {twoCol ? (
          /* ─ Two-column: Desktop ─ */
          <View style={s.twoColLayout}>
            <View style={s.leftCol}>
              <HeroBanner router={router} compact={false} />
              <View style={{ height: 20 }} />
              <RecentActivity />
            </View>
            <View style={s.rightCol}>
              <LiveShipments router={router} />
              <View style={{ height: 16 }} />
              <WhyViaSetu />
            </View>
          </View>
        ) : (
          /* ─ Single column: Mobile + Tablet ─ */
          <>
            <HeroBanner router={router} compact={compact} />
            <View style={{ height: 16 }} />
            <LiveShipments router={router} />
            <View style={{ height: 16 }} />
            <RecentActivity />
            <View style={{ height: 16 }} />
            <WhyViaSetu />
            <View style={{ height: 40 }} />
          </>
        )}
      </ScrollView>

    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const DARK   = '#052236';
const ACCENT = '#54F6D4';
const MINT   = '#ECFDF5';

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: '#F0F4F8' },

  // ── Header ──
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  location:     { flexDirection: 'row', alignItems: 'center', flex: 1 },
  locationRow:  { flexDirection: 'row', alignItems: 'center' },
  pickupLabel:  { fontSize: 15, fontWeight: '700', color: '#1E293B' },
  locationAddr: { fontSize: 12, color: '#64748B', marginTop: 1 },
  headerRight:  { flexDirection: 'row', alignItems: 'center', gap: 10 },
  searchBox: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F1F5F9', borderRadius: 10,
    paddingHorizontal: 12, paddingVertical: 9,
    width: 220, gap: 8,
  },
  searchPlaceholder: { color: '#94A3B8', fontSize: 13 },
  helpBtn: {
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: '#E2E8F0',
    borderRadius: 20, paddingHorizontal: 11, paddingVertical: 6, gap: 4,
    backgroundColor: '#FFFFFF',
  },
  helpTxt: { fontSize: 12, fontWeight: '600', color: '#334155' },

  // ── Scroll ──
  scroll: { paddingBottom: 40 },

  // ── Two-column layout ──
  twoColLayout: {
    flexDirection: 'row', gap: 20, alignItems: 'flex-start',
  },
  leftCol: { flex: 2.2 },
  rightCol: { flex: 1 },

  // ── Banner ──
  banner: {
    backgroundColor: DARK,
    borderRadius: 18,
    padding: 20,
    flexDirection: 'row',
    overflow: 'hidden',
    minHeight: 185,
  },
  bannerCompact: { padding: 16, minHeight: 165 },
  bannerContent: { flex: 1, zIndex: 2 },
  bannerTitle: {
    color: '#FFFFFF', fontSize: 16,
    fontWeight: '700', lineHeight: 22, marginBottom: 14,
  },
  bannerTitleLarge: { fontSize: 24, lineHeight: 33 },
  bannerGreen: { color: ACCENT },
  couponCard: {
    backgroundColor: '#FFFFFF', borderRadius: 10,
    paddingHorizontal: 12, paddingVertical: 9,
    alignSelf: 'flex-start', marginBottom: 14,
  },
  couponOffer: { color: '#EF4444', fontSize: 13, fontWeight: '800', marginBottom: 2 },
  couponCode:  { color: '#64748B', fontSize: 10, fontWeight: '600' },
  shipBtn: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: ACCENT, alignSelf: 'flex-start',
    paddingHorizontal: 16, paddingVertical: 9, borderRadius: 8,
  },
  shipBtnTxt: { color: DARK, fontSize: 13, fontWeight: '700' },
  lottieWrap: {
    position: 'absolute', right: -8, bottom: -8, zIndex: 1, opacity: 0.92,
  },
  lottieSm: { width: 120, height: 120 },
  lottieLg: { width: 200, height: 200 },

  // ── Shared card ──
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
    marginBottom: 16,
  },
  sectionHead: {
    fontSize: 15, fontWeight: '700', color: '#1E293B', marginBottom: 14,
  },

  // ── Live Shipments ──
  liveHead: { flexDirection: 'row', alignItems: 'center', marginBottom: 14, gap: 12 },
  liveIconBox: {
    width: 42, height: 42, borderRadius: 11,
    backgroundColor: '#F0FDF4', justifyContent: 'center', alignItems: 'center',
  },
  cardTitle: { fontSize: 14, fontWeight: '700', color: '#1E293B', marginBottom: 2 },
  arrivingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  cardSub: { fontSize: 11, color: '#64748B' },
  shipRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 11, gap: 10,
    borderTopWidth: 1, borderTopColor: '#F8FAFC',
  },
  rowIcon: {
    width: 34, height: 34, borderRadius: 8,
    backgroundColor: '#F8FAFC', justifyContent: 'center', alignItems: 'center',
  },
  awbTxt:    { fontSize: 13, fontWeight: '600', color: '#1E293B', marginBottom: 1 },
  statusTxt: { fontSize: 11, color: '#64748B' },
  dateBadge: {
    backgroundColor: '#DCFCE7', borderRadius: 20,
    paddingHorizontal: 9, paddingVertical: 3,
  },
  dateBadgeTxt: { fontSize: 10, fontWeight: '700', color: '#16A34A' },
  viewAllRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingTop: 12, borderTopWidth: 1, borderTopColor: '#F1F5F9', marginTop: 2,
  },
  viewAllTxt: { fontSize: 12, fontWeight: '600', color: '#64748B', marginRight: 2 },

  // ── Empty state ──
  emptyState: {
    alignItems: 'center', paddingVertical: 24, gap: 8,
  },
  emptyTxt: { fontSize: 13, color: '#CBD5E1', fontWeight: '500' },

  // ── Recent Activity ──
  actRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 12, gap: 10,
    borderBottomWidth: 1, borderBottomColor: '#F8FAFC',
  },
  actDate: { fontSize: 11, fontWeight: '600', color: '#1E293B', marginBottom: 2 },
  actTime: { fontSize: 10, color: '#94A3B8' },

  // ── Why Via Setu ──
  whyCard: { backgroundColor: MINT, borderColor: '#BBF7D0', marginBottom: 0 },
  whyRow: {
    flexDirection: 'row', alignItems: 'flex-start',
    gap: 11, marginBottom: 14,
  },
  whyIconBox: {
    width: 34, height: 34, borderRadius: 9,
    backgroundColor: 'rgba(5,34,54,0.09)',
    justifyContent: 'center', alignItems: 'center',
  },
  whyTitle: { fontSize: 13, fontWeight: '700', color: '#1E293B', marginBottom: 1 },
  whyDesc:  { fontSize: 11, color: '#4B5563', lineHeight: 15 },
});
