import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { colors, spacing, typography, borderRadius } from '../constants/theme';

const { width } = Dimensions.get('window');
const CARD_SIZE = width * 0.35;

interface AlbumCardProps {
  title: string;
  artist: string;
  image?: string;
  color?: string;
  onPress?: () => void;
}

export const AlbumCard: React.FC<AlbumCardProps> = ({
  title,
  artist,
  image,
  color = colors.primary,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={[styles.imageContainer, { backgroundColor: color }]}>
        <Text style={styles.imageText}>🎵</Text>
      </View>
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      <Text style={styles.artist} numberOfLines={1}>
        {artist}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CARD_SIZE,
    marginRight: spacing.md,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageText: {
    fontSize: 40,
  },
  title: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '600',
    marginBottom: spacing.xs / 2,
  },
  artist: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});

