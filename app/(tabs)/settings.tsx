import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, useColorScheme, TextStyle, ViewStyle, ImageStyle } from 'react-native';
import { useRouter } from 'expo-router';
import { useReader } from '@/context/ReaderContext';
import Colors from '@/constants/Colors';
import { Check, Moon, Sun, BookOpen } from 'lucide-react-native';

export default function SettingsScreen() {
  const router = useRouter();
  const { settings, updateSettings } = useReader();
  const deviceColorScheme = useColorScheme();
  
  // Determine which color scheme to use for the UI
  const colors = settings.theme === 'light' || settings.theme === 'sepia' 
    ? Colors[settings.theme] 
    : Colors[deviceColorScheme ?? 'light'];
  
  const fontSizes = [16, 18, 20, 22, 24];
  const lineHeights = [1.3, 1.5, 1.7, 1.9];
  
  const handleFontSizeChange = (size: number) => {
    updateSettings({ fontSize: size });
  };
  
  const handleLineHeightChange = (height: number) => {
    updateSettings({ lineHeight: height });
  };
  
  const handleThemeChange = (theme: 'light' | 'dark' | 'sepia') => {
    updateSettings({ theme });
  };
  
  const handleFontFamilyChange = (fontFamily: string) => {
    updateSettings({ fontFamily });
  };
  
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Reading Settings</Text>
        <Text style={[styles.subtitle, { color: colors.text + '99' }]}>
          Customize your reading experience
        </Text>
      </View>
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Font Size</Text>
          <View style={styles.optionsContainer}>
            {fontSizes.map((size) => (
              <TouchableOpacity
                key={size}
                style={[
                  styles.option,
                  settings.fontSize === size && [
                    styles.selectedOption,
                    { borderColor: colors.tint }
                  ],
                  { backgroundColor: colors.cardBackground }
                ]}
                onPress={() => handleFontSizeChange(size)}
              >
                <Text 
                  style={[
                    styles.optionText, 
                    { 
                      color: colors.text,
                      fontSize: size / 1.2,
                    }
                  ]}
                >
                  Aa
                </Text>
                {settings.fontSize === size && (
                  <View style={[styles.checkmark, { backgroundColor: colors.tint }]}>
                    <Check size={12} color="#FFFFFF" />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Line Spacing</Text>
          <View style={styles.optionsContainer}>
            {lineHeights.map((height) => (
              <TouchableOpacity
                key={height}
                style={[
                  styles.option,
                  settings.lineHeight === height && [
                    styles.selectedOption,
                    { borderColor: colors.tint }
                  ],
                  { backgroundColor: colors.cardBackground }
                ]}
                onPress={() => handleLineHeightChange(height)}
              >
                <View style={styles.lineHeightIndicator}>
                  <View style={styles.line} />
                  <View style={[styles.lineSpacing, { height: height * 6 }]} />
                  <View style={styles.line} />
                </View>
                {settings.lineHeight === height && (
                  <View style={[styles.checkmark, { backgroundColor: colors.tint }]}>
                    <Check size={12} color="#FFFFFF" />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Theme</Text>
          <View style={styles.optionsContainer}>
            <TouchableOpacity
              style={[
                styles.themeOption,
                settings.theme === 'light' && [
                  styles.selectedOption,
                  { borderColor: colors.tint }
                ],
                { backgroundColor: Colors.light.background }
              ]}
              onPress={() => handleThemeChange('light')}
            >
              <View style={styles.themePreview}>
                <Sun size={24} color={Colors.light.text} />
                <Text style={[styles.themeText, { color: Colors.light.text }]}>Light</Text>
              </View>
              {settings.theme === 'light' && (
                <View style={[styles.checkmark, { backgroundColor: colors.tint }]}>
                  <Check size={12} color="#FFFFFF" />
                </View>
              )}
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.themeOption,
                settings.theme === 'dark' && [
                  styles.selectedOption,
                  { borderColor: colors.tint }
                ],
                { backgroundColor: Colors.dark.background }
              ]}
              onPress={() => handleThemeChange('dark')}
            >
              <View style={styles.themePreview}>
                <Moon size={24} color={Colors.dark.text} />
                <Text style={[styles.themeText, { color: Colors.dark.text }]}>Dark</Text>
              </View>
              {settings.theme === 'dark' && (
                <View style={[styles.checkmark, { backgroundColor: colors.tint }]}>
                  <Check size={12} color="#FFFFFF" />
                </View>
              )}
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.themeOption,
                settings.theme === 'sepia' && [
                  styles.selectedOption,
                  { borderColor: colors.tint }
                ],
                { backgroundColor: Colors.sepia.pageBackground }
              ]}
              onPress={() => handleThemeChange('sepia')}
            >
              <View style={styles.themePreview}>
                <BookOpen size={24} color={Colors.sepia.text} />
                <Text style={[styles.themeText, { color: Colors.sepia.text }]}>Sepia</Text>
              </View>
              {settings.theme === 'sepia' && (
                <View style={[styles.checkmark, { backgroundColor: colors.tint }]}>
                  <Check size={12} color="#FFFFFF" />
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Font</Text>
          <View style={styles.fontOptionsContainer}>
            <TouchableOpacity
              style={[
                styles.fontOption,
                settings.fontFamily === 'Merriweather-Regular' && [
                  styles.selectedFontOption,
                  { borderColor: colors.tint }
                ],
                { backgroundColor: colors.cardBackground }
              ]}
              onPress={() => handleFontFamilyChange('Merriweather-Regular')}
            >
              <Text 
                style={[
                  styles.fontSample, 
                  { 
                    fontFamily: 'Merriweather-Regular',
                    color: colors.text
                  }
                ]}
              >
                Merriweather
              </Text>
              {settings.fontFamily === 'Merriweather-Regular' && (
                <View style={[styles.checkmark, { backgroundColor: colors.tint }]}>
                  <Check size={12} color="#FFFFFF" />
                </View>
              )}
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.fontOption,
                settings.fontFamily === 'Inter-Regular' && [
                  styles.selectedFontOption,
                  { borderColor: colors.tint }
                ],
                { backgroundColor: colors.cardBackground }
              ]}
              onPress={() => handleFontFamilyChange('Inter-Regular')}
            >
              <Text 
                style={[
                  styles.fontSample, 
                  { 
                    fontFamily: 'Inter-Regular',
                    color: colors.text
                  }
                ]}
              >
                Inter
              </Text>
              {settings.fontFamily === 'Inter-Regular' && (
                <View style={[styles.checkmark, { backgroundColor: colors.tint }]}>
                  <Check size={12} color="#FFFFFF" />
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.previewSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Preview</Text>
          <View 
            style={[
              styles.previewContainer, 
              { 
                backgroundColor: 
                  settings.theme === 'light' ? Colors.light.pageBackground : 
                  settings.theme === 'dark' ? Colors.dark.pageBackground : 
                  Colors.sepia.pageBackground 
              }
            ]}
          >
            <Text 
              style={[
                styles.previewText, 
                {
                  fontFamily: settings.fontFamily,
                  fontSize: settings.fontSize,
                  lineHeight: settings.fontSize * settings.lineHeight,
                  color: 
                    settings.theme === 'light' ? Colors.light.text : 
                    settings.theme === 'dark' ? Colors.dark.text : 
                    Colors.sepia.text
                }
              ]}
            >
              It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness...
            </Text>
          </View>
        </View>
      </ScrollView>
      
      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.primaryButton }]}
          onPress={() => router.push('/reader')}
        >
          <Text style={styles.buttonText}>Return to Reading</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  } as ViewStyle,
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  } as ViewStyle,
  title: {
    fontSize: 24,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 4,
  } as TextStyle,
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
  } as TextStyle,
  scrollView: {
    flex: 1,
  } as ViewStyle,
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  } as ViewStyle,
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 16,
  } as TextStyle,
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,
  option: {
    width: 60,
    height: 60,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  } as ViewStyle,
  selectedOption: {
    borderWidth: 2,
  } as ViewStyle,
  optionText: {
    fontFamily: 'Inter-SemiBold',
  } as TextStyle,
  checkmark: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
  lineHeightIndicator: {
    height: 30,
    justifyContent: 'space-between',
  } as ViewStyle,
  line: {
    height: 2,
    width: 24,
    backgroundColor: '#888',
  } as ViewStyle,
  lineSpacing: {
    width: 1,
  } as ViewStyle,
  themeOption: {
    flex: 1,
    height: 100,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
    borderWidth: 2,
    borderColor: 'transparent',
  } as ViewStyle,
  themePreview: {
    alignItems: 'center',
  } as ViewStyle,
  themeText: {
    marginTop: 8,
    fontFamily: 'Inter-SemiBold',
  } as TextStyle,
  fontOptionsContainer: {
    flexDirection: 'column',
    gap: 12,
  } as ViewStyle,
  fontOption: {
    height: 60,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
  } as ViewStyle,
  selectedFontOption: {
    borderWidth: 2,
  } as ViewStyle,
  fontSample: {
    fontSize: 18,
  } as TextStyle,
  previewSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  } as ViewStyle,
  previewContainer: {
    padding: 20,
    borderRadius: 12,
  } as ViewStyle,
  previewText: {
    textAlign: 'justify',
  } as TextStyle,
  footer: {
    padding: 24,
    borderTopWidth: 1,
  } as ViewStyle,
  button: {
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  } as TextStyle,
});