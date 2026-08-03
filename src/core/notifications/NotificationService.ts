import * as Notifications from 'expo-notifications';
import { logger } from '../logger';

// Configure default notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export class NotificationService {
  /**
   * Schedules bill due notifications (7 days before, 3 days before, due today)
   */
  static async scheduleBillReminders(billerName: string, amount: number, dueDateStr: string): Promise<string[]> {
    try {
      const dueDate = new Date(dueDateStr);
      const now = new Date();
      const notificationIds: string[] = [];

      const formattedAmount = `₱${amount.toLocaleString('en-PH', { minimumFractionDigits: 2 })}`;

      // Schedules: 7 days before, 3 days before, due day
      const reminders = [
        { daysBefore: 7, title: 'Bill Reminder (7 Days Left)', body: `${billerName} bill of ${formattedAmount} is due in 7 days.` },
        { daysBefore: 3, title: 'Bill Due Soon (3 Days Left)', body: `Don't forget: ${billerName} bill of ${formattedAmount} is due in 3 days.` },
        { daysBefore: 0, title: 'Bill Due Today!', body: `Action Required: Your ${billerName} bill of ${formattedAmount} is due today.` },
      ];

      for (const rem of reminders) {
        const triggerDate = new Date(dueDate);
        triggerDate.setDate(triggerDate.getDate() - rem.daysBefore);
        triggerDate.setHours(9, 0, 0, 0); // 9:00 AM alert

        if (triggerDate > now) {
          const id = await Notifications.scheduleNotificationAsync({
            content: {
              title: rem.title,
              body: rem.body,
              data: { billerName, amount, dueDateStr },
            },
            trigger: triggerDate as any,
          });
          notificationIds.push(id);
          logger.info(`Scheduled notification for ${billerName}`, { triggerDate, id });
        }
      }

      return notificationIds;
    } catch (error) {
      logger.error('Failed to schedule bill notifications', error as Error);
      return [];
    }
  }

  /**
   * Schedules public utility advisory alert notification
   */
  static async scheduleAdvisoryNotification(title: string, provider: string, timeWindow: string): Promise<string> {
    try {
      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title: `📢 ${provider}: ${title}`,
          body: `Advisory schedule: ${timeWindow}. Click for details.`,
          data: { provider, title },
        },
        trigger: { seconds: 10 } as any,
      });
      logger.info(`Scheduled advisory notification for ${title}`, { id });
      return id;
    } catch (error) {
      logger.warn('Failed to schedule advisory notification', { error });
      return '';
    }
  }

  static async cancelNotification(id: string): Promise<void> {
    try {
      await Notifications.cancelScheduledNotificationAsync(id);
    } catch (err) {
      logger.warn('Failed to cancel notification', { err });
    }
  }
}
