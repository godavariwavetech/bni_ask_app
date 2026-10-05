import React from 'react';
import { Image as RNImage, StyleSheet, View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';

// Drop-in replacements for React Native's Image / ImageBackground.
// Remote (http/https) images go through FastImage (SDWebImage on iOS, Glide on
// Android), which keeps them in a memory + disk cache regardless of the
// server's cache headers. RN's Image on iOS relies on NSURLCache, and since our
// image server sends no Cache-Control headers it re-downloads images every time
// a screen mounts. Local assets, picked photos (file://) and data URIs still use
// RN's Image.

const isRemote = source =>
  !!source && typeof source === 'object' && !Array.isArray(source) &&
  typeof source.uri === 'string' && /^https?:\/\//i.test(source.uri);

const RESIZE_MODES = ['contain', 'cover', 'stretch', 'center'];

const Image = ({ source, resizeMode = 'cover', tintColor, style, ...rest }) => {
  if (!isRemote(source)) {
    return <RNImage source={source} resizeMode={resizeMode} tintColor={tintColor} style={style} {...rest} />;
  }
  const flat = StyleSheet.flatten(style) || {};
  return (
    <FastImage
      {...rest}
      source={{ uri: source.uri, headers: source.headers, priority: FastImage.priority.high, cache: FastImage.cacheControl.immutable }}
      resizeMode={RESIZE_MODES.includes(resizeMode) ? resizeMode : 'cover'}
      tintColor={tintColor || flat.tintColor}
      style={style}
    />
  );
};

const ImageBackground = ({ children, style, imageStyle, source, resizeMode, ...rest }) => (
  <View style={style} {...rest}>
    <Image
      source={source}
      resizeMode={resizeMode}
      style={[StyleSheet.absoluteFill, { width: undefined, height: undefined }, imageStyle]}
    />
    {children}
  </View>
);

// Start downloading images into the cache before they're rendered.
export const preloadImages = urls => {
  const sources = [...new Set((urls || []).filter(u => typeof u === 'string' && /^https?:\/\//i.test(u)))]
    .map(uri => ({ uri, priority: FastImage.priority.normal }));
  if (sources.length) {
    FastImage.preload(sources);
  }
};

export { Image, ImageBackground };
export default Image;
