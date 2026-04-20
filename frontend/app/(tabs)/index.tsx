import React from 'react';
import { StyleSheet, SafeAreaView, FlatList } from 'react-native';
import OpinionCard from '@/components/OpinionCard';
import NewsPulse from '@/components/NewsPulse';
import { ThemedView } from '@/components/themed-view';

const opinions = [
  {
    id: '1',
    sentiment: 'Bullish',
    user: {
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      username: 'CryptoKing',
    },
    timestamp: '5m ago',
    ticker: 'BTC',
    opinion: 'Bitcoin is about to break out! To the moon! 🚀',
    insightTag: 'Technical Analysis',
  },
  {
    id: '2',
    sentiment: 'Bearish',
    user: {
      avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
      username: 'StockQueen',
    },
    timestamp: '1h ago',
    ticker: 'TSLA',
    opinion: 'Tesla is overvalued. I see a correction coming soon.',
  },
];

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <NewsPulse />
        <FlatList
          data={opinions}
          renderItem={({ item }) => <OpinionCard {...item} />}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
        />
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F14',
  },
  safeArea: {
    flex: 1,
  },
  listContainer: {
    paddingHorizontal: 16,
  },
});
