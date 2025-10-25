import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Switch, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Calendar } from 'react-native-calendars';

export default function HabitsScreen() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [habitsData, setHabitsData] = useState({});
  const habitsList = [
    { id: '1', name: 'Meditation' },
    { id: '2', name: 'Drink Water' },
    { id: '3', name: 'Sleep 8 hours' },
    { id: '4', name: 'Gym Workout' },
  ];

  useEffect(() => {
    const loadHabits = async () => {
      const saved = await AsyncStorage.getItem('habits');
      if (saved) setHabitsData(JSON.parse(saved));
    };
    loadHabits();
  }, []);

  const toggleHabit = async (habitId) => {
    const dateHabits = habitsData[selectedDate] || {};
    const updatedDateHabits = { ...dateHabits, [habitId]: !dateHabits[habitId] };
    const updatedHabitsData = { ...habitsData, [selectedDate]: updatedDateHabits };
    setHabitsData(updatedHabitsData);
    await AsyncStorage.setItem('habits', JSON.stringify(updatedHabitsData));
  };

  const dayHabits = habitsList.map(habit => ({
    ...habit,
    done: habitsData[selectedDate]?.[habit.id] || false
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>📅 Habits Tracker</Text>

      <Calendar
        onDayPress={day => setSelectedDate(day.dateString)}
        markedDates={{ [selectedDate]: { selected: true, selectedColor: '#007AFF' } }}
      />

      <Text style={styles.subheading}>Habits for {selectedDate}</Text>
      <FlatList
        data={dayHabits}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={[styles.text, item.done && styles.done]}>{item.name}</Text>
            <Switch
              value={item.done}
              onValueChange={() => toggleHabit(item.id)}
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={item.done ? '#007AFF' : '#f4f3f4'}
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, backgroundColor:'#fff' },
  heading: { fontSize:26, fontWeight:'bold', marginBottom:10,margin:25, textAlign:'center', color:'#007AFF' },
  subheading: { fontSize:20, marginTop:15, marginBottom:10 },
  row: { flexDirection:'row', justifyContent:'space-between', alignItems:'center', padding:15, marginBottom:10, backgroundColor:'#f8f8f8', borderRadius:8 },
  text: { fontSize:18 },
  done: { textDecorationLine:'line-through', color:'gray' },
});
