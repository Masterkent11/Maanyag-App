import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LucideIcon } from 'lucide-react-native';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { spacing, typography } from '../../../../shared/theme';

interface FeatureItemProps {
  icon: LucideIcon;
  iconColor: string;
  title: string;
}

export const FeatureItem: React.FC<FeatureItemProps> = ({ icon: Icon, iconColor, title }) => {
  const { themeColors } = useAppTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.iconWrapper, { backgroundColor: iconColor + '18' }]}>
        <Icon size={18} color={iconColor} strokeWidth={2.2} />
      </View>
      <Text style={[styles.title, { color: themeColors.text }]}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.xs + 1,
  },
  iconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  title: {
    ...typography.body,
    fontWeight: '600',
    flex: 1,
  },
});
