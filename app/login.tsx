import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, Pressable,
  KeyboardAvoidingView, Platform, ScrollView, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { useRouter } from 'expo-router';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react-native';
import { Ionicons } from '@expo/vector-icons';
import LottieWrapper from '@/components/LottieWrapper';

const { width, height } = Dimensions.get('window');
const HEADER_H = height * 0.36;

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd]   = useState(false);
  const [remember, setRemember] = useState(false);

  return (
    <View style={s.root}>

      {/* ── Teal header ── */}
      <LinearGradient
        colors={['#54F6D4', '#1BB8A0', '#0D8A78']}
        style={s.header}
      >
        <SafeAreaView edges={['top']} style={s.headerInner}>
          <MotiView
            from={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', damping: 16 }}
            style={s.lottieWrap}
          >
            <LottieWrapper
              source={require('../assets/animations/truck.json')}
              autoPlay
              loop
              style={s.lottie}
            />
          </MotiView>
        </SafeAreaView>
      </LinearGradient>

      {/* ── White form sheet ── */}
      <KeyboardAvoidingView
        style={s.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={s.sheet}
          contentContainerStyle={s.sheetContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Headline */}
          <MotiView
            from={{ opacity: 0, translateY: 16 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 450 }}
          >
            <Text style={s.headline}>
              Log in to manage your{'\n'}
              <Text style={s.headlineAccent}>shipments and orders.</Text>
            </Text>
          </MotiView>

          {/* Section label + sign up link */}
          <MotiView
            from={{ opacity: 0, translateY: 16 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 450, delay: 80 }}
          >
            <View style={s.sectionRow}>
              <Text style={s.sectionLabel}>Login</Text>
              <Pressable onPress={() => router.push('/signup')}>
                <Text style={s.sectionLink}>
                  Don't have an account?{'  '}
                  <Text style={s.linkAccent}>Sign Up</Text>
                </Text>
              </Pressable>
            </View>

            {/* Email */}
            <View style={s.inputWrap}>
              <Mail size={18} color="#94A3B8" style={s.inputIcon} />
              <TextInput
                style={s.input}
                placeholder="Enter your email address"
                placeholderTextColor="#94A3B8"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Password */}
            <View style={s.inputWrap}>
              <Lock size={18} color="#94A3B8" style={s.inputIcon} />
              <TextInput
                style={s.input}
                placeholder="Enter your password"
                placeholderTextColor="#94A3B8"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPwd}
              />
              <Pressable onPress={() => setShowPwd(v => !v)} style={s.eyeBtn}>
                {showPwd
                  ? <Eye size={18} color="#94A3B8" />
                  : <EyeOff size={18} color="#94A3B8" />}
              </Pressable>
            </View>

            {/* Remember + Forgot */}
            <View style={s.rememberRow}>
              <Pressable style={s.rememberLeft} onPress={() => setRemember(v => !v)}>
                <View style={[s.checkbox, remember && s.checkboxOn]}>
                  {remember && <Text style={s.checkmark}>✓</Text>}
                </View>
                <Text style={s.rememberTxt}>Remember me</Text>
              </Pressable>
              <Pressable>
                <Text style={s.forgotTxt}>Forgot Password?</Text>
              </Pressable>
            </View>

            {/* Login CTA */}
            <Pressable
              style={({ pressed }) => [s.btnPrimary, pressed && { opacity: 0.88 }]}
              onPress={() => router.replace('/(tabs)')}
            >
              <Text style={s.btnPrimaryTxt}>Continue</Text>
            </Pressable>

            {/* Divider */}
            <View style={s.divider}>
              <View style={s.dividerLine} />
              <Text style={s.dividerTxt}>Or Continue With</Text>
              <View style={s.dividerLine} />
            </View>

            {/* Social buttons */}
            <View style={s.socialRow}>
              <Pressable style={[s.socialBtn, s.socialBtnDark]}>
                <Ionicons name="logo-apple" size={20} color="#FFFFFF" />
                <Text style={s.socialTxtLight}>Apple</Text>
              </Pressable>
              <Pressable style={[s.socialBtn, s.socialBtnLight]}>
                <Ionicons name="logo-google" size={20} color="#EA4335" />
                <Text style={s.socialTxtDark}>Google</Text>
              </Pressable>
            </View>
          </MotiView>
        </ScrollView>
      </KeyboardAvoidingView>

    </View>
  );
}

const ACCENT = '#54F6D4';
const DARK   = '#052236';

const s = StyleSheet.create({
  root:  { flex: 1, backgroundColor: '#FFFFFF' },
  flex:  { flex: 1 },
  header: { height: HEADER_H },
  headerInner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lottieWrap: {
    width: 140, height: 140,
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderRadius: 70,
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  lottie: { width: 110, height: 110 },

  // Sheet
  sheet: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -28,
  },
  sheetContent: {
    padding: 28,
    paddingBottom: 40,
  },

  // Headline
  headline: {
    fontSize: 22, fontWeight: '500',
    color: '#475569', lineHeight: 32,
    marginBottom: 28,
  },
  headlineAccent: {
    fontWeight: '800', color: DARK,
  },

  // Section row
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 20, fontWeight: '800', color: DARK,
  },
  sectionLink: {
    fontSize: 12, color: '#64748B',
  },
  linkAccent: {
    color: '#0D9E86', fontWeight: '700',
  },

  // Inputs
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 52,
    marginBottom: 14,
    backgroundColor: '#FAFCFE',
  },
  inputIcon: { marginRight: 10 },
  input: {
    flex: 1,
    fontSize: 15,
    color: DARK,
    height: '100%',
  },
  eyeBtn: { padding: 4 },

  // Remember + Forgot
  rememberRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },
  rememberLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  checkbox: {
    width: 20, height: 20, borderRadius: 5,
    borderWidth: 1.5, borderColor: '#CBD5E1',
    justifyContent: 'center', alignItems: 'center',
  },
  checkboxOn: { backgroundColor: ACCENT, borderColor: ACCENT },
  checkmark: { fontSize: 12, color: DARK, fontWeight: '800' },
  rememberTxt: { fontSize: 13, color: '#64748B', fontWeight: '500' },
  forgotTxt: { fontSize: 13, color: '#0D9E86', fontWeight: '600' },

  // Primary CTA
  btnPrimary: {
    backgroundColor: DARK,
    borderRadius: 12,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  btnPrimaryTxt: {
    color: ACCENT, fontSize: 16, fontWeight: '800',
  },

  // Divider
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
  dividerLine: {
    flex: 1, height: 1, backgroundColor: '#E2E8F0',
  },
  dividerTxt: {
    fontSize: 12, fontWeight: '600', color: '#94A3B8',
  },

  // Social
  socialRow: {
    flexDirection: 'row',
    gap: 14,
  },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 50,
    borderRadius: 12,
  },
  socialBtnDark: { backgroundColor: '#1C1C1E' },
  socialBtnLight: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  socialTxtLight: { fontSize: 14, fontWeight: '700', color: '#FFFFFF' },
  socialTxtDark:  { fontSize: 14, fontWeight: '700', color: '#1C1C1E' },
});
