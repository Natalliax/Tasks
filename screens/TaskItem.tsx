import React, { useState } from 'react';
import { View, StyleSheet, Text, Alert } from 'react-native';
import { Card, IconButton } from 'react-native-paper';


export interface TaskModel {
  location: any;
  id: number;
  title: string;
  datetime: string;
  status: string;
}


interface Props {
  task: TaskModel;
  onDelete: (id: number) => void;
  onStatusChange: (id: number, status: string) => void;
  activeTaskId: number | null; 
  setActiveTaskId: (id: number | null) => void; 
}

export default function TaskItem({ task, onDelete, onStatusChange, activeTaskId, setActiveTaskId }: Props)
{ 
  const isActive = activeTaskId === task.id;

  

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text style={styles.title}>{task.title}</Text>
        <Text style={styles.datetime}>{task.datetime}</Text>
        <Text style={styles.status}>Статус: {task.status}</Text>
      </Card.Content>

      <View style={[styles.taskContainer, isActive && styles.activeHighlight]}>
        
          <IconButton
  icon="check-circle-outline"
  onPress={() => {
    setActiveTaskId(task.id);
    onStatusChange(task.id, 'Завершено');
  }}
/>

        

        
          <IconButton
            icon="progress-clock"
            onPress={() => {
               setActiveTaskId(task.id);
              onStatusChange(task.id, 'В процессе');
            }}
          />

        <IconButton
          icon="cancel"
          onPress={() => {
             setActiveTaskId(task.id);
            onStatusChange(task.id, 'Отменено');
          }}
        />

          <IconButton
          icon="information-outline"
          onPress={() => {
             setActiveTaskId(task.id);
            Alert.alert(
              'Информация о задаче',
              `📌 Название: ${task.title}\n📅 Дата: ${task.datetime}\n📍 Место: ${task.location}\n📊 Статус: ${task.status}`
            );
          }}
        />

        
          <IconButton
            icon="trash-can-outline"
            onPress={() => {
               setActiveTaskId(task.id);
              onDelete(task.id);
            }}
          />
       
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  datetime: {
    fontSize: 14,
    color: '#555',
  },
  status: {
    fontSize: 14,
    marginTop: 4,
    color: '#888',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingRight: 8,
    paddingBottom: 8,
  },

  taskContainer: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  paddingHorizontal: 8,
  paddingBottom: 8,
},

activeHighlight: {
  backgroundColor: '#f0f0f0',
  borderRadius: 8,
  elevation: 4,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.2,
  shadowRadius: 4,
},


});
