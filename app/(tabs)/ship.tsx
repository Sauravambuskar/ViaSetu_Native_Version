import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Pressable, TextInput,
} from 'react-native';
import {
  ArrowLeft, Box, Check, Truck, Zap, Star, Clock, Package, MapPin,
  ChevronRight, Info, Shield, User,
} from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { useRouter } from 'expo-router';

// ─── Step metadata ───────────────────────────────────────────────────────────
const STEPS = [
  { id: 1, label: 'Service Type',    icon: Zap },
  { id: 2, label: 'Addresses',       icon: MapPin },
  { id: 3, label: 'Package Details', icon: Box },
  { id: 4, label: 'Select Courier',  icon: Truck },
  { id: 5, label: 'Contact Details', icon: User },
  { id: 6, label: 'Disclaimer',      icon: Shield },
];

const servicesData = [
  { id: 'standard', label: 'Standard Delivery', desc: 'Economical delivery within 3-5 days', Icon: Package, color: '#3B82F6' },
  { id: 'express',  label: 'Express Delivery',  desc: 'Faster delivery within 1-2 days',   Icon: Zap, color: '#54F6D4' },
  { id: 'heavy',    label: 'Heavy/Bulk',        desc: 'For packages above 20kg',           Icon: Truck, color: '#F59E0B' },
];

const couriersData = [
  { id: 'bluedart', name: 'BlueDart Express',  rating: '4.8', reviews: '2.1k', price: '₹540', time: 'Delivery in 2 Days',    badge: 'BEST VALUE', badgeColor: '#EF4444' },
  { id: 'national', name: 'National Courier',  rating: '4.5', reviews: '1.5k', price: '₹680', time: 'Delivery Tomorrow',    badge: 'FASTEST',    badgeColor: '#F59E0B' },
  { id: 'ecom',     name: 'Ecom Express',       rating: '4.2', reviews: '850',  price: '₹420', time: 'Delivery in 4–5 Days', badge: null,         badgeColor: '' },
];

const NEXT_LABELS = [
  'Continue to Addresses',
  'Continue to Package Details',
  'Continue to Select Courier',
  'Continue to Contact Details',
  'Continue to Disclaimer',
  'Confirm & Pay',
];

// ─── Step 1 – Service Type ────────────────────────────────────────────────────
function StepServiceType({ selected, onSelect }: { selected: string | null; onSelect: (v: string) => void }) {
  return (
    <MotiView from={{ opacity: 0, translateY: 10 }} animate={{ opacity: 1, translateY: 0 }} transition={{ type: 'timing', duration: 350 }}>
      <Text style={s.sectionTitle}>Select Service Type</Text>
      <Text style={s.sectionSub}>Choose the shipping speed that fits your needs</Text>
      {servicesData.map(({ id, label, desc, Icon, color }) => {
        const active = selected === id;
        return (
          <Pressable key={id} onPress={() => onSelect(id)} style={[s.serviceCard, active && s.serviceCardActive]}>
            <View style={[s.serviceIconBox, { backgroundColor: active ? color : '#F1F5F9' }]}>
              <Icon size={22} color={active ? '#052236' : '#64748B'} />
            </View>
            <View style={s.serviceInfo}>
              <Text style={[s.serviceLabel, active && s.serviceLabelActive]}>{label}</Text>
              <Text style={s.serviceDesc}>{desc}</Text>
            </View>
            {active && (
              <View style={s.serviceCheck}>
                <Check size={14} color="#052236" strokeWidth={3} />
              </View>
            )}
          </Pressable>
        );
      })}
    </MotiView>
  );
}

// ─── Step 2 – Addresses ───────────────────────────────────────────────────────
function StepAddresses() {
  return (
    <MotiView from={{ opacity: 0, translateY: 10 }} animate={{ opacity: 1, translateY: 0 }} transition={{ type: 'timing', duration: 350 }}>
      <Text style={s.sectionTitle}>Pincode Information</Text>
      <Text style={s.sectionSub}>Enter pickup and delivery pincodes</Text>
      
      <View style={s.inputContainer}>
        <Text style={s.inputLabel}>Pickup Pincode</Text>
        <View style={s.inputRow}>
          <MapPin size={18} color="#64748B" style={s.inputIcon} />
          <TextInput style={s.textInput} placeholder="e.g. 110001" keyboardType="numeric" maxLength={6} placeholderTextColor="#94A3B8" />
        </View>
      </View>

      <View style={s.inputContainer}>
        <Text style={s.inputLabel}>Delivery Pincode</Text>
        <View style={s.inputRow}>
          <MapPin size={18} color="#EF4444" style={s.inputIcon} />
          <TextInput style={s.textInput} placeholder="e.g. 400001" keyboardType="numeric" maxLength={6} placeholderTextColor="#94A3B8" />
        </View>
      </View>

      <View style={s.addressButtons}>
        <Pressable style={s.outlineBtn}>
          <Box size={20} color="#334155" style={{marginRight: 12}} />
          <Text style={s.outlineBtnText}>Add Pickup Address</Text>
        </Pressable>
        <Pressable style={s.outlineBtn}>
          <MapPin size={20} color="#334155" style={{marginRight: 12}} />
          <Text style={s.outlineBtnText}>Add Delivery Address</Text>
        </Pressable>
      </View>
    </MotiView>
  );
}

