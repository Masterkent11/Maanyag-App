import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { ChevronLeft, MoreHorizontal } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { spacing } from '../../../shared/theme/spacing';

interface ExpenseHeaderProps {
  onBack?: () => void;
  title?: string;
  onMorePress?: () => void;
}

export const ExpenseHeader: React.FC<ExpenseHeaderProps> = ({ onBack, title = 'Add Expense', onMorePress }) => {
  const router = useRouter();
  const { themeColors } = useAppTheme();

  const handleBackPress = () => {
    if (onBack) {
      onBack();
    } else if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/expenses');
    }
  };

  return (
    <View style={[styles.headerBanner, { backgroundColor: themeColors.primary }]}>
      <StatusBar barStyle="light-content" />
      <View style={styles.topRow}>
        <TouchableOpacity onPress={handleBackPress} style={styles.iconBtn} activeOpacity={0.7} accessibilityLabel="Back">
          <ChevronLeft size={26} color="#FFFFFF" strokeWidth={2.5} />
        </TouchableOpacity>

        <Text style={styles.title}>{title}</Text>

        <TouchableOpacity onPress={onMorePress} style={styles.iconBtn} activeOpacity={0.7} accessibilityLabel="More options">
          <MoreHorizontal size={24} color="#FFFFFF" strokeWidth={2.2} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerBanner: {
    height: 140,
    paddingTop: 50,
    paddingHorizontal: spacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
});
