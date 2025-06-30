import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import ScreenLayout from '../../components/ScreenLayout';

// Mock data for chat items
const mockChats = [
  {
    id: '1',
    name: 'John Doe',
    lastMessage: 'Hey, how are you doing?',
    datetime: '2:30 PM',
    profilePicture: 'https://via.placeholder.com/50',
  },
  {
    id: '2',
    name: 'Jane Smith',
    lastMessage: 'The document has been sent successfully',
    datetime: '1:45 PM',
    profilePicture: 'https://via.placeholder.com/50',
  },
  {
    id: '3',
    name: 'Mike Johnson',
    lastMessage: 'Can you review the latest changes?',
    datetime: '12:20 PM',
    profilePicture: 'https://via.placeholder.com/50',
  },
  {
    id: '4',
    name: 'Sarah Wilson',
    lastMessage: 'Meeting scheduled for tomorrow at 10 AM',
    datetime: '11:15 AM',
    profilePicture: 'https://via.placeholder.com/50',
  },
  {
    id: '5',
    name: 'David Brown',
    lastMessage: 'Thanks for the quick response!',
    datetime: '10:30 AM',
    profilePicture: 'https://via.placeholder.com/50',
  },
];

const ChatsListScreen: React.FC = () => {
  const navigation = useNavigation();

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
        data={mockChats}
        renderItem={renderChatItem}
        keyExtractor={item => item.id}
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