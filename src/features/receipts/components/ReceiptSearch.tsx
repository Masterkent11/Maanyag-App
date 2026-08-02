import React from 'react';
import { View } from 'react-native';
import { useReceiptStore } from '../store/receipt.store';
import { SearchBar } from '../../../shared/ui/SearchBar';
import { labels } from '../../../shared/constants/labels';
import { receiptStyles } from '../styles/receipt.styles';

export const ReceiptSearch: React.FC = () => {
  const searchQuery = useReceiptStore((s) => s.searchQuery);
  const setSearchQuery = useReceiptStore((s) => s.setSearchQuery);

  return (
    <View style={receiptStyles.searchBox}>
      <SearchBar
        placeholder={labels.receipts.searchPlaceholder}
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
    </View>
  );
};
