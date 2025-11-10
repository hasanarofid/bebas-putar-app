import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { colors, spacing, typography, borderRadius } from '../constants/theme';
import { Mix } from '../constants/dummyData';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.6;

interface MixCardProps {
  mix: Mix;
  onPress?: () => void;
}

export const MixCard: React.FC<MixCardProps> = ({ mix, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={[styles.imageContainer, { backgroundColor: mix.color }]}>
        <View style={styles.imagePlaceholder}>
          <Text style={styles.imageText}>🎧</Text>
        </View>
        <View style={styles.playButton}>
          <Text style={styles.playIcon}>▶</Text>
        </View>
        <View style={[styles.colorBar, { backgroundColor: mix.color }]} />
      </View>
      <Text style={styles.title}>{mix.title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    marginRight: spacing.md,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 0.85,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
    overflow: 'hidden',
    position: 'relative',
  },
  imagePlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.3,
  },
  imageText: {
    fontSize: 60,
  },
  playButton: {
    position: 'absolute',
    right: spacing.md,
    top: '50%',
    transform: [{ translateY: -20 }],
    width: 40,
    height: 40,
    borderRadius: borderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playIcon: {
    fontSize: 16,
    color: colors.text,
  },
  colorBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 4,
  },
  title: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
});

