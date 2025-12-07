import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from '@react-native-vector-icons/ionicons';
import { useNavigation, DrawerActions } from '@react-navigation/native';

const List = () => {
  const navigation = useNavigation();
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState<{ id: string; text: string }[]>([]);
  const [editId, setEditId] = useState<string | null>(null);
  const [user, setUser] = useState<{
    name: string;
    email: string;
    photo?: string;
  } | null>(null);

  // 🔹 Load user and tasks on mount
  useEffect(() => {
    (async () => {
      const storedUser = await AsyncStorage.getItem('user');
      if (storedUser) setUser(JSON.parse(storedUser));

      const storedTasks = await AsyncStorage.getItem('tasks');
      if (storedTasks) setTasks(JSON.parse(storedTasks));
    })();
  }, []);

  // 🔹 Save tasks whenever they change
  useEffect(() => {
    AsyncStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // 🔹 Add or Update task
  const handleAddTask = () => {
    if (task.trim().length === 0) return;

    if (editId) {
      setTasks(prev =>
        prev.map(t => (t.id === editId ? { ...t, text: task } : t)),
      );
      setEditId(null);
    } else {
      setTasks(prev => [
        ...prev,
        { id: Date.now().toString(), text: task.trim() },
      ]);
    }
    setTask('');
  };

  // 🔹 Delete task
  const handleDelete = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  // 🔹 Edit task
  const handleEdit = (item: { id: string; text: string }) => {
    setTask(item.text);
    setEditId(item.id);
  };

  const renderItem = ({ item }: { item: { id: string; text: string } }) => (
    <View style={styles.taskCard}>
      <Text style={styles.taskText}>{item.text}</Text>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => handleEdit(item)}>
          <Icon name="create-outline" size={22} color="#4285F4" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleDelete(item.id)}>
          <Icon name="trash-outline" size={22} color="#FF5252" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        >
          <Icon name="menu-outline" size={28} color="#333" />
        </TouchableOpacity>
        <Text style={styles.header}>Your To-Do List</Text>
      </View>

      {/* Input Field */}
      <View style={styles.inputContainer}>
        <TextInput
          value={task}
          onChangeText={setTask}
          placeholder="Add a new task..."
          placeholderTextColor="#999"
          style={styles.input}
        />
        <TouchableOpacity onPress={handleAddTask} style={styles.addButton}>
          <Icon name={editId ? 'checkmark' : 'add'} size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Task List */}
      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No tasks yet. Add one!</Text>
        }
        contentContainerStyle={{ paddingBottom: 50 }}
      />
    </KeyboardAvoidingView>
  );
};

export default List;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFF',
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  userImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  userPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E3F2FD',
  },
  welcomeText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: '#666',
  },
  userName: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: '#222',
    textAlign: 'center',
  },
  mainTitle: {
    fontFamily: 'Poppins-Bold',
    fontSize: 24,
    color: '#222',
    marginVertical: 10,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 5,
    alignItems: 'center',
    paddingHorizontal: 10,
    marginBottom: 25,
  },
  input: {
    flex: 1,
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    color: '#333',
    paddingVertical: 10,
  },
  addButton: {
    backgroundColor: '#4285F4',
    borderRadius: 8,
    padding: 10,
  },
  taskCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 4,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskText: {
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: 15,
  },
  emptyText: {
    textAlign: 'center',
    fontFamily: 'Poppins-Regular',
    fontSize: 15,
    color: '#888',
    marginTop: 50,
  },
});
