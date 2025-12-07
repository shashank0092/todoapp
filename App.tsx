import { StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import WithoutLoginRoutes from './src/routes/route/WithoutLogin';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import WithLoginRoutes from './src/routes/route/WithLogin';

const App = () => {
  const [user, setUser] = useState(null);
  useEffect(() => {
    const getUser = async () => {
      const storedUser = await AsyncStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    };
    getUser();
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={style.container}>
        {user == null || '' ? (
          <WithoutLoginRoutes setUser={setUser} />
        ) : (
          <WithLoginRoutes setUser={setUser} />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  textcontainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default App;
