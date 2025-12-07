import Reactotron, { asyncStorage } from 'reactotron-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

Reactotron.setAsyncStorageHandler(AsyncStorage)
  .use(asyncStorage())
  .configure({ name: "Shahsank's to do app", host: '192.168.1.8' }) // controls connection & communication settings
  .useReactNative() // add all built-in react native plugins
  .connect();
console.tron = Reactotron;
console.tron.log('Reactotron Connected ✅');

Reactotron.onCustomCommand({
  command: 'show_async_storage',
  handler: async () => {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const stores = await AsyncStorage.multiGet(keys);
      const data = Object.fromEntries(stores);

      Reactotron.display({
        name: '📦 AsyncStorage Snapshot',
        value: data,
      });
    } catch (error) {
      Reactotron.display({
        name: '❌ AsyncStorage Error',
        value: error,
      });
    }
  },
});

export default Reactotron;
