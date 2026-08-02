import React from 'react';
import { View, Text } from 'react-native';
import { ScanLine, Camera } from 'lucide-react-native';
import { labels } from '../../../shared/constants/labels';
import { colors } from '../../../shared/theme/colors';
import { scannerStyles } from '../styles/scanner.styles';

export const CameraViewport: React.FC = () => {
  return (
    <View style={scannerStyles.cameraViewport}>
      <View style={scannerStyles.cornerTL} />
      <View style={scannerStyles.cornerTR} />
      <View style={scannerStyles.cornerBL} />
      <View style={scannerStyles.cornerBR} />

      <View style={scannerStyles.scanFrame}>
        <View style={scannerStyles.scanIconWrap}>
          <ScanLine size={40} color={colors.brand.coral} strokeWidth={1.8} />
        </View>
        <Text style={scannerStyles.frameText}>{labels.scanner.framePrompt}</Text>
        <View style={scannerStyles.cameraHint}>
          <Camera size={14} color="rgba(255,255,255,0.6)" strokeWidth={2} />
          <Text style={scannerStyles.cameraHintText}>Camera preview coming soon</Text>
        </View>
      </View>
    </View>
  );
};
