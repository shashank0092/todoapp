import { createStackNavigator } from '@react-navigation/stack';
import { WithoutLogin } from '../../types/WithoutLogin';
import Auth from '../../../screens/Auth/index';
import React from 'react';

const WithoutLoginStack = createStackNavigator<WithoutLogin>();

type Props = {
  setUser: React.Dispatch<React.SetStateAction<any>>;
};

const WithoutLoginRoutes: React.FC<Props> = ({ setUser }) => {
  return (
    <WithoutLoginStack.Navigator initialRouteName="Auth">
      <WithoutLoginStack.Screen
        options={{
          headerShown: false,
        }}
        name="Auth"
        component={Auth}
        initialParams={{ setUser }}
      />
    </WithoutLoginStack.Navigator>
  );
};

export default WithoutLoginRoutes;
