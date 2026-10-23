// Coupon artwork shared by the vendor "Add Coupon" form and every screen that lists coupons.

export const THEME_IMAGES = [
  { id: 1, source: require('../assets/coupon_themes/theme1.jpeg') },
  { id: 2, source: require('../assets/coupon_themes/theme2.jpeg') },
  { id: 3, source: require('../assets/coupon_themes/theme3.jpeg') },
  { id: 4, source: require('../assets/coupon_themes/theme4.jpeg') },
];

export const DEFAULT_COUPON_IMAGE = require('../assets/homebanner.png');
// Vendor screens (home, My Coupons, coupon details) use this instead of the banner
export const VENDOR_COUPON_PLACEHOLDER = require('../assets/couponplaceholder.png');

const isUsableUrl = (url) =>
  typeof url === 'string' && /^(https?:|file:|content:|data:)/i.test(url.trim());

/**
 * Image source for a coupon:
 * 1. the uploaded image from the backend, if there is one
 * 2. otherwise the theme the vendor picked (coupon.theme / coupon.themeId)
 * 3. otherwise the placeholder (default banner unless one is passed)
 */
export const getCouponImageSource = (coupon, placeholder = DEFAULT_COUPON_IMAGE) => {
  const url = coupon?.imageUrl || coupon?.image;
  if (isUsableUrl(url) && coupon?.imageType !== 'theme') {
    return { uri: url };
  }
  const themeId = Number(coupon?.theme ?? coupon?.themeId);
  const theme = THEME_IMAGES.find((t) => t.id === themeId);
  if (theme) return theme.source;
  return isUsableUrl(url) ? { uri: url } : placeholder;
};

/**
 * Vendor screens (home, My Coupons, coupon details): the uploaded image from the backend,
 * otherwise — including coupons created with "Select Theme" — the coupon placeholder.
 */
export const getVendorCouponImageSource = (coupon) => {
  const url = coupon?.imageUrl || coupon?.image;
  return isUsableUrl(url) && coupon?.imageType !== 'theme'
    ? { uri: url }
    : VENDOR_COUPON_PLACEHOLDER;
};
