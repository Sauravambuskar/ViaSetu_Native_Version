const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Several packages (supabase, moti, etc.) compile with TypeScript and expect
// tslib's CJS version. Expo SDK 50+ enables package exports by default, which
// causes Metro to resolve tslib to its ESM variant — that has no `.default`
// property, crashing on web with "Cannot destructure __extends of tslib.default".
const originalResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === 'tslib') {
    return {
      filePath: require.resolve('tslib/tslib.js'),
      type: 'sourceFile',
    };
  }
  if (originalResolveRequest) {
    return originalResolveRequest(context, moduleName, platform);
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
