import React from 'react';
import { SocialButton } from './SocialButton';
import { Globe } from 'lucide-react-native';
import { colors } from '../../../../shared/theme';

interface GoogleButtonProps {
  onPress: () => void;
  disabled?: boolean;
  label?: string;
}

export const GoogleButton: React.FC<GoogleButtonProps> = ({
  onPress,
  disabled = false,
  label = 'Continue with Google',
}) => {
  return (
    <SocialButton
      label={label}
      icon={<Globe color={colors.brand.coral} size={20} />}
      onPress={onPress}
      disabled={disabled}
    />
  );
};
