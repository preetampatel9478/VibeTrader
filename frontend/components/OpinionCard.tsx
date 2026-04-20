import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Heart, MessageCircle, Share2, Bookmark } from 'lucide-react-native';

type Sentiment = 'Bullish' | 'Bearish';

type OpinionCardProps = {
  sentiment: Sentiment;
  user: {
    avatar: string;
    username: string;
  };
  timestamp: string;
  ticker: string;
  opinion: string;
  insightTag?: string;
};

const OpinionCard = ({
  sentiment,
  user,
  timestamp,
  ticker,
  opinion,
  insightTag,
}: OpinionCardProps) => {
  const isBullish = sentiment === 'Bullish';
  const gradientColors = isBullish
    ? ['#10B981', '#3B82F6']
    : ['#EF4444', '#F59E0B'];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientBorder}
      >
        <BlurView intensity={100} tint="dark" style={styles.card}>
          <View style={styles.topRow}>
            <Image source={{ uri: user.avatar }} style={styles.avatar} />
            <Text style={styles.username}>{user.username}</Text>
            <Text style={styles.timestamp}>{timestamp}</Text>
            <View style={[styles.sentimentBadge, isBullish ? styles.bullish : styles.bearish]}>
              <Text style={styles.sentimentText}>{sentiment}</Text>
            </View>
          </View>
          <View style={styles.contentArea}>
            <Text style={styles.ticker}>{ticker}</Text>
            <Text style={styles.opinion}>{opinion}</Text>
            {insightTag && <Text style={styles.insightTag}>{insightTag}</Text>}
          </View>
          <View style={styles.bottomRow}>
            <Heart color="white" size={20} />
            <MessageCircle color="white" size={20} />
            <Share2 color="white" size={20} />
            <Bookmark color="white" size={20} />
          </View>
        </BlurView>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    overflow: 'hidden',
    marginVertical: 8,
  },
  gradientBorder: {
    padding: 2,
  },
  card: {
    borderRadius: 18,
    overflow: 'hidden',
    padding: 16,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  username: {
    color: 'white',
    fontWeight: 'bold',
    flex: 1,
  },
  timestamp: {
    color: '#A0AEC0',
    fontSize: 12,
    marginHorizontal: 8,
  },
  sentimentBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  bullish: {
    backgroundColor: 'rgba(16, 185, 129, 0.3)',
  },
  bearish: {
    backgroundColor: 'rgba(239, 68, 68, 0.3)',
  },
  sentimentText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  contentArea: {
    marginBottom: 12,
  },
  ticker: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  opinion: {
    color: '#E2E8F0',
    fontSize: 16,
    marginTop: 4,
  },
  insightTag: {
    color: '#3B82F6',
    fontSize: 12,
    marginTop: 8,
    fontStyle: 'italic',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
});

export default OpinionCard;