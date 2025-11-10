import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { colors, spacing, typography, borderRadius } from '../constants/theme';
import { Playlist } from '../constants/dummyData';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - spacing.lg * 3) / 2;

interface PlaylistCardProps {
  playlist: Playlist;
  onPress?: () => void;
}

export const PlaylistCard: React.FC<PlaylistCardProps> = ({
  playlist,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.imageContainer}>
        <View style={[styles.imagePlaceholder, { backgroundColor: playlist.color }]}>
          <Text style={styles.imageText}>🎵</Text>
        </View>
      </View>
      <Text style={styles.title} numberOfLines={1}>
        {playlist.title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    marginBottom: spacing.md,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1,
    marginBottom: spacing.sm,
  },
  imagePlaceholder: {
    flex: 1,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageText: {
    fontSize: 40,
  },
  title: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '500',
  },
});

