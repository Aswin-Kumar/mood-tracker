// screens/HomeScreen.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Button, Alert, ScrollView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

// your emojis
const emojis = [
  '😀','😃','😄','😁','😆','😅','😂','🤣','😊','😇',
  '🙂','🙃','😉','😌','😍','🥰','😘','😗','😙','😚',
  '😋','😛','😜','🤪','🤨','🧐','🤓','😎','🥳','🤩'
];

export default function HomeScreen() {
  const [selectedMood, setSelectedMood] = useState(null);
  const navigation = useNavigation();

  const saveMood = async (mood) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      await AsyncStorage.setItem(today, mood);
      setSelectedMood(mood);
      Alert.alert('Saved!', `Your mood "${mood}" for today is saved.`);
    } catch (e) {
      console.error('Error saving mood:', e);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>😄 How do you feel today?</Text>

      <ScrollView contentContainerStyle={styles.emojiGrid}>
        {emojis.map((emoji) => (
          <TouchableOpacity 
            key={emoji} 
            onPress={() => saveMood(emoji)}
            style={styles.emojiCard}
            activeOpacity={0.7}
          >
            <Text style={styles.emoji}>{emoji}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.buttonWrap}>
        <Button title="📅 View History" onPress={() => navigation.navigate('History')} />
      </View>

      {selectedMood && (
        <Text style={styles.selected}>Today's mood: {selectedMood}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 40, backgroundColor: '#f9fafb' },
  title: { fontSize: 26, fontWeight: '600', textAlign: 'center', marginBottom: 16, color: '#333' },
  emojiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingBottom: 16,
  },
  emojiCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    width: 60, height: 60,
    margin: 6,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width:0, height:2 }, shadowRadius: 4 },
      android: { elevation: 3 }
    })
  },
  emoji: { fontSize: 30 },
  buttonWrap: { marginTop: 12, marginBottom: 12 },
  selected: { textAlign: 'center', fontSize: 18, color: '#555', marginTop: 8 }
});

