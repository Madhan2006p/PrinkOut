import React, { useState, useEffect } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { User } from 'firebase/auth';
import AuthNavigator from './AuthNavigator';
import CustomBottomTabNavigator from '../components/CustomBottomTabNavigator';
import HomePage from '../../HomePage';
// import { auth } from '../config/firebase';

const Stack = createStackNavigator();

const RootNavigator = () => {
  const [user, setUser] = useState<User | null>({} as any);
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   const unsubscribe = auth.onAuthStateChanged((user) => {
  //     setUser(user);
  //     setLoading(false);
  //   });

  //   return unsubscribe;
  // }, []);

  if (loading) {
    // You can add a loading screen here
    return null;
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      {user ? (
        // User is authenticated
        <>
          <Stack.Screen name="MainApp" component={CustomBottomTabNavigator} />
          <Stack.Screen name="HomePage" component={HomePage} />
        </>
      ) : (
        // User is not authenticated
        <Stack.Screen name="Auth" component={AuthNavigator} />
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;