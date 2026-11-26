const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

module.exports = {
  ...config,
  resolver: {
    ...config.resolver,
    assetExts: [...config.resolver.assetExts, 'obj', 'mtl', 'gltf', "hdr", 'sm', 'ogg', 'glb'],
    sourceExts: ["cjs", "app.js", "js", "jsx", "json", "app.ts", "ts", "tsx", "mjs", "hdr", 'sm', 'ogg', 'glb'],
  },
};
