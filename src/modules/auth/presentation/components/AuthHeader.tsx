import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { spacing, typography, border } from '../../../../shared/theme';

interface AuthHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBackPress?: () => void;
}

export const AuthHeader: React.FC<AuthHeaderProps> = ({
  title,
  subtitle,
  showBack = false,
  onBackPress,
}) => {
  const { themeColors } = useAppTheme();

  return (
    <View style={styles.container}>
      {showBack && onBackPress && (
        <TouchableOpacity
          style={[styles.backButton, { backgroundColor: themeColors.surface, borderColor: themeColors.border }]}
          onPress={onBackPress}
          activeOpacity={0.7}
        >
          <ChevronLeft color={themeColors.text} size={24} />
        </TouchableOpacity>
      )}
      <Text style={[styles.title, { color: themeColors.text }]}>{title}</Text>
      {subtitle ? <Text style={[styles.subtitle, { color: themeColors.subtext }]}>{subtitle}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.xl,
  },
  backButton: {
    marginBottom: spacing.md,
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: border.thin,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...typography.h1,
    letterSpacing: -0.5,
  },
  subtitle: {
    ...typography.body,
    marginTop: spacing.xs,
  },
});
