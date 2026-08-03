import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { radius } from '../../../shared/theme/radius';

interface AdvisoryPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const AdvisoryPagination: React.FC<AdvisoryPaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const { themeColors, isDark } = useAppTheme();

  if (totalPages <= 1) return null;

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity
        style={[
          styles.arrowBtn,
          {
            backgroundColor: isDark ? themeColors.card : '#FFFFFF',
            borderColor: themeColors.border,
            opacity: currentPage === 1 ? 0.35 : 1,
          },
        ]}
        disabled={currentPage === 1}
        onPress={() => onPageChange(currentPage - 1)}
        activeOpacity={0.7}
      >
        <ChevronLeft size={14} color={themeColors.text} />
      </TouchableOpacity>

      <View
        style={[
          styles.pillContainer,
          {
            backgroundColor: isDark ? themeColors.card : '#FFFFFF',
            borderColor: themeColors.border,
          },
        ]}
      >
        <View style={styles.dotsRow}>
          {Array.from({ length: totalPages }).map((_, idx) => {
            const pageNum = idx + 1;
            const isActive = pageNum === currentPage;
            return (
              <TouchableOpacity
                key={pageNum}
                style={[
                  styles.dotBase,
                  isActive
                    ? [styles.activePill, { backgroundColor: themeColors.primary }]
                    : { backgroundColor: isDark ? 'rgba(255,255,255,0.2)' : '#D6CFE0' },
                ]}
                onPress={() => onPageChange(pageNum)}
                activeOpacity={0.8}
              />
            );
          })}
        </View>
        <Text style={[styles.pageCounterText, { color: themeColors.subtext }]}>
          {currentPage} / {totalPages}
        </Text>
      </View>

      <TouchableOpacity
        style={[
          styles.arrowBtn,
          {
            backgroundColor: isDark ? themeColors.card : '#FFFFFF',
            borderColor: themeColors.border,
            opacity: currentPage === totalPages ? 0.35 : 1,
          },
        ]}
        disabled={currentPage === totalPages}
        onPress={() => onPageChange(currentPage + 1)}
        activeOpacity={0.7}
      >
        <ChevronRight size={14} color={themeColors.text} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
    marginBottom: 12,
  },
  arrowBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    height: 32,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dotBase: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  activePill: {
    width: 16,
    height: 6,
    borderRadius: radius.full,
  },
  pageCounterText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
