import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RouteProp } from '@react-navigation/native';
import { WithoutLogin } from '../../routes/types/WithoutLogin';

type AuthRouteProp = RouteProp<WithoutLogin, 'Auth'>;

type Props = {
  route: AuthRouteProp;
};

const Auth: React.FC<Props> = ({ route }) => {
  const { setUser } = route.params;
  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        '8636159186-lobgs4u876v0ovcn7439dievcqvfgcmf.apps.googleusercontent.com',
      offlineAccess: true,
    });
  }, []);

  const signIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();
      const userData = {
        name: response.data?.user.name,
        email: response.data?.user.email,
        photo: response.data?.user.photo,
        idToken: response.data?.idToken,
      };
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      console.log('Google Login Response:', response);
    } catch (error) {
      console.log('Google Signin Error:', error);
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.container}>
        {/* Logo Section */}
        <Ionicons name="checkmark-done-circle" color="green" size={200} />

        <Text style={styles.title}>Your's ToDo</Text>
        <Text style={styles.subtitle}>
          Organize your day. Simplify your life.
        </Text>

        {/* Google Sign-In Button */}
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.googleButton}
          onPress={signIn}
        >
          <Image
            source={{
              uri: 'https://developers.google.com/identity/images/g-logo.png',
            }}
            style={styles.googleIcon}
          />
          <Text style={styles.googleText}>Continue with Google</Text>
        </TouchableOpacity>

        {/* Footer */}
        <Text style={styles.footerText}>Made with ❤️ by Shashank</Text>
      </View>
    </SafeAreaProvider>
  );
};

export default Auth;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 30,
    tintColor: '#4285F4',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },
  googleIcon: {
    width: 22,
    height: 22,
    marginRight: 10,
  },
  googleText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  footerText: {
    position: 'absolute',
    bottom: 20,
    fontSize: 13,
    color: '#999',
  },
});
