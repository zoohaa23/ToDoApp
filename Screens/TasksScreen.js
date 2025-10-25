import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';

export default function TasksScreen() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);
  const [taskDate, setTaskDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    const loadTasks = async () => {
      const saved = await AsyncStorage.getItem('tasks');
      if (saved) setTasks(JSON.parse(saved));
    };
    loadTasks();
  }, []);

  const saveTasks = async (tasksToSave) => {
    await AsyncStorage.setItem('tasks', JSON.stringify(tasksToSave));
  };

  const showDatePicker = () => {
    DateTimePickerAndroid.open({
      value: new Date(taskDate),
      onChange: (event, selectedDate) => {
        if (selectedDate) {
          setTaskDate(selectedDate.toISOString().split('T')[0]);
        }
      },
      mode: 'date',
      is24Hour: true,
    });
  };

  const handleAddTask = () => {
    if (!task.trim()) return;
    const updated = [...tasks, { id: Date.now().toString(), text: task, completed: false, date: taskDate }];
    setTasks(updated);
    saveTasks(updated);
    setTask('');
  };

  const handleToggleTask = (id) => {
    const updated = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    setTasks(updated);
    saveTasks(updated);
  };

  const handleDeleteTask = (id) => {
    const updated = tasks.filter(t => t.id !== id);
    setTasks(updated);
    saveTasks(updated);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>📝 Tasks</Text>
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Add new task"
          value={task}
          onChangeText={setTask}
          style={styles.input}
        />
        <TouchableOpacity onPress={handleAddTask}>
          <Ionicons name="add-circle" size={32} color="#007AFF" />
        </TouchableOpacity>
      </View>
      <View style={styles.datePickerRow}>
        <Text style={styles.dateLabel}>Date:</Text>
        <TouchableOpacity onPress={showDatePicker} style={styles.dateButton}>
          <Text style={styles.dateText}>{taskDate}</Text>
        </TouchableOpacity>
      </View>

      {/* Split tasks into undone and done sections */}
      {(() => {
        const undoneTasks = tasks.filter(t => !t.completed);
        const doneTasks = tasks.filter(t => t.completed);

        return (
          <>
            <Text style={styles.sectionHeader}>Pending Tasks ({undoneTasks.length})</Text>
            {undoneTasks.length === 0 ? (
              <Text style={styles.emptyText}>No pending tasks. Add one above.</Text>
            ) : (
              <FlatList
                data={undoneTasks}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                  <View style={styles.taskRow}>
                    <TouchableOpacity onPress={() => handleToggleTask(item.id)}>
                      <Ionicons name={item.completed ? 'checkmark-circle' : 'ellipse-outline'} size={26} color={item.completed ? 'green' : 'gray'} />
                    </TouchableOpacity>
                    <Text style={[styles.taskText, item.completed && styles.completedText]}>{item.text}</Text>
                    <TouchableOpacity onPress={() => handleDeleteTask(item.id)}>
                      <Ionicons name="trash" size={24} color="red" />
                    </TouchableOpacity>
                  </View>
                )}
              />
            )}

            <Text style={styles.sectionHeader}>Completed Tasks ({doneTasks.length})</Text>
            {doneTasks.length === 0 ? (
              <Text style={styles.emptyText}>No completed tasks yet.</Text>
            ) : (
              <FlatList
                data={doneTasks}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                  <View style={[styles.taskRow, styles.doneRow]}>
                    <TouchableOpacity onPress={() => handleToggleTask(item.id)}>
                      <Ionicons name={item.completed ? 'checkmark-circle' : 'ellipse-outline'} size={26} color={item.completed ? 'green' : 'gray'} />
                    </TouchableOpacity>
                    <Text style={[styles.taskText, item.completed && styles.completedText]}>{item.text}</Text>
                    <TouchableOpacity onPress={() => handleDeleteTask(item.id)}>
                      <Ionicons name="trash" size={24} color="red" />
                    </TouchableOpacity>
                  </View>
                )}
              />
            )}
          </>
        );
      })()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  heading: { fontSize: 30, fontWeight: 'bold', marginBottom: 20, margin: 20, textAlign: 'center', color: '#007AFF' },
  inputContainer: { flexDirection: 'row', marginBottom: 20, alignItems: 'center' },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
  taskRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, backgroundColor: '#f8f8f8', padding: 15, borderRadius: 8 },
  taskText: { flex: 1, marginLeft: 10, fontSize: 16 },
  completedText: { textDecorationLine: 'line-through', color: 'gray' },
  sectionHeader: { fontSize: 18, fontWeight: '600', marginTop: 10, marginBottom: 8, color: '#333' },
  emptyText: { fontSize: 14, color: '#666', marginBottom: 10, marginLeft: 4 },
  doneRow: { backgroundColor: '#eefaf0' },
  datePickerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  dateLabel: { fontSize: 16, marginRight: 8 },
  dateButton: { padding: 8, backgroundColor: '#e0e0e0', borderRadius: 6 },
  dateText: { fontSize: 16 },
});