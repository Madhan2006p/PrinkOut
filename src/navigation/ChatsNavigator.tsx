import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ChatsListScreen from '../screens/chats/ChatsListScreen';
import ChatScreen from '../screens/chats/ChatScreen';

export type ChatsStackParamList = {
  ChatsList: undefined;
  ChatScreen: { chat: any };
};

const Stack = createStackNavigator<ChatsStackParamList>();

const ChatsNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="ChatsList" component={ChatsListScreen} />
      <Stack.Screen name="ChatScreen" component={ChatScreen} />
    </Stack.Navigator>
  );
};

export default ChatsNavigator; 