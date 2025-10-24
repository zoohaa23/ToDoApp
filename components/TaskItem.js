import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <View style={styles.taskContainer}>
      {/* Task title area */}
      <TouchableOpacity onPress={() => toggleTask(task.id)} style={styles.taskTextContainer}>
        <Ionicons
          name={task.completed ? 'checkmark-circle' : 'ellipse-outline'}
          size={24}
          color={task.completed ? 'green' : 'gray'}
        />
        <Text style={[styles.taskText, task.completed && styles.completedText]}>
          {task.title}
        </Text>
      </TouchableOpacity>

      {/* Trash icon for delete */}
      <TouchableOpacity onPress={() => deleteTask(task.id)}>
        <Ionicons name="trash" size={24} color="red" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  taskContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    marginVertical: 6,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    elevation: 2,
  },
  taskTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  taskText: {
    fontSize: 16,
    marginLeft: 10,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
});