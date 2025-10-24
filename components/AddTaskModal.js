import React, { useState } from 'react';
import { Modal, View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function AddTaskModal({ visible, onAddTask, onClose }) {
  const [text, setText] = useState('');

  const submit = () => {
    if (!text.trim()) return;
    onAddTask(text.trim());
    setText('');
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <TextInput
            placeholder="Task title..."
            value={text}
            onChangeText={setText}
            style={styles.input}
            autoFocus
          />
          <View style={styles.row}>
            <TouchableOpacity style={styles.btn} onPress={submit}>
              <Text style={styles.btnText}>Add</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, styles.cancel]} onPress={() => { setText(''); onClose(); }}>
              <Text style={styles.btnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex:1, backgroundColor:'rgba(0,0,0,0.4)', justifyContent:'center', alignItems:'center' },
  container: { width:'90%', backgroundColor:'#fff', padding:20, borderRadius:10 },
  input: { borderWidth:1, borderColor:'#ddd', padding:10, borderRadius:6, marginBottom:12 },
  row: { flexDirection:'row', justifyContent:'space-between' },
  btn: { paddingVertical:10, paddingHorizontal:20, backgroundColor:'#007AFF', borderRadius:6 },
  cancel: { backgroundColor:'#888' },
  btnText: { color:'#fff', fontWeight:'600' },
});
