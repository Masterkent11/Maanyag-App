import React, { useState } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { MapPin, Navigation, X, Check } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { radius } from '../../../shared/theme/radius';
import { BUKIDNON_MUNICIPALITIES, UserLocation } from '../../../shared/services/locationService';

interface LocationPickerModalProps {
  visible: boolean;
  currentLocation: UserLocation;
  isDetectingGPS: boolean;
  onClose: () => void;
  onSelectLocation: (loc: UserLocation) => void;
  onDetectGPS: () => Promise<UserLocation | null>;
}

export const LocationPickerModal: React.FC<LocationPickerModalProps> = ({
  visible,
  currentLocation,
  isDetectingGPS,
  onClose,
  onSelectLocation,
  onDetectGPS,
}) => {
  const { themeColors, isDark } = useAppTheme();
  const [selectedMunicipality, setSelectedMunicipality] = useState<string>(currentLocation.municipality || 'Maramag');
  const [selectedBarangay, setSelectedBarangay] = useState<string>(currentLocation.barangay || 'Brgy. Poblacion');

  const barangayList = BUKIDNON_MUNICIPALITIES[selectedMunicipality] || ['Poblacion'];

  const handleApply = () => {
    onSelectLocation({ municipality: selectedMunicipality, province: 'Bukidnon', barangay: selectedBarangay, isGPSDetected: false });
    onClose();
  };

  const handleGPS = async () => {
    const res = await onDetectGPS();
    if (res) {
      setSelectedMunicipality(res.municipality);
      setSelectedBarangay(res.barangay);
      onClose();
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={[styles.modalContent, { backgroundColor: isDark ? themeColors.card : '#FFFFFF' }]}>
          <View style={styles.header}>
            <View style={styles.headerTitleRow}>
              <MapPin size={20} color={themeColors.accent} />
              <Text style={[styles.title, { color: themeColors.text }]}>Set Community Location</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={20} color={themeColors.text} />
            </TouchableOpacity>
          </View>

          <Text style={[styles.subtitle, { color: themeColors.subtext }]}>
            Public utility advisories and local announcements will prioritize updates for your selected location.
          </Text>

          <TouchableOpacity
            style={[styles.gpsBanner, { backgroundColor: isDark ? 'rgba(255,138,101,0.12)' : '#FFF0EA' }]}
            onPress={handleGPS}
            disabled={isDetectingGPS}
            activeOpacity={0.8}
          >
            {isDetectingGPS ? <ActivityIndicator size="small" color={themeColors.accent} /> : <Navigation size={18} color={themeColors.accent} />}
            <View style={styles.gpsBannerTextGroup}>
              <Text style={[styles.gpsTitle, { color: themeColors.accent }]}>
                {isDetectingGPS ? 'Detecting Location...' : 'Use Current Device Location (GPS)'}
              </Text>
              <Text style={[styles.gpsSub, { color: themeColors.subtext }]}>Automatically detect your municipality in Bukidnon</Text>
            </View>
          </TouchableOpacity>

          <ScrollView style={styles.scrollBody} showsVerticalScrollIndicator={false}>
            <Text style={[styles.sectionLabel, { color: themeColors.text }]}>SELECT MUNICIPALITY / CITY</Text>
            <View style={styles.chipGrid}>
              {Object.keys(BUKIDNON_MUNICIPALITIES).map((muni) => {
                const isSelected = selectedMunicipality === muni;
                return (
                  <TouchableOpacity
                    key={muni}
                    style={[
                      styles.muniChip,
                      isSelected
                        ? { backgroundColor: themeColors.primary, borderColor: themeColors.primary }
                        : { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#F5EFFA', borderColor: 'transparent' },
                    ]}
                    onPress={() => {
                      setSelectedMunicipality(muni);
                      setSelectedBarangay(BUKIDNON_MUNICIPALITIES[muni]?.[0] || 'Poblacion');
                    }}
                  >
                    <Text style={[styles.muniText, { color: isSelected ? '#FFFFFF' : themeColors.text }]}>{muni}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={[styles.sectionLabel, { color: themeColors.text, marginTop: 16 }]}>
              SELECT BARANGAY IN {selectedMunicipality.toUpperCase()}
            </Text>
            <View style={styles.chipGrid}>
              {barangayList.map((brgy) => {
                const isSelected = selectedBarangay === brgy;
                return (
                  <TouchableOpacity
                    key={brgy}
                    style={[
                      styles.brgyChip,
                      isSelected
                        ? { backgroundColor: themeColors.accent, borderColor: themeColors.accent }
                        : { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#F8F6FA', borderColor: themeColors.border },
                    ]}
                    onPress={() => setSelectedBarangay(brgy)}
                  >
                    {isSelected && <Check size={12} color="#FFFFFF" />}
                    <Text style={[styles.brgyText, { color: isSelected ? '#FFFFFF' : themeColors.text }]}>{brgy}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>

          <TouchableOpacity style={[styles.applyBtn, { backgroundColor: themeColors.primary }]} onPress={handleApply} activeOpacity={0.8}>
            <Text style={styles.applyBtnText}>Confirm Location: {selectedMunicipality}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  modalContent: { borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 20, maxHeight: '85%' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { fontSize: 16, fontWeight: '800' },
  closeBtn: { padding: 4 },
  subtitle: { fontSize: 12, lineHeight: 17, marginTop: 6, marginBottom: 12 },
  gpsBanner: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: radius.md, marginBottom: 14 },
  gpsBannerTextGroup: { flex: 1 },
  gpsTitle: { fontSize: 13, fontWeight: '700' },
  gpsSub: { fontSize: 11 },
  scrollBody: { maxHeight: 320 },
  sectionLabel: { fontSize: 10, fontWeight: '800', letterSpacing: 0.6, marginBottom: 8 },
  chipGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  muniChip: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: radius.md, borderWidth: 1 },
  muniText: { fontSize: 12, fontWeight: '700' },
  brgyChip: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 6, borderRadius: radius.md, borderWidth: 1 },
  brgyText: { fontSize: 11, fontWeight: '600' },
  applyBtn: { minHeight: 46, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', marginTop: 14 },
  applyBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
});
