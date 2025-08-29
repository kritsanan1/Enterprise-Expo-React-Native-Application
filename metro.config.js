
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add support for additional file extensions
config.resolver.sourceExts.push('cjs');

// Configure Metro for better performance
config.resolver.platforms = ['ios', 'android', 'native', 'web'];

module.exports = config;
