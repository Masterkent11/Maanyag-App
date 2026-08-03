import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import {
  Bell,
  Zap,
  Droplets,
  ShieldAlert,
  HardHat,
  ShoppingCart,
  ChevronDown,
  ChevronUp,
} from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { useUserLocation } from '../../../shared/hooks/useUserLocation';
import { LocationBar } from './LocationBar';
import { LocationPickerModal } from './LocationPickerModal';
import { AdvisoryRow } from './AdvisoryRow';
import { AdvisoryDetailModal } from './AdvisoryDetailModal';
import { PublicAdvisory, AdvisoryCategory } from '../domain/PublicAdvisory';
import { SAMPLE_PUBLIC_ADVISORIES } from '../repositories/sampleAdvisories';
import { AdvisoryInteractionService } from '../services/AdvisoryInteractionService';

const INITIAL_VISIBLE_COUNT = 3;

export const CommunityAnnouncementsSection: React.FC = () => {
  const { themeColors, isDark } = useAppTheme();
  const { location, isDetectingGPS, changeLocation, detectGPS } = useUserLocation();

  const [selectedFilter, setSelectedFilter] = useState<AdvisoryCategory>('All');
  const [selectedAdvisory, setSelectedAdvisory] = useState<PublicAdvisory | null>(null);
  const [isPickerVisible, setIsPickerVisible] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [advisoriesList, setAdvisoriesList] = useState<PublicAdvisory[]>(SAMPLE_PUBLIC_ADVISORIES);

  const categoryFilters: { key: AdvisoryCategory; label: string; icon: any }[] = [
    { key: 'All', label: 'Lahat', icon: Bell },
    { key: 'Power', label: 'Kuryente', icon: Zap },
    { key: 'Water', label: 'Tubig', icon: Droplets },
    { key: 'Alert', label: 'Advisories', icon: ShieldAlert },
    { key: 'Road', label: 'Kalsada', icon: HardHat },
    { key: 'Grocery', label: 'Grocery SRP', icon: ShoppingCart },
  ];

  const handleToggleSubscribe = (advisory: PublicAdvisory) => {
    setAdvisoriesList((prev) =>
      prev.map((item) =>
        item._id === advisory._id ? { ...item, isSubscribed: !item.isSubscribed } : item
      )
    );
    AdvisoryInteractionService.showReminderAlert(advisory.title, !advisory.isSubscribed, advisory);
  };

  const filteredAdvisories = advisoriesList.filter((item) => {
    if (selectedFilter !== 'All' && item.category !== selectedFilter) return false;
    return true;
  });

  const visibleAdvisories = isExpanded
    ? filteredAdvisories
    : filteredAdvisories.slice(0, INITIAL_VISIBLE_COUNT);

  const hasMore = filteredAdvisories.length > INITIAL_VISIBLE_COUNT;

  return (
    <View style={styles.container}>
      <LocationBar location={location} onOpenPicker={() => setIsPickerVisible(true)} />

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
              onPress={() => {
                setSelectedFilter(f.key);
                setIsExpanded(false);
              }}
              activeOpacity={0.75}
            >
              <ChipIcon size={13} color={isActive ? '#FFFFFF' : themeColors.text} />
              <Text style={[styles.chipLabel, { color: isActive ? '#FFFFFF' : themeColors.text }]}>{f.label}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.feedContainer}>
        {visibleAdvisories.length > 0 ? (
          visibleAdvisories.map((advisory) => (
            <AdvisoryRow
              key={advisory._id}
              advisory={advisory}
              userLocation={location}
              onPress={(adv) => setSelectedAdvisory(adv)}
              onToggleSubscribe={handleToggleSubscribe}
            />
          ))
        ) : (
          <View style={[styles.emptyCard, { backgroundColor: isDark ? themeColors.card : '#FFFFFF' }]}>
            <Bell size={24} color={themeColors.subtext} />
            <Text style={[styles.emptyTitle, { color: themeColors.text }]}>No Updates Found</Text>
            <Text style={[styles.emptySub, { color: themeColors.subtext }]}>
              There are no active public notices for {selectedFilter} in {location.municipality}.
            </Text>
          </View>
        )}
      </View>

      {hasMore && (
        <TouchableOpacity
          style={[
            styles.expandToggleBtn,
            {
              backgroundColor: isDark ? themeColors.card : '#FFFFFF',
              borderColor: themeColors.border,
            },
          ]}
          onPress={() => setIsExpanded(!isExpanded)}
          activeOpacity={0.8}
        >
          <Text style={[styles.expandText, { color: themeColors.primary }]}>
            {isExpanded ? 'Show Less' : `View All (${filteredAdvisories.length}) Advisories`}
          </Text>
          {isExpanded ? (
            <ChevronUp size={14} color={themeColors.primary} />
          ) : (
            <ChevronDown size={14} color={themeColors.primary} />
          )}
        </TouchableOpacity>
      )}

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
  container: { marginVertical: spacing.xxs },
  chipsScroll: { paddingHorizontal: spacing.md, gap: 8, paddingVertical: 4 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.full, borderWidth: 1 },
  chipLabel: { fontSize: 11, fontWeight: '700' },
  feedContainer: { marginTop: spacing.xs },
  emptyCard: { marginHorizontal: spacing.md, padding: 24, borderRadius: radius.lg, alignItems: 'center', gap: 8 },
  emptyTitle: { fontSize: 14, fontWeight: '800' },
  emptySub: { fontSize: 12, textAlign: 'center', lineHeight: 18 },
  expandToggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginHorizontal: spacing.md,
    marginTop: 4,
    marginBottom: 8,
    paddingVertical: 8,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  expandText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
