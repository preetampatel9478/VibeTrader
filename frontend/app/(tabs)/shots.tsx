import React from 'react';
import { StyleSheet, FlatList, Dimensions, View, Text } from 'react-native';
import { ThemedView } from '@/components/themed-view';

const videos = [
  {
    id: '1',
    user: {
      username: 'TraderJoe',
      avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
    },
    caption: 'Check out this analysis on the latest market trends!',
    ticker: 'SPY',
  },
  {
    id: '2',
    user: {
      username: 'FinanceGal',
      avatar: 'https://randomuser.me/api/portraits/women/4.jpg',
    },
    caption: 'My thoughts on the new tech IPO.',
    ticker: 'AAPL',
  },
];

const { height } = Dimensions.get('window');

const VideoPlaceholder = ({ user, caption, ticker }: any) => (
  <View style={styles.videoContainer}>
    <View style={styles.placeholderBg}>
      <Text style={styles.videoPlaceholder}>🎬</Text>
    </View>
    <View style={styles.overlay}>
      <View style={styles.userInfo}>
        <Text style={styles.username}>{user.username}</Text>
        <Text style={styles.followButton}>Follow</Text>
      </View>
      <Text style={styles.caption}>{caption}</Text>
      <Text style={styles.tickerTag}>#{ticker}</Text>
      <View style={styles.actions}>
        <Text style={styles.actionIcon}>❤️</Text>
        <Text style={styles.actionIcon}>💬</Text>
        <Text style={styles.actionIcon}>↗️</Text>
      </View>
    </View>
  </View>
);

export default function ShotsScreen() {
  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={videos}
        renderItem={({ item }) => <VideoPlaceholder {...item} />}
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
  videoContainer: {
    height,
    backgroundColor: 'black',
    justifyContent: 'flex-end',
  },
  placeholderBg: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoPlaceholder: {
    fontSize: 80,
  },
  overlay: {
    padding: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    justifyContent: 'space-between',
  },
  username: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  followButton: {
    borderWidth: 1,
    borderColor: 'white',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    color: 'white',
  },
  caption: {
    color: 'white',
    fontSize: 14,
    marginBottom: 4,
  },
  tickerTag: {
    color: '#3B82F6',
    fontWeight: 'bold',
    marginBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    gap: 16,
  },
  actionIcon: {
    fontSize: 24,
  },
});
