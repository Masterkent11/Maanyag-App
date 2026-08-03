import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import {
  Bell,
  Zap,
  Droplets,
  ShieldAlert,
  HardHat,
  ShoppingCart,
  Radio,
  SlidersHorizontal,
} from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';
import { useUserLocation } from '../../../shared/hooks/useUserLocation';
import { LocationBar } from './LocationBar';
import { LocationPickerModal } from './LocationPickerModal';
import { AdvisoryCard } from './AdvisoryCard';
import { AdvisoryDetailModal } from './AdvisoryDetailModal';
import { PublicAdvisory, AdvisoryCategory } from '../domain/PublicAdvisory';
import { SAMPLE_PUBLIC_ADVISORIES } from '../repositories/sampleAdvisories';

export const CommunityAnnouncementsSection: React.FC = () => {
  const { themeColors, isDark } = useAppTheme();
  const {
    location,
    filterMyLocationOnly,
    isDetectingGPS,
    changeLocation,
    detectGPS,
    toggleFilterMyLocationOnly,
  } = useUserLocation();

  const [selectedFilter, setSelectedFilter] = useState<AdvisoryCategory>('All');
  const [selectedAdvisory, setSelectedAdvisory] = useState<PublicAdvisory | null>(null);
  const [isPickerVisible, setIsPickerVisible] = useState<boolean>(false);

  const categoryFilters: { key: AdvisoryCategory; label: string; icon: any }[] = [
    { key: 'All', label: 'Lahat', icon: Bell },
    { key: 'Power', label: 'Kuryente', icon: Zap },
    { key: 'Water', label: 'Tubig', icon: Droplets },
    { key: 'Alert', label: 'Advisories', icon: ShieldAlert },
    { key: 'Road', label: 'Kalsada', icon: HardHat },
    { key: 'Grocery', label: 'Grocery SRP', icon: ShoppingCart },
  ];

  const filteredAdvisories = SAMPLE_PUBLIC_ADVISORIES.filter((item) => {
    if (selectedFilter !== 'All' && item.category !== selectedFilter) {
      return false;
    }
    if (filterMyLocationOnly) {
      const matchesMuni = item.affected_areas.some(
        (area) =>
          area.toLowerCase().includes(location.municipality.toLowerCase()) ||
          area.toLowerCase().includes(location.barangay.toLowerCase())
      );
      if (!matchesMuni) return false;
    }
    return true;
  });

  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <View style={styles.titleGroup}>
          <View style={[styles.radioIconBox, { backgroundColor: isDark ? 'rgba(255,138,101,0.12)' : '#FFF0EA' }]}>
            <Radio size={16} color={themeColors.accent} />
          </View>
          <View>
            <Text style={[styles.sectionTitle, { color: themeColors.text }]}>
              Community Bulletins & Utility Advisories
            </Text>
            <Text style={[styles.sectionSubtitle, { color: themeColors.subtext }]}>
              Automated updates from FIBECO, Water District, LGUs & DTI
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.filterToggleBtn, { backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : '#F5EFFA' }]}
          onPress={() => setIsPickerVisible(true)}
          activeOpacity={0.7}
        >
          <SlidersHorizontal size={15} color={themeColors.primary} />
        </TouchableOpacity>
      </View>

      <LocationBar
        location={location}
        filterMyLocationOnly={filterMyLocationOnly}
        activeCount={filteredAdvisories.length}
        isDetectingGPS={isDetectingGPS}
        onOpenPicker={() => setIsPickerVisible(true)}
        onToggleFilter={toggleFilterMyLocationOnly}
        onDetectGPS={detectGPS}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsScroll}>
        {categoryFilters.map((f) => {
          const isActive = selectedFilter === f.key;
          const ChipIcon = f.icon;
          return (
            <TouchableOpacity
              key={f.key}
              style={[
                styles.chip,
                isActive
                  ? { backgroundColor: themeColors.primary, borderColor: themeColors.primary }
                  : { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#F0EDF4', borderColor: 'transparent' },
              ]}
              onPress={() => setSelectedFilter(f.key)}
              activeOpacity={0.75}
            >
              <ChipIcon size={13} color={isActive ? '#FFFFFF' : themeColors.text} />
              <Text style={[styles.chipLabel, { color: isActive ? '#FFFFFF' : themeColors.text }]}>{f.label}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.feedContainer}>
        {filteredAdvisories.length > 0 ? (
          filteredAdvisories.map((advisory) => (
            <AdvisoryCard
              key={advisory._id}
              advisory={advisory}
              userLocation={location}
              onPress={(adv) => setSelectedAdvisory(adv)}
            />
          ))
        ) : (
          <View style={[styles.emptyCard, { backgroundColor: isDark ? themeColors.card : '#FFFFFF' }]}>
            <Bell size={24} color={themeColors.subtext} />
            <Text style={[styles.emptyTitle, { color: themeColors.text }]}>No Updates Found</Text>
            <Text style={[styles.emptySub, { color: themeColors.subtext }]}>
              There are no active public notices for {selectedFilter} in {location.municipality}.
            </Text>
            {filterMyLocationOnly && (
              <TouchableOpacity
                style={[styles.clearFilterBtn, { backgroundColor: themeColors.primary }]}
                onPress={() => toggleFilterMyLocationOnly(false)}
                activeOpacity={0.8}
              >
                <Text style={styles.clearFilterText}>Show All Bukidnon Updates</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>

      <AdvisoryDetailModal
        advisory={selectedAdvisory}
        userLocation={location}
        onClose={() => setSelectedAdvisory(null)}
      />

      <LocationPickerModal
        visible={isPickerVisible}
        currentLocation={location}
        isDetectingGPS={isDetectingGPS}
        onClose={() => setIsPickerVisible(false)}
        onSelectLocation={changeLocation}
        onDetectGPS={detectGPS}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginVertical: spacing.xs },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.md, marginBottom: 4 },
  titleGroup: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  radioIconBox: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  sectionTitle: { fontSize: typography.sizes.xs + 2, fontWeight: '800', letterSpacing: -0.2 },
  sectionSubtitle: { fontSize: 10, fontWeight: '500' },
  filterToggleBtn: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  chipsScroll: { paddingHorizontal: spacing.md, gap: 8, paddingVertical: 6 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.full, borderWidth: 1 },
  chipLabel: { fontSize: 11, fontWeight: '700' },
  feedContainer: { marginTop: spacing.xs },
  emptyCard: { marginHorizontal: spacing.md, padding: 24, borderRadius: radius.lg, alignItems: 'center', gap: 8 },
  emptyTitle: { fontSize: 14, fontWeight: '800' },
  emptySub: { fontSize: 12, textAlign: 'center', lineHeight: 18 },
  clearFilterBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: radius.md, marginTop: 6 },
  clearFilterText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
});
