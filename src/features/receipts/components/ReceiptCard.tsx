import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronRight, CheckCircle2, Clock } from 'lucide-react-native';
import { Receipt } from '../domain/Receipt';
import { useReceiptStore } from '../store/receipt.store';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { CategoryIcon, categoryToBillCategory, inferCategoryFromMerchant } from '../../../shared/ui/CategoryIcon';
import { CurrencyText } from '../../../shared/ui/CurrencyText';
import { colors } from '../../../shared/theme/colors';
import { receiptStyles } from '../styles/receipt.styles';

export const ReceiptCard: React.FC<{ item: Receipt }> = ({ item }) => {
  const { themeColors } = useAppTheme();
  const setSelectedReceipt = useReceiptStore((s) => s.setSelectedReceipt);

  const category =
    categoryToBillCategory(item.parsedJson?.category) !== 'default'
      ? categoryToBillCategory(item.parsedJson?.category)
      : inferCategoryFromMerchant(item.merchant);

  const isSynced = item.syncStatus === 'SYNCED';

  return (
    <TouchableOpacity
      onPress={() => setSelectedReceipt(item)}
      activeOpacity={0.7}
      style={[receiptStyles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
    >
      <CategoryIcon category={category} compact />
      <View style={receiptStyles.cardBody}>
        <Text style={[receiptStyles.merchant, { color: themeColors.text }]} numberOfLines={1}>
          {item.merchant || 'Unknown Merchant'}
        </Text>
        <Text style={[receiptStyles.sub, { color: themeColors.subtext }]} numberOfLines={1}>
          Ref: {item.referenceNumber || 'N/A'} · {item.date}
        </Text>
        <View style={receiptStyles.syncRow}>
          {isSynced ? (
            <CheckCircle2 size={12} color={colors.brand.mauve} strokeWidth={2.5} />
          ) : (
            <Clock size={12} color={colors.brand.coral} strokeWidth={2.5} />
          )}
          <Text style={[receiptStyles.syncText, { color: isSynced ? colors.brand.mauve : colors.brand.coral }]}>
            {item.syncStatus}
          </Text>
        </View>
      </View>
      <View style={receiptStyles.cardRight}>
        <CurrencyText amount={item.amount || 0} style={receiptStyles.amount} />
        <ChevronRight size={16} color={colors.neutral.gray} strokeWidth={2} />
      </View>
    </TouchableOpacity>
  );
};
