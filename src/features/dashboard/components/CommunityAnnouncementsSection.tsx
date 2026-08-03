import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { Zap, Droplets, AlertTriangle, ShoppingCart, Bell, ChevronRight, X, Clock, MapPin, ShieldAlert } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';

export type CategoryFilter = 'All' | 'Power' | 'Water' | 'Alert' | 'Grocery';

export interface AnnouncementItem {
  id: string;
  category: 'Power' | 'Water' | 'Alert' | 'Grocery';
  title: string;
  provider: string;
  summary: string;
  fullDetails: string;
  affectedAreas?: string;
  timeAgo: string;
  effectiveDate: string;
  severity: 'urgent' | 'warning' | 'info';
  isPinned?: boolean;
}

const SAMPLE_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann_1',
    category: 'Power',
    title: 'FIBECO Scheduled Power Interruption',
    provider: 'FIBECO Electric Co-op',
    summary: 'Line upgrading & transformer replacement affecting Maramag & Valencia Sub-offices.',
    fullDetails: 'FIBECO announces a 9-hour power interruption to perform preventive maintenance and pole replacement along the main transmission lines.',
    affectedAreas: 'Maramag, Valencia City, Don Carlos, & Pangantucan',
    timeAgo: '10 mins ago',
    effectiveDate: 'Aug 10, 2026 (8:00 AM - 5:00 PM)',
    severity: 'urgent',
    isPinned: true,
  },
  {
    id: 'ann_2',
    category: 'Water',
    title: 'Bukidnon Water District Main Pipe Maintenance',
    provider: 'Bukidnon Water District',
    summary: 'Temporary low water pressure to zero water supply due to main valve repair.',
    fullDetails: 'Emergency repair of 12-inch main line pipeline at Poblacion pumping station. Residents are advised to store sufficient water.',
    affectedAreas: 'Brgy. Poblacion, Brgy. 1 to 4',
    timeAgo: '1 hr ago',
    effectiveDate: 'Aug 5, 2026 (1:00 PM - 6:00 PM)',
    severity: 'warning',
  },
  {
    id: 'ann_3',
    category: 'Alert',
    title: 'LGU Advisory: Southwest Monsoon Heavy Rainfall',
    provider: 'PDRRMO / LGU Alert',
    summary: 'Yellow rainfall advisory raised. Monitor low-lying river areas for flash floods.',
    fullDetails: 'PDRRMO advises all residents in riverbank communities to remain vigilant. Heavy to intense rains expected throughout the afternoon.',
    affectedAreas: 'Pulangi River Corridor & Low-lying Barangays',
    timeAgo: '2 hrs ago',
    effectiveDate: 'Active Notice',
    severity: 'urgent',
  },
  {
    id: 'ann_4',
    category: 'Grocery',
    title: 'Weekly Basic Commodity Suggested Retail Prices (SRP)',
    provider: 'DTI Bukidnon Field Office',
    summary: 'Updated SRP for rice, canned goods, cooking oil, and sugar in major supermarkets.',
    fullDetails: 'DTI releases the updated Price Guide for consumers. Canned goods & local rice prices remain stable across major Bukidnon grocery hubs.',
    affectedAreas: 'Valencia & Malaybalay Public Markets',
    timeAgo: 'Yesterday',
    effectiveDate: 'Effective Aug 1-15, 2026',
    severity: 'info',
  },
];

