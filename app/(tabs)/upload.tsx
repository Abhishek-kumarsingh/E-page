import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  TextInput, 
  ActivityIndicator,
  useColorScheme,
  Alert,
  TextStyle,
  ViewStyle,
  ImageStyle
} from 'react-native';
import { useRouter } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import { useReader } from '@/context/ReaderContext';
import Colors from '@/constants/Colors';
import { Upload, FileText, X } from 'lucide-react-native';
import { parsePdf } from '@/utils/pdfUtils';

export default function UploadScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const { addBook } = useReader();
  
  const [file, setFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/pdf',
        copyToCacheDirectory: true,
      });
      
      if (result.canceled) {
        return;
      }
      
      setFile(result.assets[0]);
      // Use filename without extension as default title
      if (result.assets[0].name) {
        const nameWithoutExt = result.assets[0].name.replace(/\.pdf$/i, '');
        setTitle(nameWithoutExt);
      }
      setError(null);
    } catch (err) {
      console.error('Document picking error:', err);
      setError('Failed to pick document');
    }
  };

  const clearSelection = () => {
    setFile(null);
    setTitle('');
    setAuthor('');
    setError(null);
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a PDF file');
      return;
    }

    if (!title.trim()) {
      setError('Please enter a title');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      // Process PDF and get text content
      const processedContent = await parsePdf(file.uri);
      
      // Add book to library
      const bookId = await addBook({
        title: title.trim(),
        author: author.trim() || undefined,
        totalPages: processedContent.length,
        currentPage: 0,
        content: processedContent,
      });

      // Navigate to reader
      router.replace('/');
      Alert.alert('Success', 'Book added to your library!');
    } catch (err) {
      console.error('Upload error:', err);
      setError('Failed to process PDF. Please try another file.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Add a New Book</Text>
        <Text style={[styles.subtitle, { color: colors.text + '99' }]}>
          Upload a PDF file to add to your library
        </Text>
      </View>

      <View style={styles.content}>
        {!file ? (
          <TouchableOpacity
            style={[styles.uploadArea, { borderColor: colors.border }]}
            onPress={pickDocument}
          >
            <Upload size={48} color={colors.tint} style={{ marginBottom: 16 }} />
            <Text style={[styles.uploadText, { color: colors.text }]}>
              Tap to select a PDF file
            </Text>
            <Text style={[styles.uploadSubtext, { color: colors.text + '99' }]}>
              Supported format: PDF
            </Text>
          </TouchableOpacity>
        ) : (
          <View style={[styles.filePreview, { backgroundColor: colors.cardBackground }]}>
            <View style={styles.fileInfo}>
              <FileText size={24} color={colors.tint} />
              <View style={styles.fileDetails}>
                <Text style={[styles.fileName, { color: colors.text }]} numberOfLines={1}>
                  {file.name}
                </Text>
                <Text style={[styles.fileSize, { color: colors.text + '99' }]}>
                  {file.size ? file.size ? (file.size / 1024 / 1024).toFixed(2) : '0' : '0'} MB
                </Text>
              </View>
            </View>
            <TouchableOpacity onPress={clearSelection}>
              <X size={24} color={colors.text + '99'} />
            </TouchableOpacity>
          </View>
        )}

        {file && (
          <View style={styles.formContainer}>
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.text }]}>Book Title</Text>
              <TextInput
                style={[
                  styles.input,
                  { backgroundColor: colors.cardBackground, color: colors.text, borderColor: colors.border }
                ]}
                value={title}
                onChangeText={setTitle}
                placeholder="Enter book title"
                placeholderTextColor={colors.text + '66'}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.text }]}>Author (Optional)</Text>
              <TextInput
                style={[
                  styles.input,
                  { backgroundColor: colors.cardBackground, color: colors.text, borderColor: colors.border }
                ]}
                value={author}
                onChangeText={setAuthor}
                placeholder="Enter author name"
                placeholderTextColor={colors.text + '66'}
              />
            </View>
          </View>
        )}

        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.button,
            styles.cancelButton,
            { backgroundColor: colors.secondaryButton }
          ]}
          onPress={() => router.back()}
          disabled={isLoading}
        >
          <Text style={[styles.buttonText, { color: colors.text }]}>Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            styles.uploadButton,
            { backgroundColor: colors.primaryButton },
            (!file || isLoading) && styles.disabledButton
          ]}
          onPress={handleUpload}
          disabled={!file || isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <Text style={styles.uploadButtonText}>Add to Library</Text>
          )}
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
  content: {
    flex: 1,
    padding: 24,
  } as ViewStyle,
  uploadArea: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  uploadText: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 8,
  } as TextStyle,
  uploadSubtext: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  } as TextStyle,
  filePreview: {
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  } as ViewStyle,
  fileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,
  fileDetails: {
    marginLeft: 12,
    flex: 1,
  } as ViewStyle,
  fileName: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 4,
  } as TextStyle,
  fileSize: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  } as TextStyle,
  formContainer: {
    marginTop: 16,
  } as ViewStyle,
  inputGroup: {
    marginBottom: 20,
  } as ViewStyle,
  label: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 8,
  } as TextStyle,
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    fontFamily: 'Inter-Regular',
  } as TextStyle,
  errorContainer: {
    backgroundColor: '#FFEBEE',
    padding: 16,
    borderRadius: 8,
    marginTop: 16,
  } as ViewStyle,
  errorText: {
    color: '#D32F2F',
    fontSize: 14,
    fontFamily: 'Inter-Regular',
  } as TextStyle,
  footer: {
    flexDirection: 'row',
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  } as ViewStyle,
  button: {
    flex: 1,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  cancelButton: {
    marginRight: 12,
  } as ViewStyle,
  uploadButton: {
    marginLeft: 12,
  } as ViewStyle,
  buttonText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  } as TextStyle,
  uploadButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  } as TextStyle,
  disabledButton: {
    opacity: 0.5,
  } as ViewStyle,
});