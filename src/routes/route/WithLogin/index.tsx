import { createStackNavigator } from '@react-navigation/stack';
import { WithLogin } from '../../types/WithLogin';
import MyDrawer from '../../../global/DrawerNavigation';
import React from 'react';

const WithLoginStack = createStackNavigator<WithLogin>();

type Props = {
  setUser: React.Dispatch<React.SetStateAction<any>>;
};

const WithLoginRoutes: React.FC<Props> = ({ setUser }: { setUser: any }) => {
  return (
    <WithLoginStack.Navigator>
      <WithLoginStack.Screen name="Home" options={{ headerShown: false }}>
        {props => <MyDrawer {...props} setUser={setUser} />}
      </WithLoginStack.Screen>
    </WithLoginStack.Navigator>
  );
};

export default WithLoginRoutes;
