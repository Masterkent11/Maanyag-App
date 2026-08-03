import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Download, FileText } from 'lucide-react-native';
import { Expense } from '../../expenses/domain/Expense';
import { ExportService } from '../services/ExportService';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { analyticsStyles } from '../styles/analytics.styles';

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
      Alert.alert('PDF Report Ready', 'Generated PDF report html payload.');
    } catch (err: any) {
      Alert.alert('PDF Export Failed', err.message || 'Could not export PDF.');
    }
  };

  return (
    <View style={analyticsStyles.exportRow}>
      <TouchableOpacity
        onPress={handleExportCSV}
        style={[analyticsStyles.exportBtn, { backgroundColor: themeColors.surface }]}
        activeOpacity={0.7}
      >
        <Download size={18} color={themeColors.primary} />
        <Text style={[analyticsStyles.exportBtnText, { color: themeColors.primary }]}>Export CSV</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleExportPDF}
        style={[analyticsStyles.exportBtn, { backgroundColor: themeColors.primary }]}
        activeOpacity={0.7}
      >
        <FileText size={18} color="#FFFFFF" />
        <Text style={[analyticsStyles.exportBtnText, { color: '#FFFFFF' }]}>Export PDF</Text>
      </TouchableOpacity>
    </View>
  );
};
