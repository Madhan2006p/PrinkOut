import React, { useContext } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import AuthNavigator from './AuthNavigator';
import CustomBottomTabNavigator from '../components/CustomBottomTabNavigator';
import HomePage from '../../HomePage';
import { AuthContext } from '../context/AuthContext';
import EditScreen from '@prinkout/screens/folder/EditScreen';

const Stack = createStackNavigator();

const RootNavigator = () => {
  const { user } = useContext(AuthContext);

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
          <Stack.Screen name="EditScreen" component={EditScreen} />
          {/* <Stack.Screen name="HomePage" component={HomePage} /> {/* check and remove if not needed */}
        </>
      ) : (
        // User is not authenticated
        <Stack.Screen name="Auth" component={AuthNavigator} />
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;