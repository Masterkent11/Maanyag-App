import { Share, Linking, Alert } from 'react-native';
import { PublicAdvisory } from '../domain/PublicAdvisory';
import { NotificationService } from '../../../core/notifications/NotificationService';

export class AdvisoryInteractionService {
  /**
   * Share advisory content to native share sheet
   */
  static async shareAdvisory(advisory: PublicAdvisory): Promise<void> {
    try {
      const message = `[${advisory.provider}] ${advisory.title}\nSchedule: ${advisory.advisory_date} (${advisory.time_window})\nAffected: ${advisory.affected_areas.join(', ')}\n\n${advisory.fullDetails}\n\nMaanyag Community App`;
      await Share.share({ title: advisory.title, message });
    } catch (e) {
      console.warn('[AdvisoryInteractionService] Error sharing advisory:', e);
    }
  }

  /**
   * Dial provider hotline with sanitized phone number
   */
  static async callProvider(contactNumber?: string): Promise<void> {
    if (!contactNumber) return;
    const sanitized = contactNumber.replace(/[^0-9+]/g, '');
    const url = `tel:${sanitized}`;
    const canOpen = await Linking.canOpenURL(url);
    if (canOpen) {
      await Linking.openURL(url);
    }
  }

  /**
   * Prompt reminder alert notification and schedule push notification
   */
  static showReminderAlert(advisoryTitle: string, isSetting: boolean, advisory?: PublicAdvisory): void {
    if (isSetting) {
      if (advisory) {
        NotificationService.scheduleAdvisoryNotification(advisory.title, advisory.provider, advisory.time_window);
      }
      Alert.alert(
        'Reminder Scheduled',
        `Maanyag will notify you before ${advisoryTitle} takes effect.`
      );
    }
  }
}
