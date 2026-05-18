import React, { useEffect, useState } from 'react';
import { Platform, StyleSheet } from 'react-native';

interface LottieWrapperProps {
  source: any;
  style?: any;
  autoPlay?: boolean;
  loop?: boolean;
}

// ─── WEB: Use @lottiefiles/dotlottie-react (WASM-based, more feature-complete) ─
function LottieWeb({ source, style, autoPlay = true, loop = true }: LottieWrapperProps) {
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [DotLottieReact, setDotLottieReact] = useState<any>(null);

  const flatStyle = StyleSheet.flatten(style) ?? {};
  const width = (flatStyle as any).width ?? 130;
  const height = (flatStyle as any).height ?? 130;

  // Convert the imported JSON object to a Blob URL so DotLottieReact can fetch it
  useEffect(() => {
    const json = typeof source === 'string' ? source : JSON.stringify(source);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    setBlobUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [source]);

  // Lazy-load the WASM player only on web to avoid SSR/bundle issues
  useEffect(() => {
    import('@lottiefiles/dotlottie-react').then((mod) => {
      setDotLottieReact(() => mod.DotLottieReact);
    });
  }, []);

  if (!blobUrl || !DotLottieReact) {
    return <div style={{ width, height }} />;
  }

  return (
    <DotLottieReact
      src={blobUrl}
      loop={loop}
      autoplay={autoPlay}
      style={{ width, height }}
    />
  );
}

// ─── NATIVE: Use lottie-react-native ─────────────────────────────────────────
let LottieNative: any = null;
if (Platform.OS !== 'web') {
  LottieNative = require('lottie-react-native').default;
}

// ─── Unified Export ───────────────────────────────────────────────────────────
export default function LottieWrapper(props: LottieWrapperProps) {
  if (Platform.OS === 'web') {
    return <LottieWeb {...props} />;
  }

  if (!LottieNative) return null;

  return (
    <LottieNative
      source={props.source}
      style={props.style}
      autoPlay={props.autoPlay}
      loop={props.loop}
    />
  );
}

const styles = StyleSheet.create({});
