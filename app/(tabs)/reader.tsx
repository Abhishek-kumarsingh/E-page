import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
  useColorScheme,
  TextStyle,
  ViewStyle,
  ImageStyle,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useReader } from '@/context/ReaderContext';
import Colors from '@/constants/Colors';
import { ChevronLeft, ChevronRight, BookOpen, Settings as SettingsIcon } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function ReaderScreen() {
  const { books, currentBookId, settings, getTodayReading, updateReadingProgress } = useReader();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[settings.theme === 'light' || settings.theme === 'sepia' 
    ? settings.theme 
    : colorScheme === 'dark' ? 'dark' : 'light'];
  
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [todayPages, setTodayPages] = useState<string[]>([]);
  const [showControls, setShowControls] = useState(true);
  const scrollViewRef = useRef<ScrollView>(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  
  const currentBook = books.find(book => book.id === currentBookId);

  useEffect(() => {
    if (currentBookId) {
      const pages = getTodayReading(currentBookId);
      setTodayPages(pages);
    }
  }, [currentBookId, getTodayReading]);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (showControls) {
      timeout = setTimeout(() => {
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }).start(() => {
          setShowControls(false);
        });
      }, 3000);
    }

    return () => {
      if (timeout) clearTimeout(timeout);
    };
  }, [showControls, fadeAnim]);

  const handlePageChange = (index: number) => {
    if (index >= 0 && index < todayPages.length) {
      setCurrentPageIndex(index);
      scrollViewRef.current?.scrollTo({ x: index * width, animated: true });
      
      if (currentBookId) {
        const currentBookStartPage = currentBook?.currentPage || 0;
        updateReadingProgress(currentBookId, currentBookStartPage + index);
      }
    }
  };

  const handleScreenPress = () => {
    if (!showControls) {
      setShowControls(true);
      fadeAnim.setValue(1);
    }
  };

  const handleNextDay = () => {
    if (currentBookId && currentBook) {
      const nextPageStart = currentBook.currentPage + todayPages.length;
      updateReadingProgress(currentBookId, nextPageStart);
      setCurrentPageIndex(0);
      setTodayPages(getTodayReading(currentBookId));
    }
  };

  if (!currentBookId || !currentBook) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.noBookContainer}>
          <BookOpen size={60} color={colors.tint} style={{ marginBottom: 20 }} />
          <Text style={[styles.noBookTitle, { color: colors.text }]}>No book selected</Text>
          <Text style={[styles.noBookSubtitle, { color: colors.text + '99' }]}>
            Select a book from your library or add a new one
          </Text>
          <TouchableOpacity
            style={[styles.noBookButton, { backgroundColor: colors.primaryButton }]}
            onPress={() => router.push('/')}
          >
            <Text style={styles.noBookButtonText}>Go to Library</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (todayPages.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.noBookContainer}>
          <BookOpen size={60} color={colors.tint} style={{ marginBottom: 20 }} />
          <Text style={[styles.noBookTitle, { color: colors.text }]}>No pages for today</Text>
          <Text style={[styles.noBookSubtitle, { color: colors.text + '99' }]}>
            You've completed your reading for today
          </Text>
          <TouchableOpacity
            style={[styles.noBookButton, { backgroundColor: colors.primaryButton }]}
            onPress={handleNextDay}
          >
            <Text style={styles.noBookButtonText}>Start Next Day</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const getProgressText = () => {
    const startPage = currentBook.currentPage + 1;
    const endPage = startPage + todayPages.length - 1;
    const totalPages = currentBook.totalPages;
    return `Page ${startPage + currentPageIndex} of ${totalPages}`;
  };

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={handleScreenPress}
      style={[styles.container, { backgroundColor: colors.pageBackground }]}
    >
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
      >
        {todayPages.map((pageContent, index) => (
          <View key={index} style={[styles.pageContainer, { width }]}>
            <View style={styles.pageContent}>
              <Text
                style={[
                  styles.pageText,
                  {
                    color: colors.text,
                    fontSize: settings.fontSize,
                    lineHeight: settings.fontSize * settings.lineHeight,
                    fontFamily: settings.fontFamily,
                  },
                ]}
              >
                {pageContent}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {showControls && (
        <Animated.View style={[styles.controlsContainer, { opacity: fadeAnim }]}>
          <View style={styles.topControls}>
            <TouchableOpacity onPress={() => router.back()}>
              <ChevronLeft size={24} color={colors.text} />
            </TouchableOpacity>
            <Text style={[styles.bookTitle, { color: colors.text }]}>
              {currentBook.title}
            </Text>
            <TouchableOpacity onPress={() => router.push('/settings')}>
              <SettingsIcon size={24} color={colors.text} />
            </TouchableOpacity>
          </View>

          <View style={styles.navigationControls}>
            <TouchableOpacity
              style={[
                styles.navButton,
                currentPageIndex === 0 && styles.disabledNavButton,
              ]}
              onPress={() => handlePageChange(currentPageIndex - 1)}
              disabled={currentPageIndex === 0}
            >
              <ChevronLeft
                size={30}
                color={currentPageIndex === 0 ? colors.tabIconDefault : colors.tint}
              />
            </TouchableOpacity>
            <View style={styles.progressContainer}>
              <Text style={[styles.progressText, { color: colors.text }]}>
                {getProgressText()}
              </Text>
              <View style={styles.progressBarContainer}>
                <View
                  style={[
                    styles.progressBar,
                    {
                      backgroundColor: colors.progress,
                      width: `${((currentPageIndex + 1) / todayPages.length) * 100}%`,
                    },
                  ]}
                />
              </View>
            </View>
            <TouchableOpacity
              style={[
                styles.navButton,
                currentPageIndex === todayPages.length - 1 && styles.disabledNavButton,
              ]}
              onPress={() => handlePageChange(currentPageIndex + 1)}
              disabled={currentPageIndex === todayPages.length - 1}
            >
              <ChevronRight
                size={30}
                color={
                  currentPageIndex === todayPages.length - 1
                    ? colors.tabIconDefault
                    : colors.tint
                }
              />
            </TouchableOpacity>
          </View>
        </Animated.View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  } as ViewStyle,
  pageContainer: {
    padding: 20,
    paddingTop: 40,
    paddingBottom: 40,
  } as ViewStyle,
  pageContent: {
    flex: 1,
    paddingHorizontal: 16,
  } as ViewStyle,
  pageText: {
    textAlign: 'justify',
  } as TextStyle,
  controlsContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'space-between',
  } as ViewStyle,
  topControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    backgroundColor: 'rgba(0,0,0,0.05)',
  } as ViewStyle,
  bookTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  } as TextStyle,
  navigationControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: 'rgba(0,0,0,0.05)',
  } as ViewStyle,
  navButton: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
  } as ViewStyle,
  disabledNavButton: {
    opacity: 0.5,
  } as ViewStyle,
  progressContainer: {
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,
  progressText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    marginBottom: 8,
  } as TextStyle,
  progressBarContainer: {
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    width: '100%',
  } as ViewStyle,
  progressBar: {
    height: 4,
    borderRadius: 2,
  } as ViewStyle,
  noBookContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  } as ViewStyle,
  noBookTitle: {
    fontSize: 24,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 8,
    textAlign: 'center',
  } as TextStyle,
  noBookSubtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    marginBottom: 24,
    textAlign: 'center',
  } as TextStyle,
  noBookButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  } as ViewStyle,
  noBookButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  } as TextStyle,
});