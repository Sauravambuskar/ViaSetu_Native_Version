import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Pressable, TextInput, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  ArrowLeft, CreditCard, Smartphone, Building2, Truck,
  Check, Shield, ChevronRight,
} from 'lucide-react-native';

const METHODS = [
  { id: 'upi',  label: 'UPI',               sub: 'GPay, PhonePe, Paytm & more', icon: Smartphone },
  { id: 'card', label: 'Credit / Debit Card', sub: 'Visa, Mastercard, RuPay',    icon: CreditCard },
  { id: 'net',  label: 'Net Banking',         sub: 'All major banks',             icon: Building2 },
  { id: 'cod',  label: 'Cash on Delivery',    sub: 'Pay when delivered',          icon: Truck },
];

export default function PaymentScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ courier?: string; service?: string; total?: string }>();

  const courier = params.courier ?? 'BlueDart Express';
  const service = params.service ?? 'Standard Delivery';
  const subtotal = Number(params.total ?? '540');
  const gst = Math.round(subtotal * 0.18);
  const total = subtotal + gst;

  const [method, setMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [cardNum, setCardNum] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [paid, setPaid] = useState(false);

  const handlePay = () => {
    if (method === 'upi' && !upiId.trim()) {
      Alert.alert('UPI ID required', 'Please enter your UPI ID to continue.');
      return;
    }
    if (method === 'card' && (!cardNum || !expiry || !cvv || !cardName)) {
      Alert.alert('Card details required', 'Please fill all card fields.');
      return;
    }
    setPaid(true);
    setTimeout(() => router.replace('/(tabs)/orders'), 2200);
  };

  // ── Success overlay ──────────────────────────────────────────────────────────
  if (paid) {
    return (
      <LinearGradient colors={['#052236', '#0A3A5E']} style={s.successBg}>
        <SafeAreaView style={s.successSafe}>
          <MotiView
            from={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 14 }}
            style={s.successRing}
          >
            <View style={s.successIcon}>
              <Check size={38} color="#052236" strokeWidth={3} />
            </View>
          </MotiView>
          <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 400, delay: 350 }}
            style={s.successText}
          >
            <Text style={s.successTitle}>Payment Successful!</Text>
            <Text style={s.successSub}>
              ₹{total} paid via {METHODS.find(m => m.id === method)?.label}.{'\n'}
              Redirecting to your orders…
            </Text>
          </MotiView>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      {/* ── Header ── */}
      <View style={s.header}>
        <Pressable onPress={() => router.back()} style={s.iconBtn}>
          <ArrowLeft size={24} color="#FFFFFF" />
        </Pressable>
        <Text style={s.headerTitle}>Payment</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView
        style={s.scroll}
        contentContainerStyle={s.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Order Summary ── */}
        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 380 }}
          style={s.summaryCard}
        >
          <Text style={s.cardLabel}>Order Summary</Text>

          <View style={s.summaryRow}>
            <Text style={s.summaryKey}>Service</Text>
            <Text style={s.summaryVal}>{service}</Text>
          </View>
          <View style={s.summaryRow}>
            <Text style={s.summaryKey}>Courier</Text>
            <Text style={s.summaryVal}>{courier}</Text>
          </View>
          <View style={s.summaryDivider} />
          <View style={s.summaryRow}>
            <Text style={s.summaryKey}>Subtotal</Text>
            <Text style={s.summaryVal}>₹{subtotal}</Text>
          </View>
          <View style={s.summaryRow}>
            <Text style={s.summaryKey}>GST (18%)</Text>
            <Text style={s.summaryVal}>₹{gst}</Text>
          </View>
          <View style={[s.summaryRow, s.totalRow]}>
            <Text style={s.totalKey}>Total Payable</Text>
            <Text style={s.totalVal}>₹{total}</Text>
          </View>
        </MotiView>

        {/* ── Payment Methods ── */}
        <Text style={s.sectionHead}>Payment Method</Text>

        {METHODS.map(({ id, label, sub, icon: Icon }, i) => {
          const active = method === id;
          return (
            <MotiView
              key={id}
              from={{ opacity: 0, translateX: -8 }}
              animate={{ opacity: 1, translateX: 0 }}
              transition={{ type: 'timing', duration: 340, delay: i * 60 }}
            >
              <Pressable onPress={() => setMethod(id)} style={[s.methodCard, active && s.methodCardActive]}>
                <View style={[s.methodIconBox, active && s.methodIconBoxActive]}>
                  <Icon size={20} color={active ? '#052236' : '#64748B'} />
                </View>
                <View style={s.methodInfo}>
                  <Text style={[s.methodLabel, active && s.methodLabelActive]}>{label}</Text>
                  <Text style={s.methodSub}>{sub}</Text>
                </View>
                {active
                  ? <View style={s.checkCircle}><Check size={12} color="#052236" strokeWidth={3} /></View>
                  : <ChevronRight size={16} color="#CBD5E1" />
                }
              </Pressable>
            </MotiView>
          );
        })}

        {/* ── Method-specific inputs ── */}

        {method === 'upi' && (
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 300 }}
            style={s.inputSection}
          >
            <Text style={s.inputLabel}>UPI ID</Text>
            <View style={s.inputWrap}>
              <Smartphone size={16} color="#94A3B8" style={{ marginRight: 10 }} />
              <TextInput
                style={s.textInput}
                placeholder="yourname@upi"
                placeholderTextColor="#94A3B8"
                value={upiId}
                onChangeText={setUpiId}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>
          </MotiView>
        )}

        {method === 'card' && (
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 300 }}
            style={s.inputSection}
          >
            <Text style={s.inputLabel}>Card Number</Text>
            <View style={s.inputWrap}>
              <CreditCard size={16} color="#94A3B8" style={{ marginRight: 10 }} />
              <TextInput
                style={s.textInput}
                placeholder="1234 5678 9012 3456"
                placeholderTextColor="#94A3B8"
                value={cardNum}
                onChangeText={setCardNum}
                keyboardType="numeric"
                maxLength={19}
              />
            </View>

            <View style={s.row}>
              <View style={{ flex: 1 }}>
                <Text style={s.inputLabel}>Expiry</Text>
                <View style={s.inputWrap}>
                  <TextInput
                    style={s.textInput}
                    placeholder="MM / YY"
                    placeholderTextColor="#94A3B8"
                    value={expiry}
                    onChangeText={setExpiry}
                    keyboardType="numeric"
                    maxLength={5}
                  />
                </View>
              </View>
              <View style={{ width: 12 }} />
              <View style={{ flex: 1 }}>
                <Text style={s.inputLabel}>CVV</Text>
                <View style={s.inputWrap}>
                  <TextInput
                    style={s.textInput}
                    placeholder="•••"
                    placeholderTextColor="#94A3B8"
                    value={cvv}
                    onChangeText={setCvv}
                    keyboardType="numeric"
                    maxLength={3}
                    secureTextEntry
                  />
                </View>
              </View>
            </View>

            <Text style={s.inputLabel}>Cardholder Name</Text>
            <View style={s.inputWrap}>
              <TextInput
                style={s.textInput}
                placeholder="Name on card"
                placeholderTextColor="#94A3B8"
                value={cardName}
                onChangeText={setCardName}
                autoCapitalize="words"
              />
            </View>
          </MotiView>
        )}

        {method === 'net' && (
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 300 }}
            style={s.infoBox}
          >
            <Text style={s.infoText}>
              You will be redirected to your bank's secure portal to complete the payment.
            </Text>
          </MotiView>
        )}

        {method === 'cod' && (
          <MotiView
            from={{ opacity: 0, translateY: 8 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 300 }}
            style={s.infoBox}
          >
            <Text style={s.infoText}>
              Pay ₹{total} in cash when your package is delivered. A COD handling fee of ₹40 may apply.
            </Text>
          </MotiView>
        )}

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* ── Pay Button ── */}
      <View style={s.bottomBar}>
        <View style={s.secureRow}>
          <Shield size={13} color="#64748B" />
          <Text style={s.secureTxt}>100% Secure &amp; Encrypted</Text>
        </View>
        <Pressable
          style={({ pressed }) => [s.payBtn, pressed && { opacity: 0.9 }]}
          onPress={handlePay}
        >
          <Text style={s.payBtnTxt}>
            {method === 'cod' ? `Confirm COD — ₹${total}` : `Pay ₹${total}`}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const DARK  = '#052236';
