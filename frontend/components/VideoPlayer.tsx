import React, { useRef, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Image } from 'react-native';
import { Video, ResizeMode } from 'expo-av';

type VideoPlayerProps = {
  source: any;
  user: {
    username: string;
    avatar: string;
  };
  caption: string;
  ticker: string;
};

const VideoPlayer = ({ source, user, caption, ticker }: VideoPlayerProps) => {
  const video = useRef(null);
  const [status, setStatus] = useState({});

  return (
    <View style={styles.container}>
      <Video
        ref={video}
        style={styles.video}
        source={source}
        useNativeControls={false}
        resizeMode={ResizeMode.COVER}
        isLooping
        onPlaybackStatusUpdate={setStatus}
      />
      <View style={styles.overlay}>
        <View style={styles.bottomSection}>
          <View style={styles.bottomLeftSection}>
            <View style={styles.userInfo}>
              <Image source={{ uri: user.avatar }} style={styles.avatar} />
              <Text style={styles.username}>{user.username}</Text>
              <TouchableOpacity style={styles.followButton}>
                <Text style={styles.followButtonText}>Follow</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.caption}>{caption}</Text>
            <Text style={styles.tickerTag}>#{ticker}</Text>
          </View>
          <View style={styles.bottomRightSection}>
            <TouchableOpacity style={styles.iconContainer}>
              <Text style={styles.videoIcon}>❤️</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconContainer}>
              <Text style={styles.videoIcon}>💬</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconContainer}>
              <Text style={styles.videoIcon}>↗️</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  video: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
  },
  bottomSection: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  bottomLeftSection: {
    flex: 4,
  },
  bottomRightSection: {
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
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
    fontSize: 16,
  },
  followButton: {
    marginLeft: 12,
    borderWidth: 1,
    borderColor: 'white',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  followButtonText: {
    color: 'white',
    fontSize: 14,
  },
  caption: {
    color: 'white',
    fontSize: 14,
    marginBottom: 4,
  },
  tickerTag: {
    color: '#3B82F6',
    fontWeight: 'bold',
  },
  iconContainer: {
    marginBottom: 20,
  },
  videoIcon: {
    fontSize: 30,
  },
});

export default VideoPlayer;