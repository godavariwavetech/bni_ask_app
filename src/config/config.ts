export const baseURL = 'https://mycitycoupons.in:7070/nodeapp';
// Vendor registration is also sent to this server
export const vendorRegistrationMirrorURL = 'https://mycitycoupons.in:2370/nodeapp';
// export const baseURL = 'http://192.168.0.148:2370/nodeapp';

export const endpoints = {
  REQUEST_LOGIN_OTP: 'user/login',
  USER_REGISTRATION: "user",
  USER_VERIFICATION: "user/verification",
  GET_USER_PROFILE: "user",
  GET_CATEGORIES_WITH_VENDORS:"categoryswithvendors",
  GET_COUPONS:"homecoupons",
  GET_TRENDING_COUPONS:"trendingcoupons",
  SEND_COUPON_USAGE:"couponsusage",
  REQUEST_VENDOR_LOGIN_OTP: "vendor/login",
  VENDOR_VERIFICATION: "vendor/verification",
  VENDOR_REGISTRATION: "vendor/register",
  GET_VENDOR_PROFILE: "vendor",
  GET_VENDOR_DASHBOARD: "vendor",
  VENDOR_COUPONS: "vendor",
  LIST_BNI_CATEGORIES: "bni/categories",
  BNI_CITIES: "bni/cities",
  BNI_STATES: "bni/states",
  BNI_DISTRICTS: "bni/districts",
  BNI_INDUSTRIES: "bni/industries",
  BNI_CONNECTIONS: "bni/connections",
  // FCM device tokens: POST user/:userId/device-token, vendor/:vendorId/device-token
  DEVICE_TOKEN: "device-token",
  REMOVE_DEVICE_TOKEN: "device-token/remove",
  // Force update: GET app/version?platform=android|ios&version=x.y.z (public, no auth)
  APP_VERSION: "app/version",

};