const ACCENT = '#54F6D4';

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: DARK },

  // Header
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 16,
    backgroundColor: DARK,
  },
  iconBtn: { padding: 4 },
  headerTitle: {
    flex: 1, fontSize: 18, fontWeight: '700',
    color: '#FFFFFF', textAlign: 'center',
  },

  // Scroll
  scroll: { flex: 1, backgroundColor: '#F8FAFC' },
  scrollContent: { padding: 16, paddingBottom: 40 },

  // Order summary card
  summaryCard: {
    backgroundColor: '#FFFFFF', borderRadius: 16,
    padding: 20, marginBottom: 24,
    borderWidth: 1, borderColor: '#F1F5F9',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04, shadowRadius: 6, elevation: 2,
  },
  cardLabel: { fontSize: 13, fontWeight: '700', color: '#64748B', marginBottom: 14, textTransform: 'uppercase', letterSpacing: 0.5 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  summaryKey: { fontSize: 14, color: '#64748B', fontWeight: '500' },
  summaryVal: { fontSize: 14, color: '#1E293B', fontWeight: '600' },
  summaryDivider: { height: 1, backgroundColor: '#F1F5F9', marginVertical: 10 },
  totalRow: { marginBottom: 0, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#F1F5F9' },
  totalKey: { fontSize: 16, fontWeight: '800', color: DARK },
  totalVal: { fontSize: 20, fontWeight: '900', color: DARK },

  // Section head
  sectionHead: { fontSize: 15, fontWeight: '700', color: '#1E293B', marginBottom: 12 },

  // Method cards
  methodCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#FFFFFF', borderRadius: 14,
    padding: 14, marginBottom: 10,
    borderWidth: 1.5, borderColor: '#F1F5F9',
    gap: 14,
  },
  methodCardActive: { borderColor: ACCENT, backgroundColor: '#F0FFFB' },
  methodIconBox: {
    width: 42, height: 42, borderRadius: 11,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center', alignItems: 'center',
  },
  methodIconBoxActive: { backgroundColor: ACCENT },
  methodInfo: { flex: 1 },
  methodLabel: { fontSize: 14, fontWeight: '700', color: '#334155', marginBottom: 2 },
  methodLabelActive: { color: DARK },
  methodSub: { fontSize: 11, color: '#94A3B8', fontWeight: '500' },
  checkCircle: {
    width: 22, height: 22, borderRadius: 11,
    backgroundColor: ACCENT, justifyContent: 'center', alignItems: 'center',
  },

  // Inputs
  inputSection: { marginTop: 4, marginBottom: 12 },
  inputLabel: { fontSize: 11, fontWeight: '700', color: '#64748B', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6, marginTop: 14 },
  inputWrap: {
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1.5, borderColor: '#E2E8F0', borderRadius: 12,
    paddingHorizontal: 12, backgroundColor: '#FFFFFF',
  },
  textInput: { flex: 1, paddingVertical: 13, fontSize: 15, color: DARK },
  row: { flexDirection: 'row', marginTop: 0 },

  // Info boxes
  infoBox: {
    backgroundColor: '#EFF6FF', borderRadius: 12, padding: 14,
    borderWidth: 1, borderColor: '#BFDBFE', marginTop: 4,
  },
  infoText: { fontSize: 13, color: '#1D4ED8', lineHeight: 20, fontWeight: '500' },

  // Bottom bar
  bottomBar: {
    backgroundColor: '#FFFFFF', paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24,
    borderTopWidth: 1, borderTopColor: '#F1F5F9',
  },
  secureRow: { flexDirection: 'row', alignItems: 'center', gap: 6, justifyContent: 'center', marginBottom: 10 },
  secureTxt: { fontSize: 11, color: '#64748B', fontWeight: '600' },
  payBtn: {
    backgroundColor: ACCENT, borderRadius: 14, paddingVertical: 18,
    alignItems: 'center',
    shadowColor: ACCENT, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35, shadowRadius: 10, elevation: 6,
  },
  payBtnTxt: { fontSize: 16, fontWeight: '900', color: DARK },

  // Success
  successBg: { flex: 1 },
  successSafe: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 28, paddingHorizontal: 32 },
  successRing: {
    width: 110, height: 110, borderRadius: 55,
    backgroundColor: 'rgba(84,246,212,0.15)',
    borderWidth: 2, borderColor: ACCENT,
    justifyContent: 'center', alignItems: 'center',
  },
  successIcon: {
    width: 70, height: 70, borderRadius: 35,
    backgroundColor: ACCENT,
    justifyContent: 'center', alignItems: 'center',
  },
  successText: { alignItems: 'center' },
  successTitle: { fontSize: 26, fontWeight: '900', color: '#FFFFFF', marginBottom: 10 },
  successSub: { fontSize: 15, color: 'rgba(255,255,255,0.65)', textAlign: 'center', lineHeight: 22 },
});
