import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraViewport } from '../../features/scanner/components/CameraViewport';
import { ReceiptReviewModal } from '../../features/scanner/components/ReceiptReviewModal';
import { useScannerStore } from '../../features/scanner/store/scanner.store';
import { useCameraCapturePipeline } from '../../features/scanner/hooks/useCameraCapturePipeline';
import { useAppTheme } from '../../shared/providers/ThemeProvider';
import { colors } from '../../shared/theme/colors';
import { scannerStyles } from '../../features/scanner/styles/scanner.styles';

export default function ScanScreen() {
  const { themeColors } = useAppTheme();
  const isProcessing = useScannerStore((s) => s.isProcessing);
  useCameraCapturePipeline();

  return (
    <SafeAreaView style={[scannerStyles.container, { backgroundColor: themeColors.bg }]}>
      <CameraViewport />
      {isProcessing && (
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color={colors.brand.coral} />
            <Text style={styles.loadingText}>Analyzing Receipt...</Text>
            <Text style={styles.loadingSubText}>Running OCR & AI parsing</Text>
          </View>
        </View>
      )}
      <ReceiptReviewModal />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loadingOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(10, 6, 16, 0.82)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 30,
  },
  loadingBox: {
    paddingHorizontal: 28,
    paddingVertical: 24,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 14,
  },
  loadingSubText: {
    color: 'rgba(255, 255, 255, 0.65)',
    fontSize: 12,
    marginTop: 4,
  },
});
