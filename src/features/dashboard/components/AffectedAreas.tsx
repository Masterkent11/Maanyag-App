import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MapPin } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { radius } from '../../../shared/theme/radius';
import { AreaMatchBadge } from '../utils/advisory.mapper';

interface AffectedAreasProps {
  badges: AreaMatchBadge[];
}

export const AffectedAreas: React.FC<AffectedAreasProps> = ({ badges }) => {
  const { themeColors, isDark } = useAppTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.sectionTitle, { color: themeColors.text }]}>AFFECTED AREAS & BARANGAYS</Text>
      <View style={styles.barangayWrap}>
        {badges.map((badge) => (
          <View
            key={badge.name}
            style={[
              styles.barangayBadge,
              badge.isUserLocation
                ? { backgroundColor: themeColors.accent, borderColor: themeColors.accent }
                : {
                    backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : '#F0EDF3',
                    borderColor: 'transparent',
                  },
            ]}
          >
            <MapPin size={11} color={badge.isUserLocation ? '#FFFFFF' : themeColors.subtext} />
            <Text style={[styles.barangayText, { color: badge.isUserLocation ? '#FFFFFF' : themeColors.text }]}>
              {badge.name}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 4,
  },
  sectionTitle: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
    marginTop: 10,
    marginBottom: 6,
  },
  barangayWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
  },
  barangayBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  barangayText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
