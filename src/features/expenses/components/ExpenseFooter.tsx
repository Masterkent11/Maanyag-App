import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button } from '../../../shared/ui/Button';
import { spacing } from '../../../shared/theme/spacing';

interface ExpenseFooterProps {
  onSave: () => void;
  onCancel: () => void;
  loading?: boolean;
  disabled?: boolean;
}

export const ExpenseFooter: React.FC<ExpenseFooterProps> = ({ onSave, onCancel, loading = false, disabled = false }) => {
  return (
    <View style={styles.container}>
      <Button
        title="Cancel"
        variant="outline"
        onPress={onCancel}
        disabled={loading}
        style={styles.cancelBtn}
      />
      <Button
        title="Save Expense"
        variant="primary"
        onPress={onSave}
        loading={loading}
        disabled={disabled || loading}
        style={styles.saveBtn}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
  cancelBtn: {
    flex: 1,
    marginRight: spacing.sm,
  },
  saveBtn: {
    flex: 2,
  },
});
