import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import GlassButton from '@/components/GlassButton';
import { CheckCircle } from 'lucide-react-native';

const ProfileScreen = () => {
  const predictionAccuracy = 80;

  return (
    <ThemedView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Image
            source={{ uri: 'https://randomuser.me/api/portraits/men/5.jpg' }}
            style={styles.profileImage}
          />
          <View style={styles.usernameContainer}>
            <Text style={styles.username}>VibeTrader</Text>
            <CheckCircle color="#3B82F6" size={24} />
          </View>
          <View style={styles.statsContainer}>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>1.2M</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>150</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
          </View>
          <View style={styles.accuracyContainer}>
            <Text style={styles.accuracyLabel}>Prediction Accuracy: {predictionAccuracy}%</Text>
            <View style={styles.progressBarBackground}>
              <View style={[styles.progressBar, { width: `${predictionAccuracy}%` }]} />
            </View>
          </View>
          <View style={styles.buttonContainer}>
            <GlassButton title="Edit Profile" onPress={() => {}} />
            <GlassButton title="Share Profile" onPress={() => {}} />
          </View>
        </View>
        {/* Add tabs for Posts, Shots, Saved here */}
      </ScrollView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F14',
  },
  header: {
    alignItems: 'center',
    padding: 24,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#3B82F6',
  },
  usernameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  username: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginRight: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '80%',
    marginTop: 16,
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#A0AEC0',
    fontSize: 14,
  },
  accuracyContainer: {
    width: '80%',
    marginTop: 24,
  },
  accuracyLabel: {
    color: 'white',
    fontSize: 16,
    marginBottom: 8,
  },
  progressBarBackground: {
    height: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 5,
  },
  progressBar: {
    height: 10,
    backgroundColor: '#10B981',
    borderRadius: 5,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 24,
  },
});

export default ProfileScreen;
