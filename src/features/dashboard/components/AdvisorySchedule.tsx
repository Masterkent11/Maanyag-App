import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Calendar, Clock } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { radius } from '../../../shared/theme/radius';

interface AdvisoryScheduleProps {
  advisoryDate: string;
  timeWindow: string;
}

export const AdvisorySchedule: React.FC<AdvisoryScheduleProps> = ({ advisoryDate, timeWindow }) => {
  const { themeColors, isDark } = useAppTheme();

  return (
    <View style={[styles.scheduleCard, { backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : '#F9F7FB' }]}>
      <View style={styles.scheduleRow}>
        <Calendar size={15} color={themeColors.primary} />
        <View>
          <Text style={[styles.scheduleLabel, { color: themeColors.subtext }]}>EFFECTIVE DATE</Text>
          <Text style={[styles.scheduleValue, { color: themeColors.text }]}>{advisoryDate}</Text>
        </View>
      </View>
      <View style={styles.scheduleRow}>
        <Clock size={15} color={themeColors.accent} />
        <View>
          <Text style={[styles.scheduleLabel, { color: themeColors.subtext }]}>TIME WINDOW</Text>
          <Text style={[styles.scheduleValue, { color: themeColors.text }]}>{timeWindow}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  scheduleCard: {
    padding: 10,
    borderRadius: radius.md,
    gap: 8,
    marginVertical: 6,
  },
  scheduleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  scheduleLabel: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  scheduleValue: {
    fontSize: 12,
    fontWeight: '700',
  },
});
