import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraViewport } from '../../features/scanner/components/CameraViewport';
import { ReceiptReviewModal } from '../../features/scanner/components/ReceiptReviewModal';
import { useAppTheme } from '../../shared/providers/ThemeProvider';
import { scannerStyles } from '../../features/scanner/styles/scanner.styles';

export default function ScanScreen() {
  const { themeColors } = useAppTheme();

  return (
    <SafeAreaView style={[scannerStyles.container, { backgroundColor: themeColors.bg }]}>
      <CameraViewport />
      <ReceiptReviewModal />
    </SafeAreaView>
  );
}
