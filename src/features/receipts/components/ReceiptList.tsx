import React from 'react';
import { FlatList } from 'react-native';
import { Archive } from 'lucide-react-native';
import { Receipt } from '../domain/Receipt';
import { ReceiptCard } from './ReceiptCard';
import { EmptyState } from '../../../shared/ui/EmptyState';
import { receiptStyles } from '../styles/receipt.styles';

interface ReceiptListProps {
  data: Receipt[];
}

export const ReceiptList: React.FC<ReceiptListProps> = ({ data }) => {
  if (data.length === 0) {
    return (
      <EmptyState
        icon={Archive}
        title="Walang naka-archive na resibo"
        subtitle="I-scan ang thermal receipt gamit ang Scan tab sa baba."
      />
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      contentContainerStyle={receiptStyles.list}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => <ReceiptCard item={item} />}
    />
  );
};
