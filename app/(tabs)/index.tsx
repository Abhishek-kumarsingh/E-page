import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Image, useColorScheme, TextStyle, ViewStyle, ImageStyle } from 'react-native';
import { useRouter } from 'expo-router';
import { useReader } from '@/context/ReaderContext';
import Colors from '@/constants/Colors';
import { Book as BookIcon, Bookmark } from 'lucide-react-native';

// Import Book interface from context
interface Book {
  id: string;
  title: string;
  author?: string;
  coverUrl?: string;
  totalPages: number;
  currentPage: number;
  lastReadDate?: string;
  content: string[];
}

export default function HomeScreen() {
  const router = useRouter();
  const { books, currentBookId, setCurrentBook } = useReader();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  const handleSelectBook = (id: string) => {
    setCurrentBook(id);
    router.push('/reader');
  };

  const getProgressPercentage = (book: Book) => {
    return Math.round((book.currentPage / book.totalPages) * 100);
  };

  const getDaysLeft = (book: Book) => {
    const PAGES_PER_DAY = 5;
    const pagesLeft = book.totalPages - book.currentPage;
    return Math.ceil(pagesLeft / PAGES_PER_DAY);
  };

  const renderEmptyLibrary = () => (
    <View style={styles.emptyContainer}>
      <BookIcon size={60} color={colors.tint} style={{ marginBottom: 20 }} />
      <Text style={[styles.emptyText, { color: colors.text }]}>Your library is empty</Text>
      <Text style={[styles.emptySubtext, { color: colors.text + '99' }]}>
        Add your first book to start reading
      </Text>
      <TouchableOpacity
        style={[styles.addButton, { backgroundColor: colors.primaryButton }]}
        onPress={() => router.push('/upload')}
      >
        <Text style={styles.addButtonText}>Add a Book</Text>
      </TouchableOpacity>
    </View>
  );

  const renderBookItem = ({ item }: { item: Book }) => {
    const progress = getProgressPercentage(item);
    const isCurrentBook = item.id === currentBookId;
    
    return (
      <TouchableOpacity
        style={[
          styles.bookCard,
          { backgroundColor: colors.cardBackground },
          isCurrentBook && { borderColor: colors.tint, borderWidth: 2 }
        ]}
        onPress={() => handleSelectBook(item.id)}
      >
        <View style={styles.bookCoverContainer}>
          {item.coverUrl ? (
            <Image source={{ uri: item.coverUrl }} style={styles.bookCover} />
          ) : (
            <View style={[styles.placeholderCover, { backgroundColor: colors.tint + '33' }]}>
              <BookIcon size={30} color={colors.tint} />
            </View>
          )}
          {isCurrentBook && (
            <View style={[styles.currentBadge, { backgroundColor: colors.tint }]}>
              <Bookmark size={12} color="#FFF" />
              <Text style={styles.currentBadgeText}>Current</Text>
            </View>
          )}
        </View>
        
        <View style={styles.bookInfo}>
          <Text style={[styles.bookTitle, { color: colors.text }]} numberOfLines={2}>
            {item.title}
          </Text>
          {item.author && (
            <Text style={[styles.bookAuthor, { color: colors.text + '99' }]} numberOfLines={1}>
              {item.author}
            </Text>
          )}
          
          <View style={styles.progressContainer}>
            <View style={styles.progressBarContainer}>
              <View 
                style={[
                  styles.progressBar, 
                  { backgroundColor: colors.progress, width: `${progress}%` }
                ]}
              />
            </View>
            <Text style={[styles.progressText, { color: colors.text + '99' }]}>
              {progress}% · {getDaysLeft(item)} days left
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.greeting, { color: colors.text }]}>{greeting}</Text>
        <Text style={[styles.subtitle, { color: colors.text + '99' }]}>
          {books.length > 0 
            ? 'Continue where you left off' 
            : 'Start your reading journey'}
        </Text>
      </View>

      {books.length > 0 ? (
        <FlatList
          data={books}
          renderItem={renderBookItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.booksList}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        renderEmptyLibrary()
      )}

      {books.length > 0 && (
        <TouchableOpacity
          style={[styles.floatingButton, { backgroundColor: colors.primaryButton }]}
          onPress={() => router.push('/upload')}
        >
          <Text style={styles.floatingButtonText}>+</Text>
        </TouchableOpacity>
      )}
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
  greeting: {
    fontSize: 28,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 4,
  } as TextStyle,
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
  } as TextStyle,
  booksList: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  } as ViewStyle,
  bookCard: {
    flexDirection: 'row',
    borderRadius: 12,
    marginBottom: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  } as ViewStyle,
  bookCoverContainer: {
    position: 'relative',
    marginRight: 16,
  } as ViewStyle,
  bookCover: {
    width: 80,
    height: 120,
    borderRadius: 6,
  } as ImageStyle,
  placeholderCover: {
    width: 80,
    height: 120,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
  currentBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,
  currentBadgeText: {
    color: '#FFF',
    fontSize: 10,
    fontFamily: 'Inter-SemiBold',
    marginLeft: 2,
  } as TextStyle,
  bookInfo: {
    flex: 1,
    justifyContent: 'space-between',
  } as ViewStyle,
  bookTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 4,
  } as TextStyle,
  bookAuthor: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    marginBottom: 16,
  } as TextStyle,
  progressContainer: {
    marginTop: 'auto',
  } as ViewStyle,
  progressBarContainer: {
    height: 6,
    backgroundColor: '#E5E5E5',
    borderRadius: 3,
    marginBottom: 8,
  } as ViewStyle,
  progressBar: {
    height: 6,
    borderRadius: 3,
  } as ViewStyle,
  progressText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
  } as TextStyle,
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  } as ViewStyle,
  emptyText: {
    fontSize: 20,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 8,
    textAlign: 'center',
  } as TextStyle,
  emptySubtext: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    textAlign: 'center',
    marginBottom: 24,
  } as TextStyle,
  addButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  } as ViewStyle,
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  } as TextStyle,
  floatingButton: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  } as ViewStyle,
  floatingButtonText: {
    color: '#FFFFFF',
    fontSize: 28,
    lineHeight: 32,
  } as TextStyle,
});