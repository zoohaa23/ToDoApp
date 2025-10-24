import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Calendar } from 'react-native-calendars';

export default function CalendarScreen() {
  const [tasks, setTasks] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [markedDates, setMarkedDates] = useState({});

  // Load tasks from storage
  useEffect(() => {
    const loadTasks = async () => {
      const saved = await AsyncStorage.getItem('tasks');
      if (saved) {
        const allTasks = JSON.parse(saved);
        setTasks(allTasks);

        // Mark dates with tasks
        const marks = {};
        allTasks.forEach(task => {
          marks[task.date] = { marked: true, dotColor: 'blue' };
        });
        setMarkedDates(marks);
      }
    };
    loadTasks();
  }, []);

  // Filter tasks for selected date
  const todayTasks = tasks.filter(task => task.date === selectedDate);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>📅 Calendar</Text>

      <Calendar
        onDayPress={day => setSelectedDate(day.dateString)}
        markedDates={{
          ...markedDates,
          [selectedDate]: { selected: true, selectedColor: '#007AFF' },
        }}
      />

      <Text style={styles.subheading}>Tasks for {selectedDate}</Text>
      {todayTasks.length === 0 ? (
        <Text style={styles.noTasks}>No tasks for this day!</Text>
      ) : (
        <FlatList
          data={todayTasks}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={styles.taskRow}>
              <Text style={[styles.taskText, item.completed && styles.completed]}>{item.text}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, backgroundColor:'#fff' },
  heading: { fontSize:26, fontWeight:'bold', marginBottom:10, textAlign:'center', color:'#007AFF' },
  subheading: { fontSize:20, marginTop:15, marginBottom:10 },
  noTasks: { fontSize:16, color:'gray', textAlign:'center' },
  taskRow: { padding:12, backgroundColor:'#f8f8f8', borderRadius:8, marginBottom:8 },
  taskText: { fontSize:16 },
  completed: { textDecorationLine:'line-through', color:'gray' },
});
