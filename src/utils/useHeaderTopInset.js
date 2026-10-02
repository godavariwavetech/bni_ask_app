import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Top padding for a header that sits inside React Native's <SafeAreaView>.
// On iOS that SafeAreaView already pads below the status bar / notch, so adding
// insets.top again leaves a large empty gap. On Android it is a no-op, so the
// manual inset is still needed there.
export const useHeaderTopInset = () => {
  const insets = useSafeAreaInsets();
  return Platform.OS === 'ios' ? 0 : insets.top;
};
