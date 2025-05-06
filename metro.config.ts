// metro.config.ts
import { getDefaultConfig } from 'expo/metro-config';
import type { MetroConfig } from 'metro-config';

const config: MetroConfig = getDefaultConfig(__dirname);

// Optional: extend config if needed
// config.resolver.sourceExts?.push('cjs');

export default config;
