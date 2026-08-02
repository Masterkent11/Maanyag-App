import React from 'react';
import { SocialButton } from './SocialButton';
import { Apple } from 'lucide-react-native';
import { useAppTheme } from '../../../../shared/providers/ThemeProvider';

interface AppleButtonProps {
  onPress: () => void;
  disabled?: boolean;
  label?: string;
}

export const AppleButton: React.FC<AppleButtonProps> = ({
  onPress,
  disabled = false,
  label = 'Continue with Apple',
}) => {
  const { themeColors } = useAppTheme();

  return (
    <SocialButton
      label={label}
      icon={<Apple color={themeColors.text} size={20} />}
      onPress={onPress}
      disabled={disabled}
    />
  );
};
