/**
 * @format
 */

if (__DEV__) {
  import('./ReactotronConfig').then(() =>
    console.log('Reactotron Configured 🚀'),
  );
}

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
// import './gesture-handler';
import 'react-native-gesture-handler';

const Main = () => {
  return (
    <NavigationContainer>
      <GestureHandlerRootView>
        <App />
      </GestureHandlerRootView>
    </NavigationContainer>
  );
};

AppRegistry.registerComponent(appName, () => Main);