export const CommunityAnnouncementsSection: React.FC = () => {
  const { themeColors, isDark } = useAppTheme();
  const [selectedFilter, setSelectedFilter] = useState<CategoryFilter>('All');
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<AnnouncementItem | null>(null);

  const filters: { key: CategoryFilter; label: string; icon: any }[] = [
    { key: 'All', label: 'Lahat', icon: Bell },
    { key: 'Power', label: '⚡ Kuryente', icon: Zap },
    { key: 'Water', label: '💧 Tubig', icon: Droplets },
    { key: 'Alert', label: '🚨 Advisories', icon: AlertTriangle },
    { key: 'Grocery', label: '🛒 Grocery SRP', icon: ShoppingCart },
  ];

  const filteredItems = SAMPLE_ANNOUNCEMENTS.filter((item) => {
    if (selectedFilter === 'All') return true;
    return item.category === selectedFilter;
  });

  const getSeverityBadgeColor = (severity: 'urgent' | 'warning' | 'info') => {
    if (severity === 'urgent') return colors.status.danger;
    if (severity === 'warning') return '#E67E22';
    return colors.brand.plum;
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Power':
        return <Zap size={16} color="#E67E22" />;
      case 'Water':
        return <Droplets size={16} color="#2980B9" />;
      case 'Alert':
        return <ShieldAlert size={16} color={colors.status.danger} />;
      case 'Grocery':
        return <ShoppingCart size={16} color="#27AE60" />;
      default:
        return <Bell size={16} color={colors.brand.coral} />;
    }
  };

  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.headerRow}>
        <View style={styles.titleGroup}>
          <Bell size={18} color={colors.brand.coral} />
          <Text style={[styles.sectionTitle, { color: themeColors.text }]}>Community & Utility Bulletins</Text>
        </View>
        <Text style={[styles.bulletinCount, { color: themeColors.subtext }]}>{SAMPLE_ANNOUNCEMENTS.length} updates</Text>
      </View>

      {/* Category Filter Chips Carousel */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
        {filters.map((f) => {
          const isActive = selectedFilter === f.key;
          return (
            <TouchableOpacity
              key={f.key}
              style={[
                styles.filterChip,
                { backgroundColor: isActive ? colors.brand.plum : isDark ? 'rgba(255,255,255,0.06)' : '#F0EDF1' },
              ]}
              onPress={() => setSelectedFilter(f.key)}
              activeOpacity={0.75}
            >
              <Text style={[styles.filterText, { color: isActive ? '#FFFFFF' : themeColors.text }]}>{f.label}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Announcement Items List */}
      <View style={styles.listContainer}>
        {filteredItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.card,
              { backgroundColor: themeColors.card, borderColor: themeColors.border },
              item.isPinned && styles.pinnedBorder,
            ]}
            onPress={() => setSelectedAnnouncement(item)}
            activeOpacity={0.8}
          >
            <View style={styles.cardHeader}>
              <View style={styles.categoryBadgeRow}>
                <View style={styles.iconCircle}>{getCategoryIcon(item.category)}</View>
                <View>
                  <Text style={[styles.providerText, { color: themeColors.subtext }]}>{item.provider}</Text>
                  <Text style={[styles.timeAgo, { color: themeColors.subtext }]}>{item.timeAgo}</Text>
                </View>
              </View>

              <View style={[styles.severityBadge, { backgroundColor: getSeverityBadgeColor(item.severity) + '15' }]}>
                <Text style={[styles.severityText, { color: getSeverityBadgeColor(item.severity) }]}>
                  {item.severity.toUpperCase()}
                </Text>
              </View>
            </View>

            <Text style={[styles.itemTitle, { color: themeColors.text }]}>{item.title}</Text>
            <Text style={[styles.itemSummary, { color: themeColors.subtext }]} numberOfLines={2}>
              {item.summary}
            </Text>

            <View style={styles.cardFooter}>
              <View style={styles.dateGroup}>
                <Clock size={12} color={themeColors.subtext} />
                <Text style={[styles.dateText, { color: themeColors.subtext }]}>{item.effectiveDate}</Text>
              </View>
              <ChevronRight size={16} color={themeColors.subtext} />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Announcement Detail Modal */}
      <Modal
        visible={!!selectedAnnouncement}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedAnnouncement(null)}
      >
        {selectedAnnouncement && (
          <View style={styles.modalOverlay}>
            <View style={[styles.modalContent, { backgroundColor: themeColors.card }]}>
              {/* Modal Header */}
              <View style={styles.modalHeader}>
                <View style={styles.modalCategoryGroup}>
                  {getCategoryIcon(selectedAnnouncement.category)}
                  <Text style={[styles.modalProvider, { color: themeColors.subtext }]}>
                    {selectedAnnouncement.provider}
                  </Text>
                </View>
                <TouchableOpacity onPress={() => setSelectedAnnouncement(null)} style={styles.closeBtn}>
                  <X size={20} color={themeColors.text} />
                </TouchableOpacity>
              </View>

              {/* Title & Date */}
              <Text style={[styles.modalTitle, { color: themeColors.text }]}>{selectedAnnouncement.title}</Text>

              <View style={styles.metaRow}>
                <View style={styles.metaItem}>
                  <Clock size={14} color={colors.brand.coral} />
                  <Text style={[styles.metaText, { color: themeColors.text }]}>{selectedAnnouncement.effectiveDate}</Text>
                </View>

                {selectedAnnouncement.affectedAreas && (
                  <View style={styles.metaItem}>
                    <MapPin size={14} color={colors.brand.plum} />
                    <Text style={[styles.metaText, { color: themeColors.text }]}>{selectedAnnouncement.affectedAreas}</Text>
                  </View>
                )}
              </View>

              {/* Body Details */}
              <Text style={[styles.modalBody, { color: themeColors.subtext }]}>{selectedAnnouncement.fullDetails}</Text>

              {/* Dismiss Action Button */}
              <TouchableOpacity
                style={[styles.dismissBtn, { backgroundColor: colors.brand.primary }]}
                onPress={() => setSelectedAnnouncement(null)}
                activeOpacity={0.8}
              >
                <Text style={styles.dismissBtnText}>Naintindihan (Got it)</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.sm,
    gap: spacing.xs,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  titleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  bulletinCount: {
    fontSize: typography.sizes.xs,
    fontWeight: '500',
  },
  filterScroll: {
    paddingHorizontal: spacing.md,
    gap: 8,
    paddingVertical: 4,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterText: {
    fontSize: typography.sizes.xs,
    fontWeight: '700',
  },
  listContainer: {
    paddingHorizontal: spacing.md,
    gap: spacing.xs,
    marginTop: 4,
  },
  card: {
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: spacing.xxs,
  },
  pinnedBorder: {
    borderColor: colors.brand.coral,
    borderWidth: 1.5,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.04)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  providerText: {
    fontSize: 11,
    fontWeight: '700',
  },
  timeAgo: {
    fontSize: 10,
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  severityText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  itemTitle: {
    fontSize: typography.sizes.xs + 1,
    fontWeight: '700',
    marginTop: 2,
  },
  itemSummary: {
    fontSize: typography.sizes.xs,
    lineHeight: 18,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
    paddingTop: 6,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(0,0,0,0.06)',
  },
  dateGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dateText: {
    fontSize: 11,
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
    gap: 12,
    minHeight: 320,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalCategoryGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  modalProvider: {
    fontSize: 13,
    fontWeight: '700',
  },
  closeBtn: {
    padding: 4,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 24,
  },
  metaRow: {
    gap: 6,
    marginVertical: 4,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metaText: {
    fontSize: 13,
    fontWeight: '600',
  },
  modalBody: {
    fontSize: 14,
    lineHeight: 22,
    marginVertical: 6,
  },
  dismissBtn: {
    minHeight: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  dismissBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
