import React from 'react';
import { SafeAreaView } from 'react-native';
import { CameraViewport } from '../../features/scanner/components/CameraViewport';
import { ScanPresetsControl } from '../../features/scanner/components/ScanPresetsControl';
import { ReceiptReviewModal } from '../../features/scanner/components/ReceiptReviewModal';
import { useAppTheme } from '../../shared/providers/ThemeProvider';
import { scannerStyles } from '../../features/scanner/styles/scanner.styles';

export default function ScanScreen() {
  const { themeColors } = useAppTheme();

  return (
    <SafeAreaView style={[scannerStyles.container, { backgroundColor: themeColors.bg }]}>
      <CameraViewport />
      <ScanPresetsControl />
      <ReceiptReviewModal />
    </SafeAreaView>
  );
}
