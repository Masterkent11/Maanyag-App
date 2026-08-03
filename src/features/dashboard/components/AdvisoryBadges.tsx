import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AdvisorySeverity } from '../domain/PublicAdvisory';
import { colors } from '../../../shared/theme/colors';

interface AdvisoryBadgesProps {
  isStory: boolean;
  severity: AdvisorySeverity;
}

export const AdvisoryBadges: React.FC<AdvisoryBadgesProps> = ({ isStory, severity }) => {
  const isUrgent = severity === 'urgent';
  const badgeColor = isUrgent ? colors.status.danger : colors.status.warning;

  return (
    <View style={styles.badgeRow}>
      {isStory && (
        <View style={[styles.storyBadge, { backgroundColor: isUrgent ? 'rgba(211,47,47,0.12)' : 'rgba(230,126,34,0.12)' }]}>
          <View style={[styles.storyDot, { backgroundColor: badgeColor }]} />
          <Text style={[styles.storyText, { color: badgeColor }]}>SCOOPED FROM FB STORY</Text>
        </View>
      )}
      <View style={[styles.severityBadge, { backgroundColor: isUrgent ? 'rgba(211,47,47,0.12)' : 'rgba(230,126,34,0.12)' }]}>
        <Text style={[styles.severityText, { color: badgeColor }]}>
          {severity.toUpperCase()} NOTICE
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginVertical: 8,
  },
  storyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  storyDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  storyText: {
    fontSize: 8,
    fontWeight: '800',
  },
  severityBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  severityText: {
    fontSize: 8,
    fontWeight: '800',
  },
});
