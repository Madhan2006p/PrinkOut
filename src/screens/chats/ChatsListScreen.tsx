import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import ScreenLayout from '../../components/ScreenLayout';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

// Only the two allowed users
const allowedUsers = [
  {
    userId: 'fbd7ecec-4cb5-4178-8f1f-d602b20e104b',
    name: 'fbd7ecec-4cb5-4178-8f1f-d602b20e104b',
    lastMessage: '',
    datetime: '',
    profilePicture: 'https://via.placeholder.com/50',
  },
  {
    userId: '73c4f8be-15d0-47d7-9cc6-1639c8bbb4ca',
    name: '73c4f8be-15d0-47d7-9cc6-1639c8bbb4ca',
    lastMessage: '',
    datetime: '',
    profilePicture: 'https://via.placeholder.com/50',
  },
];

const ChatsListScreen: React.FC = () => {
  const navigation = useNavigation();
  const { user } = useContext(AuthContext);

  // Filter out the current user
  const chatUsers = allowedUsers.filter(u => u.userId !== user?.userId);

  const handleChatPress = (chat: any) => {
    (navigation as any).navigate('ChatScreen', { chat });
  };

  const renderChatItem = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.chatItem} onPress={() => handleChatPress(item)}>
      <Image source={{ uri: item.profilePicture }} style={styles.profilePicture} />
      <View style={styles.chatInfo}>
        <Text style={styles.chatName}>{item.name}</Text>
        <Text style={styles.lastMessage} numberOfLines={1}>
          {item.lastMessage}
        </Text>
      </View>
      <Text style={styles.datetime}>{item.datetime}</Text>
    </TouchableOpacity>
  );

  const header = (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Chats</Text>
      <TouchableOpacity style={styles.searchButton}>
        <Ionicons name="search" size={24} color="#333" />
      </TouchableOpacity>
    </View>
  );

  return (
    <ScreenLayout header={header}>
      <FlatList
        style={styles.container}
        contentContainerStyle={styles.listContent}
        data={chatUsers}
        renderItem={renderChatItem}
        keyExtractor={item => item.userId}
        showsVerticalScrollIndicator={false}
      />
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: '#bebebe',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'semibold',
    color: '#333',
  },
  searchButton: {
    padding: 8,
  },
  container: {
    flex: 1,
    backgroundColor: '#f2f2f3',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    margin: 8,
    marginBottom: 0,
    borderColor: '#999',
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
  },
  listContent: {
    padding: 16,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  profilePicture: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 16,
    backgroundColor: '#ddd',
  },
  chatInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  chatName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  lastMessage: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  datetime: {
    fontSize: 12,
    color: '#999',
    marginLeft: 12,
  },
});

export default ChatsListScreen; 