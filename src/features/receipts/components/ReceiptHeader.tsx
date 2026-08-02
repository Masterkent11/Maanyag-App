import React from 'react';
import { View, Text } from 'react-native';
import { Archive } from 'lucide-react-native';
import { useReceiptsQuery } from '../hooks/useReceiptsQuery';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { labels } from '../../../shared/constants/labels';
import { receiptStyles } from '../styles/receipt.styles';

export const ReceiptHeader: React.FC = () => {
  const { themeColors } = useAppTheme();
  const { totalCount } = useReceiptsQuery();

  return (
    <View style={receiptStyles.header}>
      <View style={receiptStyles.headerLeft}>
        <View style={receiptStyles.headerIconWrap}>
          <Archive size={22} color="#FFFFFF" strokeWidth={2.2} />
        </View>
        <View>
          <Text style={[receiptStyles.title, { color: themeColors.text }]}>{labels.receipts.screenTitle}</Text>
          <Text style={[receiptStyles.subtitle, { color: themeColors.subtext }]}>
            {labels.receipts.archivedCount(totalCount)}
          </Text>
        </View>
      </View>
    </View>
  );
};
