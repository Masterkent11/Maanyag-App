import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { radius } from '../../../shared/theme/radius';

interface AdvisoryImageProps {
  imageUrl?: string;
}

export const AdvisoryImage: React.FC<AdvisoryImageProps> = ({ imageUrl }) => {
  if (!imageUrl) return null;

  return (
    <View style={styles.imageContainer}>
      <Image source={{ uri: imageUrl }} style={styles.scrapedImage} resizeMode="cover" />
    </View>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    height: 160,
    borderRadius: radius.md,
    overflow: 'hidden',
    marginVertical: 8,
  },
  scrapedImage: {
    width: '100%',
    height: '100%',
  },
});
