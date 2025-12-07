import React, { useEffect, useState } from 'react';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import { View, Text, Image, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from '@react-native-vector-icons/ionicons';

type Props = {
  setUser: React.Dispatch<React.SetStateAction<any>>;
};
const CustomDrawerContent: React.FC<Props> = ({ setUser }) => {
  const [userData, setUserData] = useState<{
    name: string;
    email: string;
    photo?: string;
  } | null>(null);

  // Load user from AsyncStorage
  useEffect(() => {
    (async () => {
      const stored = await AsyncStorage.getItem('user');
      if (stored) setUserData(JSON.parse(stored));
    })();
  }, []);

  // Logout function
  const handleLogout = async () => {
    await AsyncStorage.removeItem('user');
    Alert.alert('Logout', 'You have been logged out.');
    setUser(null);
  };

  // Delete Account function
  const handleDeleteAccount = async () => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to permanently delete your account?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('user');
            await AsyncStorage.removeItem('tasks');

            Alert.alert('Deleted', 'Your account has been deleted.');
            setUser(null);
          },
        },
      ],
    );
  };

  return (
    <DrawerContentScrollView contentContainerStyle={{ flex: 1 }}>
      <View style={styles.profileSection}>
        {userData?.photo ? (
          <Image source={{ uri: userData.photo }} style={styles.profileImage} />
        ) : (
          <Icon name="person-circle-outline" size={80} color="#4285F4" />
        )}
        <Text style={styles.userName}>{userData?.name || 'Guest User'}</Text>
        <Text style={styles.userEmail}>
          {userData?.email || 'No email available'}
        </Text>
      </View>

      <View style={styles.menuSection}>
        <DrawerItem
          label="Profile"
          icon={({ color, size }) => (
            <Icon name="person-outline" color={color} size={size} />
          )}
          onPress={() =>
            Alert.alert('Profile', 'Profile details feature coming soon!')
          }
          labelStyle={styles.drawerLabel}
        />
        <DrawerItem
          label="Logout"
          icon={({ color, size }) => (
            <Icon name="log-out-outline" color={color} size={size} />
          )}
          onPress={handleLogout}
          labelStyle={styles.drawerLabel}
        />
        <DrawerItem
          label="Delete Account"
          icon={({ color, size }) => (
            <Icon name="trash-outline" color={color} size={size} />
          )}
          onPress={handleDeleteAccount}
          labelStyle={[styles.drawerLabel, { color: '#E53935' }]}
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Made with ❤️ by Shashank</Text>
      </View>
    </DrawerContentScrollView>
  );
};

const styles = StyleSheet.create({
  profileSection: {
    alignItems: 'center',
    paddingVertical: 30,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  profileImage: {
    width: 85,
    height: 85,
    borderRadius: 42,
    marginBottom: 10,
  },
  userName: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: '#222',
  },
  userEmail: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: '#777',
  },
  menuSection: {
    paddingVertical: 10,
  },
  drawerLabel: {
    fontFamily: 'Poppins-Medium',
    fontSize: 15,
  },
  footer: {
    marginTop: 'auto',
    alignItems: 'center',
    paddingVertical: 15,
  },
  footerText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    color: '#aaa',
  },
});

export default CustomDrawerContent;
