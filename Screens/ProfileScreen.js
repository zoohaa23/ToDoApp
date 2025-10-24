import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, Alert } from 'react-native';

export default function ProfileScreen() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const handleHelpSupport = () => {
    Alert.alert("Help & Support", "Contact: support@example.com", [{ text: "OK" }]);
  };

  return (
    <View style={[styles.container, isDarkMode && styles.darkContainer]}>
      <Text style={[styles.heading, isDarkMode && styles.darkText]}>👤 Profile</Text>

      <View style={styles.optionRow}>
        <Text style={[styles.optionText, isDarkMode && styles.darkText]}>Dark Mode</Text>
        <Switch value={isDarkMode} onValueChange={setIsDarkMode} trackColor={{false:'#767577',true:'#81b0ff'}} thumbColor={isDarkMode?'#007AFF':'#f4f3f4'} />
      </View>

      <View style={styles.optionRow}>
        <Text style={[styles.optionText, isDarkMode && styles.darkText]}>Notifications</Text>
        <Switch value={notifications} onValueChange={setNotifications} trackColor={{false:'#767577',true:'#81b0ff'}} thumbColor={notifications?'#007AFF':'#f4f3f4'} />
      </View>

      <TouchableOpacity style={styles.optionRow} onPress={handleHelpSupport}>
        <Text style={[styles.optionText, isDarkMode && styles.darkText]}>Help & Support</Text>
        <Text style={[styles.optionText, isDarkMode && styles.darkText]}>❓</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, backgroundColor:'#fff' },
  darkContainer: { backgroundColor:'#121212' },
  heading: { fontSize:26, fontWeight:'bold', marginBottom:30, textAlign:'center', color:'#007AFF' },
  darkText: { color:'#fff' },
  optionRow: { flexDirection:'row', justifyContent:'space-between', alignItems:'center', paddingVertical:15, borderBottomWidth:0.5, borderColor:'gray' },
  optionText: { fontSize:18 },
});
