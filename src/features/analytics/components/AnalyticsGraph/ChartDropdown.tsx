import React from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import { ChevronDown, BarChart2, TrendingUp, PieChart as PieIcon } from 'lucide-react-native';
import { ChartType } from '../../domain/AnalyticsSummary';
import { CHART_TYPE_OPTIONS } from '../../utils/analytics.constants';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';
import { chartDropdownStyles } from '../../styles/chartDropdown.styles';

interface ChartDropdownProps {
  chartType: ChartType;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onSelectChartType: (type: ChartType) => void;
  primaryColor: string;
}

export const ChartDropdown: React.FC<ChartDropdownProps> = ({
  chartType,
  isOpen,
  onOpen,
  onClose,
  onSelectChartType,
  primaryColor,
}) => {
  const { themeColors } = useAppTheme();

  return (
    <>
      <TouchableOpacity
        style={[chartDropdownStyles.dropdownBtn, { borderColor: themeColors.border, backgroundColor: themeColors.bg }]}
        onPress={onOpen}
        activeOpacity={0.75}
      >
        <Text style={[chartDropdownStyles.dropdownText, { color: themeColors.text }]}>{chartType} Chart</Text>
        <ChevronDown size={16} color={themeColors.subtext} />
      </TouchableOpacity>

      <Modal visible={isOpen} transparent animationType="fade" onRequestClose={onClose}>
        <TouchableOpacity style={chartDropdownStyles.modalOverlay} activeOpacity={1} onPress={onClose}>
          <View style={[chartDropdownStyles.modalCard, { backgroundColor: themeColors.card }]}>
            <Text style={[chartDropdownStyles.modalTitle, { color: themeColors.text }]}>Select Graph View</Text>

            {CHART_TYPE_OPTIONS.map((type) => (
              <TouchableOpacity
                key={type}
                style={[
                  chartDropdownStyles.optionRow,
                  chartType === type && { backgroundColor: themeColors.bg },
                ]}
                onPress={() => {
                  onSelectChartType(type as ChartType);
                  onClose();
                }}
              >
                {type === 'Line' && <TrendingUp size={20} color={primaryColor} />}
                {type === 'Bar' && <BarChart2 size={20} color={primaryColor} />}
                {type === 'Pie' && <PieIcon size={20} color={primaryColor} />}
                <Text style={[chartDropdownStyles.optionLabel, { color: themeColors.text }]}>{type} Chart</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
};
