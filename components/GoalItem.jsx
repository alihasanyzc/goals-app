import { StyleSheet, View, Text, Pressable } from 'react-native';
import React from 'react'

export default function GoalItem({ text, id, onDeleteItem }) {
  return (
    <View style={styles.goalItem}> 
      <Pressable
        onPress={() => onDeleteItem(id)}
        style={({ pressed }) => pressed && styles.pressedItem}
      >
        <Text style={styles.goalText}>{text}</Text>
      </Pressable>
    </View>
  )
}


const styles = StyleSheet.create({
  goalItem: {
    margin: 8,
    borderRadius: 6,
    backgroundColor: '#5e0acc',
  },
  pressedItem: {
    opacity: 0.5,
    backgroundColor: '#210644',
  },
  goalText: {
    color: 'white',
    padding: 8,
  },
});