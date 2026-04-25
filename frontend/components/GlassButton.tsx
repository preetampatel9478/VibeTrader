import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

type GlassButtonProps = {
  onPress: () => void;
  title: string;
};

const GlassButton = ({ onPress, title }: GlassButtonProps) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: 'rgba(59, 130, 246, 0.3)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.5)',
  },
  text: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
});

export default GlassButton;