// Add global type declarations here
import 'react-native';

declare module 'react-native' {
  namespace StyleSheet {
    interface TextStyle {
      fontWeight?: 'normal' | 'bold' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | undefined;
    }
  }
}