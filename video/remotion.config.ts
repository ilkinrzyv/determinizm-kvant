/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);

// src/fonts.ts imports the book's fonts from ../fonts (outside this folder). In Studio the default asset name
// is "[path][name][ext]", which for such a path lands outside the served output (the font then 404s as HTML).
// overrideBundlerConfig applies to rspack (used here) and webpack alike.
Config.overrideBundlerConfig((config) => ({
  ...config,
  output: { ...config.output, assetModuleFilename: "assets/[name]-[contenthash:8][ext]" },
}));
