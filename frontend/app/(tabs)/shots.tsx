import React from 'react';
import { StyleSheet, FlatList, Dimensions } from 'react-native';
import VideoPlayer from '@/components/VideoPlayer';
import { ThemedView } from '@/components/themed-view';

const videos = [
  {
    id: '1',
    source: { uri: 'http://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4' },
    user: {
      username: 'TraderJoe',
      avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
    },
    caption: 'Check out this analysis on the latest market trends!',
    ticker: 'SPY',
  },
  {
    id: '2',
    source: { uri: 'http://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4' },
    user: {
      username: 'FinanceGal',
      avatar: 'https://randomuser.me/api/portraits/women/4.jpg',
    },
    caption: 'My thoughts on the new tech IPO.',
    ticker: 'AAPL',
  },
];

const { height } = Dimensions.get('window');

export default function ShotsScreen() {
  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={videos}
        renderItem={({ item }) => (
          <VideoPlayer
            source={item.source}
            user={item.user}
            caption={item.caption}
            ticker={item.ticker}
          />
        )}
        keyExtractor={(item) => item.id}
        pagingEnabled
        snapToInterval={height}
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
});
