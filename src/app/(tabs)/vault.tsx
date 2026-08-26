import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useReceiptsQuery } from '../../features/receipts/hooks/useReceiptsQuery';
import { ReceiptHeader } from '../../features/receipts/components/ReceiptHeader';
import { ReceiptSearch } from '../../features/receipts/components/ReceiptSearch';
import { ReceiptList } from '../../features/receipts/components/ReceiptList';
import { ReceiptDetailModal } from '../../features/receipts/components/ReceiptDetailModal';
import { useAppTheme } from '../../shared/providers/ThemeProvider';
import { receiptStyles } from '../../features/receipts/styles/receipt.styles';

export default function VaultScreen() {
  const { themeColors } = useAppTheme();
  const { receipts } = useReceiptsQuery();

  return (
    <SafeAreaView style={[receiptStyles.container, { backgroundColor: themeColors.bg }]}>
      <ReceiptHeader />
      <ReceiptSearch />
      <ReceiptList data={receipts} />
      <ReceiptDetailModal />
    </SafeAreaView>
  );
}
