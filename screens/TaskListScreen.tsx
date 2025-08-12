import React, { useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import { Appbar, FAB } from 'react-native-paper';
import { useNavigation, useFocusEffect, NavigationProp } from '@react-navigation/native';
import { deleteTask, updateTaskStatus } from '../db/database';
import { Alert } from 'react-native';
import TaskItem, { TaskModel } from './TaskItem';
import SearchBar from './SearchBar';
import { styles } from '../styles/TaskListScreenStyles';
import { fetchTasks, initDB } from '../db/database';




type RootStackParamList = {
  TaskList: { refresh?: boolean };
  AddTask: undefined;
};


type TaskListScreenProps = {
  route: {
    params?: {
      refresh?: boolean;
    };
  };
};

export default function TaskListScreen({ route }: TaskListScreenProps) {
  const navigation = useNavigation<NavigationProp<RootStackParamList, 'TaskList'>>();
  const [search, setSearch] = useState('');
  const [tasks, setTasks] = useState<TaskModel[]>([]);
  const loadTasks = () => {
  fetchTasks(setTasks);
};

  useEffect(() => {
    initDB();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      fetchTasks(setTasks);
    }, [route?.params?.refresh])
  );

  const [activeTaskId, setActiveTaskId] = useState<number | null>(null);

  
const handleDelete = (taskId: number) => {
  Alert.alert(
    'Удалить задачу',
    'Вы уверены, что хотите удалить эту задачу?',
    [
      { text: 'Отмена', style: 'cancel' },
      {
        text: 'Удалить',
        style: 'destructive',
        onPress: async () => {
          await deleteTask(taskId);
          await loadTasks(); 
          Alert.alert('Задача удалена');
        },
      },
    ]
  );
};


const handleStatusChange = (taskId: number, newStatus: string) => {
  Alert.alert(
    'Изменить статус',
    `Вы уверены, что хотите изменить статус задачи на "${newStatus}"?`,
    [
      { text: 'Отмена', style: 'cancel' },
      {
        text: 'Изменить',
        onPress: async () => {
          await updateTaskStatus(taskId, newStatus);
          await loadTasks(); 
          Alert.alert('Статус задачи обновлён');
        },
      },
    ]
  );
};


  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Список задач" />
      </Appbar.Header>

      <SearchBar value={search} onChange={setSearch} />

      <FlatList
  data={filteredTasks}
  keyExtractor={item => item.id.toString()}
  renderItem={({ item }) => (
    <TaskItem
      task={item}
      onDelete={handleDelete}
      onStatusChange={handleStatusChange}
      activeTaskId={activeTaskId} 
      setActiveTaskId={setActiveTaskId} 
    />
  )}
  contentContainerStyle={styles.list}
/>

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('AddTask')}
      />
    </View>
  );
}
function loadTasks() {
  throw new Error('Function not implemented.');
}

