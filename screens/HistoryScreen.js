// screens/HistoryScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Calendar } from 'react-native-calendars';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HistoryScreen() {
  const [markedDates, setMarkedDates] = useState({});
  const [selectedMood, setSelectedMood] = useState(null);

  useEffect(() => {
    const loadMoods = async () => {
      try {
        const keys = await AsyncStorage.getAllKeys();
        const entries = await AsyncStorage.multiGet(keys);
        const marks = {};
        entries.forEach(([dateStr, mood]) => {
          if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
            marks[dateStr] = {
              marked: true,
              dotColor: '#4f46e5',
              mood: mood,
              customStyles: {
                container: { backgroundColor: '#fef9c3', borderRadius: 4 },
                text: { color: '#333' }
              }
            };
          }
        });
        setMarkedDates(marks);
      } catch (e) {
        console.error('Error loading moods:', e);
      }
    };
    loadMoods();
  }, []);

  const handleDayPress = (day) => {
    const mood = markedDates[day.dateString]?.mood;
    setSelectedMood(mood ? `Mood on ${day.dateString}: ${mood}` : `No mood saved on ${day.dateString}`);
  };

  return (
    <View style={styles.container}>
      <Calendar
        markingType={'custom'}
        markedDates={markedDates}
        onDayPress={handleDayPress}
        theme={{
          selectedDayBackgroundColor: '#4f46e5',
          todayTextColor: '#4f46e5',
          arrowColor: '#4f46e5',
          textDayFontWeight: '500',
          textMonthFontSize: 20,
          textMonthFontWeight: 'bold',
        }}
      />
      {selectedMood && <Text style={styles.moodText}>{selectedMood}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f9fafb' },
  moodText: { marginTop: 12, fontSize: 16, textAlign: 'center', color: '#333' },
});

