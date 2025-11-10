import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
} from 'react-native';
import { colors, spacing, typography, borderRadius } from '../constants/theme';

interface SocialButtonProps {
  provider: 'google' | 'facebook' | 'apple';
  onPress: () => void;
}

export const SocialButton: React.FC<SocialButtonProps> = ({
  provider,
  onPress,
}) => {
  const getProviderInfo = () => {
    switch (provider) {
      case 'google':
        return {
          text: 'Continue with Google',
          icon: 'G',
          iconColor: '#4285F4',
        };
      case 'facebook':
        return {
          text: 'Continue with Facebook',
          icon: 'f',
          iconColor: '#1877F2',
        };
      case 'apple':
        return {
          text: 'Continue with Apple',
          icon: '🍎',
          iconColor: '#FFFFFF',
        };
      default:
        return {
          text: 'Continue',
          icon: '?',
          iconColor: colors.primary,
        };
    }
  };

  const { text, icon, iconColor } = getProviderInfo();

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={[styles.iconContainer, { backgroundColor: iconColor }]}>
        <Text style={styles.iconText}>{icon}</Text>
      </View>
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    minHeight: 52,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  iconText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  text: {
    ...typography.body,
    color: colors.text,
    flex: 1,
  },
});

