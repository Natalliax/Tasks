import SQLite from 'react-native-sqlite-storage';
import { TaskModel } from '../screens/TaskItem';

SQLite.enablePromise(true); 


const openDB = async () => {
  return await SQLite.openDatabase({ name: 'tasks.db', location: 'default' });
};

// Инициализация таблицы
export const initDB = async () => {
  const db = await openDB();
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        datetime TEXT,
        status TEXT
      );`
    );
  });
};

// Вставка задачи
export const insertTask = async (title: string, datetime: string, status: string) => {
  const db = await openDB();
  db.transaction(tx => {
    tx.executeSql(
      'INSERT INTO tasks (title, datetime, status) VALUES (?, ?, ?);',
      [title, datetime, status]
    );
  });
};

// Получение задач
export const fetchTasks = async (setTasks: (tasks: TaskModel[]) => void) => {
  const db = await openDB();
  db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM tasks',
      [],
      (_, results) => {
        const rows = results.rows;
        const tasks: TaskModel[] = [];
        for (let i = 0; i < rows.length; i++) {
          tasks.push(rows.item(i));
        }
        setTasks(tasks);
      }
    );
  });
};

export const deleteTask = async (id: number) => {
  const db = await openDB();
  db.transaction(tx => {
    tx.executeSql('DELETE FROM tasks WHERE id = ?;', [id]);
  });
};
export const updateTaskStatus = async (id: number, status: string) => {
  const db = await openDB();
  db.transaction(tx => {
    tx.executeSql('UPDATE tasks SET status = ? WHERE id = ?;', [status, id]);
  });
};
