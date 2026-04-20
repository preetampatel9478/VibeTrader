import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { BlurView } from 'expo-blur';

const newsItems = [
  { id: '1', type: 'large', headline: 'Market Hits All-Time High as Tech Stocks Surge', source: 'Reuters', image: 'https://picsum.photos/seed/1/400/400' },
  { id: '2', type: 'medium', headline: 'Federal Reserve Announces Interest Rate Decision', source: 'Bloomberg', image: 'https://picsum.photos/seed/2/400/200' },
  { id: '3', type: 'small', headline: 'New Crypto Regulation Proposed', source: 'CoinDesk', image: 'https://picsum.photos/seed/3/200/200' },
  { id: '4', type: 'small', headline: 'Oil Prices Fluctuate Amid Geopolitical Tensions', source: 'Associated Press', image: 'https://picsum.photos/seed/4/200/200' },
];

const NewsPulse = () => {
  return (
    <View style={styles.container}>
      <View style={styles.newsTickerContainer}>
        <Text style={styles.newsTicker}>
          Breaking: VibeTrader raises $100M in Series A funding... Apple announces new Vision Pro 2...
        </Text>
      </View>
      <View style={styles.bentoGrid}>
        {newsItems.map((item) => (
          <View key={item.id} style={[styles.tile, styles[item.type]]}>
            <Image source={{ uri: item.image }} style={styles.tileImage} />
            <BlurView intensity={50} tint="dark" style={styles.textContainer}>
              <Text style={styles.headline}>{item.headline}</Text>
              <Text style={styles.source}>{item.source}</Text>
            </BlurView>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#0B0F14',
  },
  newsTickerContainer: {
    height: 30,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    borderRadius: 8,
    marginBottom: 16,
    overflow: 'hidden',
  },
  newsTicker: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    width: '200%', // For autoscrolling animation
  },
  bentoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  tile: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 10,
  },
  large: {
    width: '100%',
    height: 200,
  },
  medium: {
    width: '100%',
    height: 100,
  },
  small: {
    width: '48%',
    height: 100,
  },
  tileImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  textContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
  },
  headline: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  source: {
    color: '#A0AEC0',
    fontSize: 12,
    marginTop: 4,
  },
});

export default NewsPulse;