import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import List from '../../screens/List';
import CustomDrawerContent from './CustomeDrawer';

export type DrawerTabs = {
  List: undefined;
};
type Props = {
  setUser: React.Dispatch<React.SetStateAction<any>>;
};

const MyDrawer: React.FC<Props> = ({ setUser }) => {
  const Drawer = createDrawerNavigator<DrawerTabs>();
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: '#fff',
          width: 260,
        },
      }}
      drawerContent={() => <CustomDrawerContent setUser={setUser} />}
    >
      <Drawer.Screen name="List" component={List} />
    </Drawer.Navigator>
  );
};
export default MyDrawer;
