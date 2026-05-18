import React from 'react';
import {
  View, Text, StyleSheet, Pressable, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { useRouter } from 'expo-router';
import { Truck, ArrowRight } from 'lucide-react-native';
import LottieWrapper from '@/components/LottieWrapper';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={['#54F6D4', '#22C9AC', '#0D9E86', '#052236']}
      locations={[0, 0.35, 0.65, 1]}
      style={s.gradient}
    >
      <SafeAreaView style={s.safe} edges={['top', 'bottom']}>

        {/* ── Brand ── */}
        <MotiView
          from={{ opacity: 0, translateY: -20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 600 }}
          style={s.brand}
        >
          <View style={s.brandIcon}>
            <Truck size={26} color="#052236" />
          </View>
          <Text style={s.brandName}>VIA SETU</Text>
        </MotiView>

        {/* ── Illustration card ── */}
        <MotiView
          from={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 16, delay: 150 }}
          style={s.illustrationCard}
        >
          {/* Decorative circles */}
          <View style={s.circleOuter}>
            <View style={s.circleInner} />
          </View>

          <LottieWrapper
            source={require('../assets/animations/truck.json')}
            autoPlay
            loop
            style={s.lottie}
          />

          {/* Floating labels */}
          <View style={[s.floatBadge, s.badgeTopLeft]}>
            <Text style={s.badgeText}>🚚 Fast Delivery</Text>
          </View>
          <View style={[s.floatBadge, s.badgeBottomRight]}>
            <Text style={s.badgeText}>📦 Live Tracking</Text>
          </View>
        </MotiView>

        {/* ── Headline ── */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 600, delay: 300 }}
          style={s.headlineBlock}
        >
          <Text style={s.headline}>
            Simplify Your{'\n'}
            <Text style={s.headlineBold}>Shipping Journey</Text>
          </Text>
          <Text style={s.subtext}>
            Send packages across India — fast, safe, and affordable.
          </Text>
        </MotiView>

        {/* ── CTAs ── */}
        <MotiView
          from={{ opacity: 0, translateY: 30 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 600, delay: 450 }}
          style={s.ctaBlock}
        >
          <Pressable
            style={({ pressed }) => [s.btnPrimary, pressed && { opacity: 0.9 }]}
            onPress={() => router.push('/signup')}
          >
            <Text style={s.btnPrimaryTxt}>Get Started</Text>
            <ArrowRight size={18} color="#052236" style={{ marginLeft: 8 }} />
          </Pressable>

          <Pressable
            style={({ pressed }) => [s.btnSecondary, pressed && { opacity: 0.7 }]}
            onPress={() => router.push('/login')}
          >
            <Text style={s.btnSecondaryTxt}>
              Already have an account?{'  '}
              <Text style={s.btnLink}>Log In</Text>
            </Text>
          </Pressable>
        </MotiView>

      </SafeAreaView>
    </LinearGradient>
  );
}

const s = StyleSheet.create({
  gradient: { flex: 1 },
  safe: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 24,
  },

  // Brand
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    alignSelf: 'flex-start',
  },
  brandIcon: {
    width: 42, height: 42, borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center', alignItems: 'center',
  },
  brandName: {
    fontSize: 22, fontWeight: '900',
    color: '#052236', letterSpacing: 2,
  },

  // Illustration
  illustrationCard: {
    width: width * 0.72,
    height: width * 0.72,
    borderRadius: width * 0.36,
    backgroundColor: 'rgba(255,255,255,0.18)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.35)',
    overflow: 'visible',
  },
  circleOuter: {
    position: 'absolute',
    width: width * 0.6,
    height: width * 0.6,
    borderRadius: width * 0.3,
    backgroundColor: 'rgba(255,255,255,0.12)',
    justifyContent: 'center', alignItems: 'center',
  },
  circleInner: {
    width: width * 0.44,
    height: width * 0.44,
    borderRadius: width * 0.22,
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  lottie: { width: width * 0.46, height: width * 0.46 },

  // Floating badges
  floatBadge: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  badgeTopLeft:    { top: 10, left: -10 },
  badgeBottomRight:{ bottom: 10, right: -10 },
  badgeText: { fontSize: 11, fontWeight: '700', color: '#052236' },

  // Headline
  headlineBlock: { alignItems: 'center', paddingHorizontal: 8 },
  headline: {
    fontSize: 30, fontWeight: '400',
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center', lineHeight: 40,
    marginBottom: 12,
  },
  headlineBold: {
    fontWeight: '900', color: '#FFFFFF',
  },
  subtext: {
    fontSize: 14, color: 'rgba(255,255,255,0.7)',
    textAlign: 'center', lineHeight: 21,
  },

  // CTAs
  ctaBlock: { width: '100%', gap: 14 },
  btnPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 8,
  },
  btnPrimaryTxt: {
    fontSize: 16, fontWeight: '800', color: '#052236',
  },
  btnSecondary: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  btnSecondaryTxt: {
    fontSize: 14, color: 'rgba(255,255,255,0.75)', fontWeight: '500',
  },
  btnLink: {
    color: '#FFFFFF', fontWeight: '800',
    textDecorationLine: 'underline',
  },
});
