import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Bell, BellRing, Calendar } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { PublicAdvisory } from '../domain/PublicAdvisory';
import { UserLocation } from '../../../shared/services/locationService';
import { AdvisoryCategoryConfig } from '../domain/advisoryCategoryConfig';
import { computeCountdown } from '../../../shared/hooks/useCountdown';

interface AdvisoryRowProps {
  advisory: PublicAdvisory;
  userLocation: UserLocation;
  onPress: (advisory: PublicAdvisory) => void;
  onToggleSubscribe: (advisory: PublicAdvisory) => void;
}

export const AdvisoryRow: React.FC<AdvisoryRowProps> = ({
  advisory,
  onPress,
  onToggleSubscribe,
}) => {
  const { themeColors, isDark } = useAppTheme();
  const catConfig = AdvisoryCategoryConfig.getConfig(advisory.category, themeColors);
  const CategoryIcon = catConfig.Icon;
  const countdown = computeCountdown(advisory.advisory_date, advisory.time_window);

  const isUrgent = advisory.severity === 'urgent';
  const isLive = countdown.status === 'live';

  return (
    <TouchableOpacity
      style={[
        styles.rowContainer,
        {
          backgroundColor: isDark ? themeColors.card : '#FFFFFF',
          borderColor: isUrgent
            ? colors.status.danger
            : isLive
            ? colors.status.warning
            : themeColors.border,
        },
        (isUrgent || isLive) && styles.urgentBorder,
      ]}
      onPress={() => onPress(advisory)}
      activeOpacity={0.8}
    >
      <View style={[styles.iconChip, { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#F5EFFA' }]}>
        <CategoryIcon size={18} color={catConfig.color} />
      </View>

      <View style={styles.infoGroup}>
        <Text style={[styles.title, { color: themeColors.text }]} numberOfLines={1}>
          {advisory.title}
        </Text>
        <Text style={[styles.areaText, { color: themeColors.subtext }]} numberOfLines={1}>
          {advisory.affected_areas.slice(0, 3).join(' · ')}
        </Text>
        <View style={styles.dateRow}>
          <Calendar size={11} color={themeColors.subtext} />
          <Text style={[styles.dateText, { color: themeColors.subtext }]}>{advisory.advisory_date}</Text>
        </View>
      </View>

      <View style={styles.rightGroup}>
        <View style={styles.statusBadgeRow}>
          {isUrgent && (
            <View style={[styles.badgePill, { backgroundColor: 'rgba(211,47,47,0.12)' }]}>
              <Text style={[styles.badgeText, { color: colors.status.danger }]}>Urgent</Text>
            </View>
          )}
          {isLive && (
            <Text style={[styles.liveText, { color: colors.status.danger }]}>Live now</Text>
          )}
          {!isUrgent && !isLive && (
            <Text style={[styles.statusText, { color: themeColors.text }]}>Active</Text>
          )}

          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              onToggleSubscribe(advisory);
            }}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            {advisory.isSubscribed ? (
              <BellRing size={16} color={themeColors.accent} />
            ) : (
              <Bell size={16} color={themeColors.subtext} />
            )}
          </TouchableOpacity>
        </View>

        <Text style={[styles.countdownText, { color: isLive ? colors.status.danger : themeColors.accent }]}>
          {countdown.countdownLabel}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: radius.md,
    borderWidth: 1,
    gap: 10,
  },
  urgentBorder: {
    borderWidth: 1.5,
  },
  iconChip: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoGroup: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 13,
    fontWeight: '800',
  },
  areaText: {
    fontSize: 11,
    fontWeight: '500',
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 1,
  },
  dateText: {
    fontSize: 10,
  },
  rightGroup: {
    alignItems: 'flex-end',
    gap: 2,
  },
  statusBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  badgePill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '800',
  },
  liveText: {
    fontSize: 11,
    fontWeight: '800',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  countdownText: {
    fontSize: 10,
    fontWeight: '700',
  },
});
