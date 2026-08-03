const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

const { resolver } = config;

if (!resolver.assetExts.includes('wasm')) {
  resolver.assetExts.push('wasm');
}

resolver.sourceExts = resolver.sourceExts.filter((ext) => ext !== 'wasm');

module.exports = config;
