import { Alert } from 'react-native';

export interface DialogOptions {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  isDestructive?: boolean;
}

export class DialogService {
  static showAlert(title: string, message: string): void {
    Alert.alert(title, message);
  }

  static showConfirm(options: DialogOptions): void {
    Alert.alert(
      options.title,
      options.message,
      [
        {
          text: options.cancelText || 'Cancel',
          style: 'cancel',
          onPress: options.onCancel,
        },
        {
          text: options.confirmText || 'OK',
          style: options.isDestructive ? 'destructive' : 'default',
          onPress: options.onConfirm,
        },
      ],
      { cancelable: true }
    );
  }
}
