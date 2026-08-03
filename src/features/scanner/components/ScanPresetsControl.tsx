import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Zap, Droplets, Wifi, Smartphone } from 'lucide-react-native';
import { useScanPipelineMutation } from '../hooks/useScanPipelineMutation';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';

const PRESETS = [
  { key: 'FIBECO' as const, label: 'FIBECO', Icon: Zap, color: colors.brand.coral },
  { key: 'WATER' as const, label: 'Water District', Icon: Droplets, color: colors.brand.mauve },
  { key: 'PLDT' as const, label: 'PLDT Fiber', Icon: Wifi, color: colors.brand.primary },
  { key: 'GCASH' as const, label: 'GCash', Icon: Smartphone, color: colors.status.info },
];

export const ScanPresetsControl: React.FC = () => {
  const { themeColors, isDark } = useAppTheme();
  const { scanPresetMutation } = useScanPipelineMutation();

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: themeColors.subtext }]}>QUICK PRESETS</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollRow}>
        {PRESETS.map((preset) => (
          <TouchableOpacity
            key={preset.key}
            style={[
              styles.presetChip,
              {
                backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : '#F5EFFA',
                borderColor: themeColors.border,
              },
            ]}
            onPress={() => scanPresetMutation.mutate(preset.key)}
            activeOpacity={0.75}
          >
            <preset.Icon size={14} color={preset.color} strokeWidth={2.2} />
            <Text style={[styles.chipText, { color: themeColors.text }]}>{preset.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.xs,
    gap: 4,
  },
  title: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
    paddingHorizontal: spacing.md,
  },
  scrollRow: {
    paddingHorizontal: spacing.md,
    gap: 8,
    alignItems: 'center',
    paddingVertical: 4,
  },
  presetChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