// ─── Step 3 – Package Details ─────────────────────────────────────────────────
function StepPackageDetails() {
  const [pkgType, setPkgType] = useState('Box');
  const types = ['Box', 'Envelope', 'Tube', 'Pallet'];
  return (
    <MotiView from={{ opacity: 0, translateY: 10 }} animate={{ opacity: 1, translateY: 0 }} transition={{ type: 'timing', duration: 350 }}>
      <Text style={s.sectionTitle}>Package Type</Text>
      <View style={s.chipRow}>
        {types.map(t => (
          <Pressable key={t} onPress={() => setPkgType(t)} style={[s.chip, pkgType === t && s.chipActive]}>
            <Text style={[s.chipText, pkgType === t && s.chipTextActive]}>{t}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={[s.sectionTitle, { marginTop: 24 }]}>Weight & Dimensions</Text>
      <View style={s.row}>
        <View style={s.half}>
          <Text style={s.inputLabel}>Weight (kg)</Text>
          <TextInput style={s.miniInput} placeholder="0.5" keyboardType="decimal-pad" placeholderTextColor="#94A3B8" />
        </View>
        <View style={s.half}>
          <Text style={s.inputLabel}>Length (cm)</Text>
          <TextInput style={s.miniInput} placeholder="30" keyboardType="decimal-pad" placeholderTextColor="#94A3B8" />
        </View>
      </View>
      <View style={[s.row, { marginTop: 12 }]}>
        <View style={s.half}>
          <Text style={s.inputLabel}>Width (cm)</Text>
          <TextInput style={s.miniInput} placeholder="20" keyboardType="decimal-pad" placeholderTextColor="#94A3B8" />
        </View>
        <View style={s.half}>
          <Text style={s.inputLabel}>Height (cm)</Text>
          <TextInput style={s.miniInput} placeholder="15" keyboardType="decimal-pad" placeholderTextColor="#94A3B8" />
        </View>
      </View>

      <Text style={[s.sectionTitle, { marginTop: 24 }]}>Category</Text>
      <Pressable style={s.selectInput}>
        <Text style={s.selectInputText}>Select Package Category</Text>
        <ChevronRight size={18} color="#64748B" />
      </Pressable>
    </MotiView>
  );
}

// ─── Step 4 – Select Courier ──────────────────────────────────────────────────
function StepSelectCourier({ selected, onSelect }: { selected: string; onSelect: (v: string) => void }) {
  return (
    <MotiView from={{ opacity: 0, translateY: 10 }} animate={{ opacity: 1, translateY: 0 }} transition={{ type: 'timing', duration: 350 }}>
      <Text style={s.sectionTitle}>Available Partners</Text>
      <Text style={s.sectionSub}>Pick the best courier for your destination</Text>
      {couriersData.map(({ id, name, rating, reviews, price, time, badge, badgeColor }) => {
        const active = selected === id;
        return (
          <Pressable key={id} onPress={() => onSelect(id)} style={[s.courierCard, active && s.courierCardActive]}>
            {badge && (
              <View style={[s.badge, { backgroundColor: badgeColor }]}>
                <Text style={s.badgeText}>{badge}</Text>
              </View>
            )}
            <View style={s.courierRow}>
              <View style={s.courierLogo}>
                <Package size={22} color="#64748B" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.courierName}>{name}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Star size={11} color="#F59E0B" fill="#F59E0B" />
                  <Text style={s.ratingText}>{rating}</Text>
                  <Text style={s.reviewsText}>({reviews})</Text>
                </View>
              </View>
              <Text style={s.priceText}>{price}</Text>
            </View>
            <View style={s.courierBottom}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Clock size={13} color="#64748B" />
                <Text style={s.deliveryText}>{time}</Text>
              </View>
              <View style={[s.selectBtn, active && s.selectBtnActive]}>
                <Text style={[s.selectBtnTxt, active && { color: '#052236' }]}>
                  {active ? 'SELECTED' : 'SELECT'}
                </Text>
              </View>
            </View>
          </Pressable>
        );
      })}
    </MotiView>
  );
}

// ─── Step 5 – Contact Details ─────────────────────────────────────────────────
function StepContactDetails() {
  return (
    <MotiView from={{ opacity: 0, translateY: 10 }} animate={{ opacity: 1, translateY: 0 }} transition={{ type: 'timing', duration: 350 }}>
      <Text style={s.sectionTitle}>Sender Details</Text>
      <View style={s.formGroup}>
        <Text style={s.inputLabel}>Full Name</Text>
        <TextInput style={s.miniInput} placeholder="John Doe" placeholderTextColor="#94A3B8" />
      </View>
      <View style={s.formGroup}>
        <Text style={s.inputLabel}>Mobile Number</Text>
        <TextInput style={s.miniInput} placeholder="+91 9876543210" keyboardType="phone-pad" placeholderTextColor="#94A3B8" />
      </View>

      <Text style={[s.sectionTitle, { marginTop: 24 }]}>Receiver Details</Text>
      <View style={s.formGroup}>
        <Text style={s.inputLabel}>Full Name</Text>
        <TextInput style={s.miniInput} placeholder="Jane Smith" placeholderTextColor="#94A3B8" />
      </View>
      <View style={s.formGroup}>
        <Text style={s.inputLabel}>Mobile Number</Text>
        <TextInput style={s.miniInput} placeholder="+91 9876543210" keyboardType="phone-pad" placeholderTextColor="#94A3B8" />
      </View>
      <View style={s.formGroup}>
        <Text style={s.inputLabel}>Address Line 1</Text>
        <TextInput style={s.miniInput} placeholder="House No, Building" placeholderTextColor="#94A3B8" />
      </View>
    </MotiView>
  );
}

// ─── Step 6 – Disclaimer ──────────────────────────────────────────────────────
function StepDisclaimer() {
  const [agreed, setAgreed] = useState(false);
  return (
    <MotiView from={{ opacity: 0, translateY: 10 }} animate={{ opacity: 1, translateY: 0 }} transition={{ type: 'timing', duration: 350 }}>
      <Text style={s.sectionTitle}>Terms & Disclaimer</Text>
      <Text style={s.sectionSub}>Please review carefully before submitting</Text>
      
      <View style={s.disclaimerBox}>
        <Info size={20} color="#3B82F6" style={{marginBottom: 12}} />
        <Text style={s.disclaimerText}>
          1. Declarations: All package contents must be accurately declared. Misdeclaration may lead to penalties.{"\n\n"}
          2. Restricted Items: Prohibited items like hazardous materials, liquids, or perishables are not allowed.{"\n\n"}
          3. Insurance: Standard liability applies. For high-value items, please opt for additional insurance.{"\n\n"}
          4. Delays: Delivery times are estimates. Vias Setu is not liable for carrier-side delays.
        </Text>
      </View>

      <Pressable onPress={() => setAgreed(!agreed)} style={s.agreeRow}>
        <View style={[s.checkbox, agreed && s.checkboxActive]}>
          {agreed && <Check size={14} color="#052236" strokeWidth={3} />}
        </View>
        <Text style={s.agreeLabel}>I agree to the Terms of Service and Privacy Policy</Text>
      </Pressable>
    </MotiView>
  );
}

// ─── Main screen ──────────────────────────────────────────────────────────────
export default function CreateShipment() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string | null>('standard');
  const [selectedCourier, setSelectedCourier] = useState('bluedart');

  const progress = Math.round((currentStep / 6) * 100);

  const goNext = () => {
    if (currentStep < 6) setCurrentStep(c => c + 1);
    else {
      const courier = couriersData.find(c => c.id === selectedCourier);
      const service = servicesData.find(s => s.id === selectedService);
      const total = courier?.price.replace('₹', '') ?? '540';
      router.push(`/payment?courier=${encodeURIComponent(courier?.name ?? '')}&service=${encodeURIComponent(service?.label ?? '')}&total=${total}`);
    }
  };

  const goBack = () => {
    if (currentStep > 1) setCurrentStep(c => c - 1);
    else router.back();
  };

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      {/* ── Header ── */}
      <View style={s.header}>
        <Pressable onPress={goBack} style={s.iconBtn}>
          <ArrowLeft size={24} color="#FFFFFF" />
        </Pressable>
        <Text style={s.headerTitle}>Send a Package</Text>
        <View style={{ width: 32 }} />
      </View>

      {/* ── Stepper ── */}
      <View style={s.stepperContainer}>
        {/* Step name + percent */}
        <View style={s.progressHeader}>
          <View>
            <Text style={s.stepCount}>Step {currentStep} of 6</Text>
            <Text style={s.stepName}>{STEPS[currentStep - 1].label}</Text>
          </View>
          <Text style={s.percentInfo}>{progress}%</Text>
        </View>

        {/* Thin progress bar */}
        <View style={s.progressBg}>
          <MotiView
            animate={{ width: `${progress}%` }}
            transition={{ type: 'timing', duration: 400 }}
            style={s.progressFill}
          />
        </View>

        {/* Icon circles */}
        <View style={s.stepsRow}>
          {STEPS.map(({ id, icon: Icon }, idx) => {
            const isDone   = id < currentStep;
            const isActive = id === currentStep;
            return (
              <React.Fragment key={id}>
                <View style={[s.circle, isDone && s.circleDone, isActive && s.circleActive]}>
                  {isDone
                    ? <Check size={12} color="#052236" strokeWidth={3} />
                    : <Icon size={13} color={isActive ? '#052236' : 'rgba(255,255,255,0.35)'} strokeWidth={isActive ? 2 : 1.5} />
                  }
                </View>
                {idx < STEPS.length - 1 && (
                  <View style={[s.stepLine, isDone && s.stepLineDone]} />
                )}
              </React.Fragment>
            );
          })}
        </View>
      </View>

      {/* ── Step Content ── */}
      <ScrollView
        style={s.contentScroll}
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {currentStep === 1 && <StepServiceType selected={selectedService} onSelect={setSelectedService} />}
        {currentStep === 2 && <StepAddresses />}
        {currentStep === 3 && <StepPackageDetails />}
        {currentStep === 4 && <StepSelectCourier selected={selectedCourier} onSelect={setSelectedCourier} />}
        {currentStep === 5 && <StepContactDetails />}
        {currentStep === 6 && <StepDisclaimer />}
      </ScrollView>

      {/* ── Bottom Bar ── */}
      <View style={s.bottomBar}>
        <Pressable style={s.backBtn} onPress={goBack}>
          <ArrowLeft size={17} color={DARK} />
          <Text style={s.backBtnTxt}>Go Back</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [s.primaryBtn, pressed && { opacity: 0.9 }]}
          onPress={goNext}
        >
          <Text style={s.primaryBtnTxt}>{NEXT_LABELS[currentStep - 1]}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const DARK = '#052236';
const ACCENT = '#54F6D4';
const CARD_DARK = '#0A2E44';

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: DARK },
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
  
  // Stepper
  stepperContainer: {
    backgroundColor: DARK,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  progressHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
    marginBottom: 10,
  },
  stepCount: { fontSize: 10, fontWeight: '600', color: 'rgba(255,255,255,0.45)', marginBottom: 2 },
  stepName:  { fontSize: 15, fontWeight: '800', color: '#FFFFFF' },
  percentInfo: { fontSize: 11, fontWeight: '700', color: ACCENT, paddingTop: 2 },
  progressBg: {
    height: 3, backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 2, marginBottom: 14, overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: ACCENT },
  stepsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circle: {
    width: 30, height: 30, borderRadius: 15,
    backgroundColor: '#0D2B3E',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleActive: {
    backgroundColor: ACCENT,
    borderColor: ACCENT,
  },
  circleDone: { backgroundColor: ACCENT, borderColor: ACCENT },
  stepLine: {
    flex: 1,
    height: 1.5,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  stepLineDone: { backgroundColor: ACCENT },

  // Content
  contentScroll: { flex: 1, backgroundColor: '#FFFFFF' },
  content: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 20,
    paddingBottom: 110,
    flexGrow: 1,
  },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: DARK, marginBottom: 4 },
  sectionSub: { fontSize: 13, color: '#64748B', marginBottom: 24 },

  // Service Cards
  serviceCard: {
    flexDirection: 'row', alignItems: 'center',
    padding: 16, borderRadius: 16, borderWidth: 1.5,
    borderColor: '#F1F5F9', backgroundColor: '#FFFFFF',
    marginBottom: 12,
  },
  serviceCardActive: { borderColor: ACCENT, backgroundColor: '#F0FFFB' },
  serviceIconBox: {
    width: 48, height: 48, borderRadius: 12,
    justifyContent: 'center', alignItems: 'center', marginRight: 16,
  },
  serviceInfo: { flex: 1 },
  serviceLabel: { fontSize: 15, fontWeight: '700', color: '#334155' },
  serviceLabelActive: { color: DARK },
  serviceDesc: { fontSize: 12, color: '#64748B', marginTop: 2 },
  serviceCheck: {
    width: 24, height: 24, borderRadius: 12,
    backgroundColor: ACCENT, justifyContent: 'center', alignItems: 'center',
  },

  // Form elements
  inputContainer: { marginBottom: 20 },
  inputLabel: {
    fontSize: 12, fontWeight: '700', color: '#64748B',
    marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5,
  },
  inputRow: {
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1.5, borderColor: '#E2E8F0',
    borderRadius: 12, paddingHorizontal: 12,
    backgroundColor: '#F8FAFC',
  },
  inputIcon: { marginRight: 10 },
  textInput: { flex: 1, paddingVertical: 14, fontSize: 15, color: DARK },
  addressButtons: { marginTop: 8, gap: 12 },
  outlineBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    borderWidth: 1.5, borderColor: DARK, borderRadius: 12,
    paddingVertical: 14,
  },
  outlineBtnText: { fontSize: 15, fontWeight: '700', color: DARK },
  
  miniInput: {
    borderWidth: 1.5, borderColor: '#E2E8F0', borderRadius: 12,
    paddingHorizontal: 12, paddingVertical: 12, fontSize: 15,
    backgroundColor: '#F8FAFC', color: DARK,
  },
  row: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
  chipRow: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  chip: {
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
    borderWidth: 1.5, borderColor: '#E2E8F0', backgroundColor: '#FFFFFF',
  },
  chipActive: { borderColor: ACCENT, backgroundColor: '#F0FFFB' },
  chipText: { fontSize: 13, fontWeight: '700', color: '#64748B' },
  chipTextActive: { color: DARK },
  selectInput: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    borderWidth: 1.5, borderColor: '#E2E8F0', borderRadius: 12,
    padding: 16, backgroundColor: '#F8FAFC',
  },
  selectInputText: { fontSize: 15, color: '#64748B', fontWeight: '500' },
  formGroup: { marginBottom: 16 },

  // Courier Cards
  courierCard: {
    borderRadius: 16, padding: 16, marginBottom: 16,
    backgroundColor: '#FFFFFF', borderWidth: 1.5, borderColor: '#F1F5F9',
    position: 'relative', shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 2,
  },
  courierCardActive: { borderColor: ACCENT, borderWidth: 2 },
  badge: {
    position: 'absolute', top: -10, left: 16,
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, zIndex: 10,
  },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: '800' },
  courierRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  courierLogo: {
    width: 44, height: 44, borderRadius: 12,
    backgroundColor: '#F8FAFC', justifyContent: 'center', alignItems: 'center', marginRight: 16,
  },
  courierName: { fontSize: 16, fontWeight: '800', color: DARK, marginBottom: 2 },
  ratingText: { fontSize: 13, fontWeight: '700', color: DARK },
  reviewsText: { fontSize: 12, color: '#94A3B8' },
  priceText: { fontSize: 20, fontWeight: '900', color: DARK },
  courierBottom: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingTop: 12, borderTopWidth: 1, borderTopColor: '#F1F5F9',
  },
  deliveryText: { fontSize: 13, fontWeight: '600', color: '#64748B' },
  selectBtn: {
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
    backgroundColor: '#F1F5F9',
  },
  selectBtnActive: { backgroundColor: ACCENT },
  selectBtnTxt: { fontSize: 12, fontWeight: '800', color: '#64748B' },

  // Disclaimer
  disclaimerBox: {
    backgroundColor: '#F0F9FF', borderRadius: 16, padding: 16,
    borderWidth: 1, borderColor: '#BAE6FD', marginBottom: 24,
  },
  disclaimerText: { fontSize: 13, color: '#0369A1', lineHeight: 20, fontWeight: '500' },
  agreeRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  checkbox: {
    width: 24, height: 24, borderRadius: 6, borderWidth: 2,
    borderColor: '#CBD5E1', justifyContent: 'center', alignItems: 'center',
  },
  checkboxActive: { backgroundColor: ACCENT, borderColor: ACCENT },
  agreeLabel: { fontSize: 14, color: DARK, fontWeight: '600', flex: 1 },

  // Bottom Bar
  bottomBar: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: 20, paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1, borderTopColor: '#F1F5F9',
  },
  backBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 16, paddingVertical: 14,
    borderRadius: 12, borderWidth: 1.5, borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  backBtnTxt: { fontSize: 14, fontWeight: '700', color: DARK },
  primaryBtn: {
    flex: 1,
    backgroundColor: ACCENT, borderRadius: 12,
    paddingVertical: 16, alignItems: 'center',
    shadowColor: ACCENT, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 10, elevation: 5,
  },
  primaryBtnTxt: { fontSize: 15, fontWeight: '800', color: DARK },
});
