import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { X } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';

interface AdvisoryHeaderProps {
  provider: string;
  postedAt: string;
  CategoryIcon: any;
  iconColor: string;
  onClose: () => void;
}

export const AdvisoryHeader: React.FC<AdvisoryHeaderProps> = ({
  provider,
  postedAt,
  CategoryIcon,
  iconColor,
  onClose,
}) => {
  const { themeColors, isDark } = useAppTheme();

  return (
    <View style={styles.header}>
      <View style={styles.providerRow}>
        <View style={[styles.iconCircle, { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : '#F5EFFA' }]}>
          <CategoryIcon size={18} color={iconColor} />
        </View>
        <View>
          <Text style={[styles.providerName, { color: themeColors.text }]}>{provider}</Text>
          <Text style={[styles.postedTime, { color: themeColors.subtext }]}>{postedAt}</Text>
        </View>
      </View>
      <TouchableOpacity onPress={onClose} style={styles.closeBtn} activeOpacity={0.7}>
        <X size={20} color={themeColors.text} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  providerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  providerName: {
    fontSize: 13,
    fontWeight: '800',
  },
  postedTime: {
    fontSize: 10,
  },
  closeBtn: {
    padding: 4,
  },
});
