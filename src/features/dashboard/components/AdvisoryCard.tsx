import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Clock, Calendar, MapPin, Sparkles, Share2, Bell, BellCheck, ChevronRight } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { colors } from '../../../shared/theme/colors';
import { radius } from '../../../shared/theme/radius';
import { spacing } from '../../../shared/theme/spacing';
import { PublicAdvisory } from '../domain/PublicAdvisory';
import { UserLocation } from '../../../shared/services/locationService';
import { AdvisoryCategoryConfig } from '../domain/advisoryCategoryConfig';
import { AdvisoryMapper } from '../utils/advisory.mapper';
import { AdvisoryInteractionService } from '../services/AdvisoryInteractionService';

interface AdvisoryCardProps {
  advisory: PublicAdvisory;
  userLocation: UserLocation;
  onPress: (advisory: PublicAdvisory) => void;
}

export const AdvisoryCard: React.FC<AdvisoryCardProps> = ({ advisory, userLocation, onPress }) => {
  const { themeColors, isDark } = useAppTheme();
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);

  const isTargetingUserLocation = AdvisoryMapper.isAdvisoryTargetingLocation(advisory, userLocation);
  const catConfig = AdvisoryCategoryConfig.getConfig(advisory.category, themeColors);
  const CategoryIcon = catConfig.Icon;

  const handleShare = () => {
    AdvisoryInteractionService.shareAdvisory(advisory);
  };

  const handleToggleReminder = () => {
    const next = !isBookmarked;
    setIsBookmarked(next);
    AdvisoryInteractionService.showReminderAlert(advisory.title, next);
  };

  return (
    <TouchableOpacity
      style={[
        styles.cardContainer,
        {
          backgroundColor: isDark ? themeColors.card : '#FFFFFF',
          borderColor: isTargetingUserLocation ? themeColors.accent : themeColors.border,
        },
      ]}
      onPress={() => onPress(advisory)}
      activeOpacity={0.88}
    >
      <View style={[styles.categoryStrip, { backgroundColor: catConfig.color }]} />

      <View style={styles.cardContent}>
        <View style={styles.headerRow}>
          <View style={styles.providerInfo}>
            <View style={[styles.avatarCircle, { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#F5EFFA' }]}>
              <CategoryIcon size={15} color={catConfig.color} />
            </View>
            <View>
              <Text style={[styles.providerName, { color: themeColors.text }]}>{advisory.provider}</Text>
              <Text style={[styles.postedTime, { color: themeColors.subtext }]}>{advisory.posted_at}</Text>
            </View>
          </View>

          <View style={styles.badgeGroup}>
            {advisory.is_story && (
              <View style={styles.storyBadge}>
                <View style={styles.storyDot} />
                <Text style={styles.storyText}>FB STORY</Text>
              </View>
            )}
            <View style={[styles.severityBadge, { backgroundColor: advisory.severity === 'urgent' ? 'rgba(211,47,47,0.12)' : 'rgba(230,126,34,0.12)' }]}>
              <Text style={[styles.severityText, { color: advisory.severity === 'urgent' ? colors.status.danger : colors.status.warning }]}>
                {advisory.severity.toUpperCase()}
              </Text>
            </View>
          </View>
        </View>

        <Text style={[styles.advisoryTitle, { color: themeColors.text }]}>{advisory.title}</Text>

        {isTargetingUserLocation && (
          <View style={styles.locationMatchBanner}>
            <Sparkles size={12} color={themeColors.accent} />
            <Text style={[styles.locationMatchText, { color: themeColors.accent }]}>
              AFFECTS YOUR LOCATION ({userLocation.municipality.toUpperCase()})
            </Text>
          </View>
        )}

        <View style={styles.locationRow}>
          <MapPin size={12} color={themeColors.subtext} />
          <Text style={[styles.locationText, { color: themeColors.subtext }]} numberOfLines={1}>
            {advisory.affected_areas.join(' • ')}
          </Text>
        </View>

        <View style={[styles.scheduleBox, { backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : '#F9F7FB' }]}>
          <View style={styles.scheduleItem}>
            <Calendar size={12} color={themeColors.primary} />
            <Text style={[styles.scheduleValue, { color: themeColors.text }]}>{advisory.advisory_date}</Text>
          </View>
          <View style={styles.scheduleDivider} />
          <View style={styles.scheduleItem}>
            <Clock size={12} color={themeColors.accent} />
            <Text style={[styles.scheduleValue, { color: themeColors.text }]}>{advisory.time_window}</Text>
          </View>
        </View>

        {advisory.raw_image_url && (
          <View style={styles.imageBannerContainer}>
            <Image source={{ uri: advisory.raw_image_url }} style={styles.bannerImage} resizeMode="cover" />
          </View>
        )}

        <Text style={[styles.summaryText, { color: themeColors.subtext }]} numberOfLines={2}>
          {advisory.summary}
        </Text>

        <View style={[styles.cardFooter, { borderTopColor: themeColors.border }]}>
          <TouchableOpacity style={styles.footerAction} onPress={handleToggleReminder} activeOpacity={0.7}>
            {isBookmarked ? <BellCheck size={14} color={themeColors.accent} /> : <Bell size={14} color={themeColors.subtext} />}
            <Text style={[styles.footerActionText, { color: isBookmarked ? themeColors.accent : themeColors.subtext }]}>
              {isBookmarked ? 'Remind Set' : 'Remind Me'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.footerAction} onPress={handleShare} activeOpacity={0.7}>
            <Share2 size={14} color={themeColors.subtext} />
            <Text style={[styles.footerActionText, { color: themeColors.subtext }]}>Share</Text>
          </TouchableOpacity>

          <View style={styles.detailLink}>
            <Text style={[styles.detailLinkText, { color: themeColors.primary }]}>Full Details</Text>
            <ChevronRight size={14} color={themeColors.primary} />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: { flexDirection: 'row', marginHorizontal: spacing.md, marginBottom: spacing.sm, borderRadius: radius.lg, borderWidth: 1, overflow: 'hidden' },
  categoryStrip: { width: 5 },
  cardContent: { flex: 1, padding: spacing.md, gap: 7 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  providerInfo: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  avatarCircle: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  providerName: { fontSize: 12, fontWeight: '800' },
  postedTime: { fontSize: 10 },
  badgeGroup: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  storyBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(211,47,47,0.12)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  storyDot: { width: 5, height: 5, borderRadius: 2.5, backgroundColor: '#D32F2F' },
  storyText: { fontSize: 8, fontWeight: '800', color: '#D32F2F' },
  severityBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  severityText: { fontSize: 8, fontWeight: '800' },
  advisoryTitle: { fontSize: 14, fontWeight: '800', lineHeight: 19 },
  locationMatchBanner: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(255,138,101,0.12)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, alignSelf: 'flex-start' },
  locationMatchText: { fontSize: 9, fontWeight: '800', letterSpacing: 0.5 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  locationText: { fontSize: 11, fontWeight: '600', flex: 1 },
  scheduleBox: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 10, paddingVertical: 7, borderRadius: radius.md },
  scheduleItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  scheduleDivider: { width: 1, height: 12, backgroundColor: 'rgba(0,0,0,0.1)' },
  scheduleValue: { fontSize: 11, fontWeight: '700' },
  imageBannerContainer: { height: 110, borderRadius: radius.md, overflow: 'hidden' },
  bannerImage: { width: '100%', height: '100%' },
  summaryText: { fontSize: 12, lineHeight: 17 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8, borderTopWidth: 1 },
  footerAction: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  footerActionText: { fontSize: 11, fontWeight: '700' },
  detailLink: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  detailLinkText: { fontSize: 11, fontWeight: '800' },
});
