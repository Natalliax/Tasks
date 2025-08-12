import React from 'react';
import { TextInput } from 'react-native-paper';

interface Props {
  value: string;
  onChange: (text: string) => void;
}

export default function SearchBar({ value, onChange }: Props) {
  return (
    <TextInput
      placeholder="Поиск задач..."
      value={value}
      onChangeText={onChange}
      style={{ marginVertical: 8 }}
      mode="outlined"
    />
  );
}
