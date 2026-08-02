import { Camera } from 'expo-camera';
import * as Notifications from 'expo-notifications';
import { logger } from '../logger';

export interface PermissionStatus {
  camera: boolean;
  notifications: boolean;
}

export class PermissionsManager {
  static async requestCameraPermission(): Promise<boolean> {
    try {
      const { status } = await Camera.requestCameraPermissionsAsync();
      const granted = status === 'granted';
      logger.info('Camera permission request:', { granted });
      return granted;
    } catch (err) {
      logger.error('Failed to request camera permission', err);
      return false;
    }
  }

  static async requestNotificationPermission(): Promise<boolean> {
    try {
      const { status } = await Notifications.requestPermissionsAsync();
      const granted = status === 'granted';
      logger.info('Notification permission request:', { granted });
      return granted;
    } catch (err) {
      logger.error('Failed to request notification permission', err);
      return false;
    }
  }

  static async checkPermissions(): Promise<PermissionStatus> {
    const cameraStatus = await Camera.getCameraPermissionsAsync();
    const notificationStatus = await Notifications.getPermissionsAsync();

    return {
      camera: cameraStatus.granted,
      notifications: notificationStatus.granted,
    };
  }
}
