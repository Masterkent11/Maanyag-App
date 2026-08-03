import React from 'react';
import { Modal, View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Phone } from 'lucide-react-native';
import { useAppTheme } from '../../../shared/providers/ThemeProvider';
import { radius } from '../../../shared/theme/radius';
import { PublicAdvisory } from '../domain/PublicAdvisory';
import { UserLocation } from '../../../shared/services/locationService';
import { useAdvisoryDetail } from '../hooks/useAdvisoryDetail';
import { AdvisoryHeader } from './AdvisoryHeader';
import { AdvisoryBadges } from './AdvisoryBadges';
import { AdvisorySchedule } from './AdvisorySchedule';
import { AffectedAreas } from './AffectedAreas';
import { AdvisoryImage } from './AdvisoryImage';
import { AdvisoryFooter } from './AdvisoryFooter';

interface AdvisoryDetailModalProps {
  advisory: PublicAdvisory | null;
  userLocation: UserLocation;
  onClose: () => void;
}

export const AdvisoryDetailModal: React.FC<AdvisoryDetailModalProps> = ({
  advisory,
  userLocation,
  onClose,
}) => {
  const { themeColors, isDark } = useAppTheme();
  const { isReminderSet, categoryConfig, areaBadges, toggleReminder, share, call } =
    useAdvisoryDetail(advisory, userLocation);

  if (!advisory) return null;

  return (
    <Modal visible={!!advisory} animationType="slide" presentationStyle="fullScreen" onRequestClose={onClose}>
      <SafeAreaView style={[styles.fullScreenContainer, { backgroundColor: isDark ? themeColors.bg : '#FFFFFF' }]}>
        <View style={styles.contentPadding}>
          <AdvisoryHeader
            provider={advisory.provider}
            postedAt={advisory.posted_at}
            CategoryIcon={categoryConfig.Icon}
            iconColor={categoryConfig.color}
            onClose={onClose}
          />

          <ScrollView style={styles.scrollBody} showsVerticalScrollIndicator={false}>
            <Text style={[styles.title, { color: themeColors.text }]}>{advisory.title}</Text>
            <AdvisoryBadges isStory={advisory.is_story} severity={advisory.severity} />
            <AdvisorySchedule advisoryDate={advisory.advisory_date} timeWindow={advisory.time_window} />
            <AdvisoryImage imageUrl={advisory.raw_image_url} />
            <AffectedAreas badges={areaBadges} />

            <Text style={[styles.sectionTitle, { color: themeColors.text }]}>ADVISORY DETAILS</Text>
            <Text style={[styles.fullDetailsText, { color: themeColors.subtext }]}>{advisory.fullDetails}</Text>

            {advisory.contact_number && (
              <TouchableOpacity style={styles.contactRow} onPress={call} activeOpacity={0.7}>
                <Phone size={15} color={themeColors.primary} />
                <Text style={[styles.contactText, { color: themeColors.primary }]}>
                  Provider Hotline: {advisory.contact_number}
                </Text>
              </TouchableOpacity>
            )}
          </ScrollView>

          <AdvisoryFooter
            isReminderSet={isReminderSet}
            onToggleReminder={toggleReminder}
            onShare={share}
          />
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  fullScreenContainer: { flex: 1 },
  contentPadding: { flex: 1, padding: 20 },
  scrollBody: { flex: 1 },
  title: { fontSize: 20, fontWeight: '800', lineHeight: 26 },
  sectionTitle: { fontSize: 11, fontWeight: '800', letterSpacing: 0.6, marginTop: 14, marginBottom: 6 },
  fullDetailsText: { fontSize: 14, lineHeight: 22 },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 14,
    padding: 12,
    backgroundColor: '#F5EFFA',
    borderRadius: radius.md,
  },
  contactText: { fontSize: 13, fontWeight: '700' },
});
