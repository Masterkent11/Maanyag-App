import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MapPin, ChevronDown } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { UserLocation } from '../../../shared/services/locationService';

interface LocationBarProps {
  location: UserLocation;
  onOpenPicker: () => void;
}

export const LocationBar: React.FC<LocationBarProps> = ({ location, onOpenPicker }) => {
  const { themeColors, isDark } = useAppTheme();

  return (
    <TouchableOpacity
      style={[
        styles.pillContainer,
        {
          backgroundColor: isDark ? themeColors.card : '#FFFFFF',
          borderColor: themeColors.border,
        },
      ]}
      onPress={onOpenPicker}
      activeOpacity={0.8}
    >
      <View style={styles.leftGroup}>
        <MapPin size={16} color={themeColors.text} />
        <Text style={[styles.locationText, { color: themeColors.text }]}>
          {location.municipality}, {location.province}
        </Text>
      </View>

      <View style={styles.rightGroup}>
        <Text style={[styles.barangayText, { color: themeColors.accent }]}>{location.barangay}</Text>
        <ChevronDown size={14} color={themeColors.subtext} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  pillContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: spacing.md,
    marginVertical: 6,
    paddingHorizontal: 14,
    height: 42,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  locationText: {
    fontSize: 13,
    fontWeight: '800',
  },
  rightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  barangayText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
