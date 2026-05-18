import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, Pressable,
  KeyboardAvoidingView, Platform, ScrollView, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MotiView } from 'moti';
import { useRouter } from 'expo-router';
import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react-native';
import { Ionicons } from '@expo/vector-icons';
import LottieWrapper from '@/components/LottieWrapper';

const { height } = Dimensions.get('window');
const HEADER_H = height * 0.40;

export default function SignupScreen() {
  const router = useRouter();
  const [name, setName]           = useState('');
  const [email, setEmail]         = useState('');
  const [password, setPassword]   = useState('');
  const [showPwd, setShowPwd]     = useState(false);
  const [confirm, setConfirm]     = useState('');
  const [showConf, setShowConf]   = useState(false);

  return (
    <View style={s.root}>

      {/* ── Teal header with headline ── */}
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

          <MotiView
            from={{ opacity: 0, translateY: 12 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 500, delay: 200 }}
            style={s.headerText}
          >
            <Text style={s.headerTitle}>
              Create Your Account{'\n'}
              <Text style={s.headerTitleBold}>and Start Shipping Today</Text>
            </Text>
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
          <MotiView
            from={{ opacity: 0, translateY: 16 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'timing', duration: 450 }}
          >
            {/* Section label + sign in link */}
            <View style={s.sectionRow}>
              <Text style={s.sectionLabel}>Sign up</Text>
              <Pressable onPress={() => router.push('/login')}>
                <Text style={s.sectionLink}>
                  Already have an account?{'  '}
                  <Text style={s.linkAccent}>Sign In</Text>
                </Text>
              </Pressable>
            </View>

            {/* Full Name */}
            <View style={s.inputWrap}>
              <User size={18} color="#94A3B8" style={s.inputIcon} />
              <TextInput
                style={s.input}
                placeholder="Full Name"
                placeholderTextColor="#94A3B8"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
              />
            </View>

            {/* Email */}
            <View style={s.inputWrap}>
              <Mail size={18} color="#94A3B8" style={s.inputIcon} />
              <TextInput
                style={s.input}
                placeholder="Email address"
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
                placeholder="Password"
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

            {/* Confirm Password */}
            <View style={s.inputWrap}>
              <Lock size={18} color="#94A3B8" style={s.inputIcon} />
              <TextInput
                style={s.input}
                placeholder="Confirm Password"
                placeholderTextColor="#94A3B8"
                value={confirm}
                onChangeText={setConfirm}
                secureTextEntry={!showConf}
              />
              <Pressable onPress={() => setShowConf(v => !v)} style={s.eyeBtn}>
                {showConf
                  ? <Eye size={18} color="#94A3B8" />
                  : <EyeOff size={18} color="#94A3B8" />}
              </Pressable>
            </View>

            {/* Forgot Password */}
            <Pressable style={s.forgotRow}>
              <Text style={s.forgotTxt}>Forgot Password?</Text>
            </Pressable>

            {/* Create Account CTA */}
            <Pressable
              style={({ pressed }) => [s.btnPrimary, pressed && { opacity: 0.88 }]}
              onPress={() => router.replace('/(tabs)')}
            >
              <Text style={s.btnPrimaryTxt}>Create Account</Text>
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

  // Header
  header: { height: HEADER_H },
  headerInner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 12,
    gap: 14,
  },
  lottieWrap: {
    width: 110, height: 110,
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderRadius: 55,
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  lottie: { width: 85, height: 85 },
  headerText: { alignItems: 'center', paddingHorizontal: 24 },
  headerTitle: {
    fontSize: 18, fontWeight: '400',
    color: 'rgba(5,34,54,0.75)',
    textAlign: 'center', lineHeight: 26,
  },
  headerTitleBold: {
    fontWeight: '800', color: DARK,
  },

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

  forgotRow: { alignItems: 'flex-end', marginBottom: 20, marginTop: -6 },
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
