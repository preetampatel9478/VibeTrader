import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';

type GlassButtonProps = {
  onPress: () => void;
  title: string;
};

const GlassButton = ({ onPress, title }: GlassButtonProps) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <BlurView intensity={80} tint="dark" style={styles.blurView}>
        <Text style={styles.text}>{title}</Text>
      </BlurView>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  blurView: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default GlassButton;