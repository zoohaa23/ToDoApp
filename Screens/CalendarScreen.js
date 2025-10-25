import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Calendar } from 'react-native-calendars';
import { useTheme } from '../context/ThemeContext';

export default function CalendarScreen() {
  const { isDarkMode } = useTheme();
  const [tasks, setTasks] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [markedDates, setMarkedDates] = useState({});
  const [task, setTask] = useState('');
  const [taskDate, setTaskDate] = useState(selectedDate);

  // Load tasks from storage and listen for changes
  useEffect(() => {
    const loadTasks = async () => {
      try {
        console.log('CalendarScreen - Loading tasks...');
        const saved = await AsyncStorage.getItem('tasks');
        console.log('CalendarScreen - Raw data from storage:', saved);
        
        if (saved) {
          const allTasks = JSON.parse(saved);
          console.log('CalendarScreen - Parsed tasks:', allTasks);
          setTasks(allTasks);

          // Mark dates with tasks
          const marks = {};
          allTasks.forEach(task => {
            console.log('CalendarScreen - Processing task:', task);
            console.log('CalendarScreen - Task date:', task.date);
            
            if (task.date) {
              marks[task.date] = { 
                marked: true, 
                dotColor: task.completed ? 'green' : 'blue',
                selected: task.date === selectedDate,
                selectedColor: task.date === selectedDate ? '#007AFF' : undefined
              };
            }
          });
          
          console.log('CalendarScreen - Final marked dates:', marks);
          setMarkedDates(marks);
        } else {
          console.log('CalendarScreen - No tasks found in storage');
        }
      } catch (error) {
        console.error('CalendarScreen - Error loading tasks:', error);
      }
    };

    // Load tasks immediately
    loadTasks();
    
    // Refresh more frequently at first, then slow down
    const quickIntervalId = setInterval(loadTasks, 1000);
    
    // Cleanup interval on unmount
    return () => {
      clearInterval(quickIntervalId);
    };
  }, [selectedDate]);

  // Filter tasks for selected date
  const todayTasks = tasks.filter(task => task.date === selectedDate);

  const saveTasks = async (tasksToSave) => {
    try {
      console.log('TaskScreen - Saving tasks:', tasksToSave);
      await AsyncStorage.setItem('tasks', JSON.stringify(tasksToSave));
      console.log('TaskScreen - Tasks saved successfully');
    } catch (error) {
      console.error('TaskScreen - Error saving tasks:', error);
    }
  };

  const handleAddTask = () => {
    if (!task.trim()) return;
    const newTask = { 
      id: Date.now().toString(), 
      text: task, 
      completed: false, 
      date: taskDate
    };
    console.log('TaskScreen - Adding new task:', newTask);
    const updated = [...tasks, newTask];
    setTasks(updated);
    saveTasks(updated);
    setTask('');
  };

  return (
    <View style={[styles.container, isDarkMode && styles.darkContainer]}>
      <Text style={[styles.heading, isDarkMode && styles.darkText]}>📅 Calendar</Text>

      <Calendar
        onDayPress={day => setSelectedDate(day.dateString)}
        markedDates={markedDates}
        theme={{
          backgroundColor: isDarkMode ? '#121212' : '#ffffff',
          calendarBackground: isDarkMode ? '#121212' : '#ffffff',
          textSectionTitleColor: isDarkMode ? '#fff' : '#000',
          dayTextColor: isDarkMode ? '#fff' : '#000',
          todayTextColor: '#007AFF',
          selectedDayTextColor: '#ffffff',
          monthTextColor: isDarkMode ? '#fff' : '#000',
          selectedDayBackgroundColor: '#007AFF',
          arrowColor: '#007AFF',
        }}
      />

      <Text style={[styles.subheading, isDarkMode && styles.darkText]}>
        Tasks for {selectedDate}
      </Text>
      
      {todayTasks.length === 0 ? (
        <Text style={[styles.noTasks, isDarkMode && styles.darkText]}>
          No tasks for this day!
        </Text>
      ) : (
        <FlatList
          data={todayTasks}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={[
              styles.taskRow,
              isDarkMode && styles.taskRowDark,
              item.completed && styles.completedRow,
              item.completed && isDarkMode && styles.completedRowDark
            ]}>
              <Text style={[
                styles.taskText,
                isDarkMode && styles.darkText,
                item.completed && styles.completed
              ]}>
                {item.completed ? '✓ ' : '○ '}{item.text}
              </Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, backgroundColor:'#fff' },
  heading: { fontSize:26, fontWeight:'bold', marginBottom:10, margin:25, textAlign:'center', color:'#007AFF' },
  subheading: { fontSize:20, marginTop:15, marginBottom:10 },
  noTasks: { fontSize:16, color:'gray', textAlign:'center' },
  taskRow: { padding:12, backgroundColor:'#f8f8f8', borderRadius:8, marginBottom:8 },
  completedRow: { backgroundColor:'#eefaf0' },
  taskText: { fontSize:16 },
  completed: { textDecorationLine:'line-through', color:'gray' },
  darkContainer: { backgroundColor: '#121212' },
  darkText: { color: '#fff' },
  taskRowDark: { backgroundColor: '#333' },
  completedRowDark: { backgroundColor: '#1a472a' },
});