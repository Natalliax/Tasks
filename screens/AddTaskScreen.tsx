import React, { useState } from 'react';
import { View, ScrollView, Alert } from 'react-native';
import { Appbar, TextInput, Button } from 'react-native-paper';
import { styles } from '../styles/AddTaskScreenStyles';
import { insertTask } from '../db/database';

export default function AddTaskScreen({ navigation }: any) {
  const getFormattedDate = () => {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState(getFormattedDate());

  const isValidDate = (input: string): boolean => {
    const regex = /^\d{2}\/\d{2}\/\d{4}$/;
    if (!regex.test(input)) return false;

    const [day, month, year] = input.split('/').map(Number);
    const parsedDate = new Date(year, month - 1, day);
    return (
      parsedDate.getFullYear() === year &&
      parsedDate.getMonth() === month - 1 &&
      parsedDate.getDate() === day
    );
  };

  const handleSave = () => {
    if (!title.trim() || !description.trim() || !location.trim() || !date.trim()) {
      Alert.alert('Пожалуйста, заполните все поля');
      return;
    }

    if (!isValidDate(date)) {
      Alert.alert('Неверный формат даты. Используйте дд/мм/гггг');
      return;
    }

    insertTask(title, date, 'В работе');
    Alert.alert('Задача успешно создана');
    navigation.navigate('TaskList', { refresh: true });
  };

  return (
    <ScrollView>
      <Appbar.Header>
        <Appbar.Content title="Добавить задачу" />
      </Appbar.Header>

      <View style={styles.container}>
        <TextInput
          label="Название"
          value={title}
          onChangeText={setTitle}
          mode="outlined"
          style={styles.input}
        />
        <TextInput
          label="Описание"
          value={description}
          onChangeText={setDescription}
          mode="outlined"
          multiline
          style={styles.input}
        />
        <TextInput
          label="Местоположение"
          value={location}
          onChangeText={setLocation}
          mode="outlined"
          style={styles.input}
        />
        <TextInput
          label="Дата выполнения"
          value={date}
          onChangeText={setDate}
          mode="outlined"
          placeholder="дд/мм/гггг"
          maxLength={10}
          keyboardType="numeric"
          style={styles.input}
        />
        <Button mode="contained" onPress={handleSave} style={styles.button}>
          Сохранить
        </Button>
      </View>
    </ScrollView>
  );
}
  