import React from 'react';
import { View, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Download, FileText } from 'lucide-react-native';
import { Expense } from '../../expenses/domain/Expense';
import { ExportService } from '../services/ExportService';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { spacing } from '../../../shared/theme/spacing';

interface ExportActionsProps {
  expenses: Expense[];
  totalSpent: number;
}

export const ExportActions: React.FC<ExportActionsProps> = ({ expenses, totalSpent }) => {
  const { themeColors } = useAppTheme();

  const handleExportCSV = async () => {
    try {
      const filePath = await ExportService.exportToCSV(expenses);
      Alert.alert('CSV Exported', `Report exported to:\n${filePath}`);
    } catch (err: any) {
      Alert.alert('Export Failed', err.message || 'Could not export CSV.');
    }
  };

  const handleExportPDF = async () => {
    try {
      const html = ExportService.generatePDFHTML(expenses, totalSpent);
      Alert.alert('PDF Report Ready', 'Generated PDF report payload.');
    } catch (err: any) {
      Alert.alert('PDF Export Failed', err.message || 'Could not export PDF.');
    }
  };

  return (
    <View style={styles.exportGroup}>
      <TouchableOpacity onPress={handleExportCSV} style={[styles.iconBtn, { backgroundColor: themeColors.surface }]} activeOpacity={0.7}>
        <Download size={18} color={themeColors.primary} />
      </TouchableOpacity>
      <TouchableOpacity onPress={handleExportPDF} style={[styles.iconBtn, { backgroundColor: themeColors.surface }]} activeOpacity={0.7}>
        <FileText size={18} color={themeColors.primary} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  exportGroup: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
