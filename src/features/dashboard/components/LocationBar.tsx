import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { MapPin, Globe, Navigation, CheckCircle2, ChevronDown, Sparkles } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { UserLocation } from '../../../shared/services/locationService';

interface LocationBarProps {
  location: UserLocation;
  filterMyLocationOnly: boolean;
  activeCount: number;
  isDetectingGPS: boolean;
  onOpenPicker: () => void;
  onToggleFilter: (enabled: boolean) => void;
  onDetectGPS: () => void;
}

export const LocationBar: React.FC<LocationBarProps> = ({
  location,
  filterMyLocationOnly,
  activeCount,
  isDetectingGPS,
  onOpenPicker,
  onToggleFilter,
  onDetectGPS,
}) => {
  const { themeColors, isDark } = useAppTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isDark ? themeColors.card : '#FFFFFF',
          borderColor: themeColors.border,
        },
      ]}
    >
      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.locationSelector} onPress={onOpenPicker} activeOpacity={0.7}>
          <View style={styles.pinIconCircle}>
            <MapPin size={16} color={themeColors.accent} />
          </View>
          <View style={styles.locationTextGroup}>
            <View style={styles.labelRow}>
              <Text style={[styles.locationLabel, { color: themeColors.subtext }]}>CURRENT LOCATION</Text>
              {location.isGPSDetected && (
                <View style={styles.gpsBadge}>
                  <Sparkles size={9} color={themeColors.accent} />
                  <Text style={[styles.gpsBadgeText, { color: themeColors.accent }]}>GPS LIVE</Text>
                </View>
              )}
            </View>
            <View style={styles.cityRow}>
              <Text style={[styles.cityName, { color: themeColors.text }]}>
                {location.municipality}, {location.province}
              </Text>
              <Text style={[styles.barangayName, { color: themeColors.accent }]}>({location.barangay})</Text>
              <ChevronDown size={14} color={themeColors.subtext} />
            </View>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.gpsButton, { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : '#F5EFFA' }]}
          onPress={onDetectGPS}
          disabled={isDetectingGPS}
          activeOpacity={0.7}
        >
          {isDetectingGPS ? (
            <ActivityIndicator size="small" color={themeColors.primary} />
          ) : (
            <Navigation size={15} color={themeColors.primary} />
          )}
        </TouchableOpacity>
      </View>

      <View style={[styles.filterRow, { borderTopColor: themeColors.border }]}>
        <View style={styles.filterChipsContainer}>
          <TouchableOpacity
            style={[
              styles.filterChip,
              filterMyLocationOnly
                ? { backgroundColor: themeColors.primary, borderColor: themeColors.primary }
                : { backgroundColor: 'transparent', borderColor: themeColors.border },
            ]}
            onPress={() => onToggleFilter(true)}
            activeOpacity={0.7}
          >
            <MapPin size={12} color={filterMyLocationOnly ? '#FFFFFF' : themeColors.subtext} />
            <Text style={[styles.chipText, { color: filterMyLocationOnly ? '#FFFFFF' : themeColors.subtext }]}>
              {location.municipality} Only
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterChip,
              !filterMyLocationOnly
                ? { backgroundColor: themeColors.primary, borderColor: themeColors.primary }
                : { backgroundColor: 'transparent', borderColor: themeColors.border },
            ]}
            onPress={() => onToggleFilter(false)}
            activeOpacity={0.7}
          >
            <Globe size={12} color={!filterMyLocationOnly ? '#FFFFFF' : themeColors.subtext} />
            <Text style={[styles.chipText, { color: !filterMyLocationOnly ? '#FFFFFF' : themeColors.subtext }]}>
              All Bukidnon
            </Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.countBadge, { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#F0EDF4' }]}>
          <Text style={[styles.countBadgeText, { color: themeColors.text }]}>{activeCount} updates</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: spacing.md,
    marginTop: spacing.xs,
    marginBottom: spacing.xs,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locationSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  pinIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255, 138, 101, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationTextGroup: { flex: 1 },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  locationLabel: { fontSize: 9, fontWeight: '800', letterSpacing: 0.6 },
  gpsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(255, 138, 101, 0.12)',
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
  },
  gpsBadgeText: { fontSize: 8, fontWeight: '800' },
  cityRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 1 },
  cityName: { fontSize: 14, fontWeight: '800' },
  barangayName: { fontSize: 12, fontWeight: '600' },
  gpsButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
  },
  filterChipsContainer: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  chipText: { fontSize: 11, fontWeight: '700' },
  countBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  countBadgeText: { fontSize: 10, fontWeight: '800' },
});
