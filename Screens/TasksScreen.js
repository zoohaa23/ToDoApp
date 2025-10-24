import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function TasksScreen() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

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

  const handleAddTask = () => {
    if (!task.trim()) return;
    const updated = [...tasks, { id: Date.now().toString(), text: task, completed: false }];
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

      <FlatList
        data={tasks}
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  heading: { fontSize: 26, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#007AFF' },
  inputContainer: { flexDirection: 'row', marginBottom: 20, alignItems: 'center' },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
  taskRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, backgroundColor: '#f8f8f8', padding: 15, borderRadius: 8 },
  taskText: { flex: 1, marginLeft: 10, fontSize: 16 },
  completedText: { textDecorationLine: 'line-through', color: 'gray' },
});