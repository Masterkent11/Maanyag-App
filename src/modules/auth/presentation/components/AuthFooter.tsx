import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { colors, spacing, typography } from '../../../../shared/theme';

interface AuthFooterProps {
  promptText: string;
  actionText: string;
  onActionPress: () => void;
}

export const AuthFooter: React.FC<AuthFooterProps> = ({
  promptText,
  actionText,
  onActionPress,
}) => {
  const { themeColors } = useAppTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.prompt, { color: themeColors.subtext }]}>{promptText} </Text>
      <TouchableOpacity onPress={onActionPress} activeOpacity={0.8}>
        <Text style={styles.action}>{actionText}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  prompt: {
    ...typography.caption,
  },
  action: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.brand.cta,
  },
});
