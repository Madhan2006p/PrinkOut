import 'react-native-url-polyfill/auto';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import CustomBottomTabNavigator from './src/components/CustomBottomTabNavigator';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <NavigationContainer>
        <CustomBottomTabNavigator />
      </NavigationContainer>
    </QueryClientProvider>
  );
}