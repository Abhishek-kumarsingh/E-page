import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Define TypeScript interfaces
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

interface ReaderSettings {
  fontSize: number;
  lineHeight: number;
  theme: 'light' | 'dark' | 'sepia';
  fontFamily: string;
}

interface ReaderContextType {
  books: Book[];
  currentBookId: string | null;
  settings: ReaderSettings;
  isLoading: boolean;
  addBook: (book: Omit<Book, 'id'>) => Promise<string>;
  removeBook: (id: string) => Promise<void>;
  setCurrentBook: (id: string) => void;
  updateReadingProgress: (id: string, page: number) => Promise<void>;
  getTodayReading: (bookId: string) => string[];
  updateSettings: (newSettings: Partial<ReaderSettings>) => void;
}

// Create context with default values
const ReaderContext = createContext<ReaderContextType>({
  books: [],
  currentBookId: null,
  settings: {
    fontSize: 18,
    lineHeight: 1.5,
    theme: 'light',
    fontFamily: 'Merriweather-Regular',
  },
  isLoading: true,
  addBook: async () => '',
  removeBook: async () => {},
  setCurrentBook: () => {},
  updateReadingProgress: async () => {},
  getTodayReading: () => [],
  updateSettings: () => {},
});

// Storage keys
const BOOKS_STORAGE_KEY = 'reader_books';
const CURRENT_BOOK_KEY = 'reader_current_book';
const SETTINGS_KEY = 'reader_settings';

export const ReaderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [currentBookId, setCurrentBookId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [settings, setSettings] = useState<ReaderSettings>({
    fontSize: 18,
    lineHeight: 1.5,
    theme: 'light',
    fontFamily: 'Merriweather-Regular',
  });

  // Load saved data on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const [booksData, currentBook, savedSettings] = await Promise.all([
          AsyncStorage.getItem(BOOKS_STORAGE_KEY),
          AsyncStorage.getItem(CURRENT_BOOK_KEY),
          AsyncStorage.getItem(SETTINGS_KEY),
        ]);

        if (booksData) {
          setBooks(JSON.parse(booksData));
        }

        if (currentBook) {
          setCurrentBookId(currentBook);
        }

        if (savedSettings) {
          setSettings(JSON.parse(savedSettings));
        }
      } catch (error) {
        console.error('Failed to load data', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  // Save books whenever they change
  useEffect(() => {
    if (!isLoading) {
      AsyncStorage.setItem(BOOKS_STORAGE_KEY, JSON.stringify(books));
    }
  }, [books, isLoading]);

  // Save current book whenever it changes
  useEffect(() => {
    if (!isLoading && currentBookId) {
      AsyncStorage.setItem(CURRENT_BOOK_KEY, currentBookId);
    }
  }, [currentBookId, isLoading]);

  // Save settings whenever they change
  useEffect(() => {
    if (!isLoading) {
      AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    }
  }, [settings, isLoading]);

  // Add a new book
  const addBook = async (bookData: Omit<Book, 'id'>): Promise<string> => {
    const id = Date.now().toString();
    const newBook: Book = { id, ...bookData };
    
    setBooks(prevBooks => [...prevBooks, newBook]);
    
    if (!currentBookId) {
      setCurrentBookId(id);
    }
    
    return id;
  };

  // Remove a book
  const removeBook = async (id: string): Promise<void> => {
    setBooks(prevBooks => prevBooks.filter(book => book.id !== id));
    
    if (currentBookId === id) {
      const remainingBooks = books.filter(book => book.id !== id);
      setCurrentBookId(remainingBooks.length > 0 ? remainingBooks[0].id : null);
    }
  };

  // Set the current book
  const setCurrentBook = (id: string): void => {
    setCurrentBookId(id);
  };

  // Update reading progress
  const updateReadingProgress = async (id: string, page: number): Promise<void> => {
    setBooks(prevBooks =>
      prevBooks.map(book =>
        book.id === id
          ? { ...book, currentPage: page, lastReadDate: new Date().toISOString() }
          : book
      )
    );
  };

  // Get today's reading content
  const getTodayReading = (bookId: string): string[] => {
    const book = books.find(b => b.id === bookId);
    if (!book) return [];

    const PAGES_PER_DAY = 5;
    const startIndex = book.currentPage;
    const endIndex = Math.min(startIndex + PAGES_PER_DAY, book.totalPages);
    
    return book.content.slice(startIndex, endIndex);
  };

  // Update reader settings
  const updateSettings = (newSettings: Partial<ReaderSettings>): void => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const value = {
    books,
    currentBookId,
    settings,
    isLoading,
    addBook,
    removeBook,
    setCurrentBook,
    updateReadingProgress,
    getTodayReading,
    updateSettings,
  };

  return <ReaderContext.Provider value={value}>{children}</ReaderContext.Provider>;
};

export const useReader = () => useContext(ReaderContext);