import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Zap, Droplets, Wifi, Smartphone } from 'lucide-react-native';
import { useScanPipelineMutation } from '../hooks/useScanPipelineMutation';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { labels } from '../../../shared/constants/labels';
import { colors } from '../../../shared/theme/colors';
import { scannerStyles } from '../styles/scanner.styles';

const PRESETS = [
  { key: 'FIBECO' as const, label: 'FIBECO', sub: 'Kuryente', Icon: Zap, color: colors.utility.electricity, bg: '#FEF0EB' },
  { key: 'WATER' as const, label: 'Water District', sub: 'Tubig', Icon: Droplets, color: colors.utility.water, bg: '#F3ECF5' },
  { key: 'PLDT' as const, label: 'PLDT Fiber', sub: 'Internet', Icon: Wifi, color: colors.utility.internet, bg: '#EDE8EF' },
  { key: 'GCASH' as const, label: 'GCash', sub: 'Payment', Icon: Smartphone, color: colors.brand.plum, bg: '#EDE8EF' },
];

export const ScanPresetsControl: React.FC = () => {
  const { themeColors } = useAppTheme();
  const { scanPresetMutation } = useScanPipelineMutation();

  return (
    <View style={scannerStyles.controls}>
      <Text style={[scannerStyles.controlTitle, { color: themeColors.text }]}>{labels.scanner.scannerTitle}</Text>
      <Text style={[scannerStyles.controlSub, { color: themeColors.subtext }]}>{labels.scanner.scannerSub}</Text>

      <View style={scannerStyles.presetGrid}>
        {PRESETS.map((preset) => (
          <TouchableOpacity
            key={preset.key}
            style={[scannerStyles.presetBtn, { backgroundColor: preset.bg, borderColor: preset.color + '40' }]}
            onPress={() => scanPresetMutation.mutate(preset.key)}
            activeOpacity={0.75}
          >
            <View style={[scannerStyles.presetIconWrap, { backgroundColor: preset.color + '18' }]}>
              <preset.Icon size={20} color={preset.color} strokeWidth={2.2} />
            </View>
            <Text style={[scannerStyles.presetLabel, { color: themeColors.text }]}>{preset.label}</Text>
            <Text style={[scannerStyles.presetSub, { color: themeColors.subtext }]}>{preset.sub}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};
