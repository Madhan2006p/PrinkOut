import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getFiles, FileItem, deleteFile } from '@prinkout/services/fileApi';

type FolderStackNavProps = {
  FolderScreen: { id: string };
  FolderList: undefined;
};

const actions = [
  { icon: 'create-outline', label: 'Edit' },
  { icon: 'swap-horizontal-outline', label: 'Move' },
  { icon: 'archive-outline', label: 'Compress' },
  { icon: 'share-outline', label: 'Share' },
  { icon: 'cloud-download-outline', label: 'Download' },
  { icon: 'trash-outline', label: 'Delete' },
];

const FolderScreen: React.FC = () => {
  const route = useRoute<RouteProp<FolderStackNavProps, 'FolderScreen'>>();
  const { id: folderId } = route.params;
  const queryClient = useQueryClient();

  // Fetch files
  const { data: files = [], isLoading, isError, isFetching, refetch } = useQuery({
    queryKey: ['files', folderId],
    queryFn: () => getFiles(folderId),
  });

  // Delete file mutation
  const deleteMutation = useMutation({
    mutationFn: (fileId: string) => deleteFile(folderId, fileId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['files', folderId] }),
  });

  const handleDelete = (fileId: string) => {
    deleteMutation.mutate(fileId);
  };

  const renderDocument = ({ item }: { item: FileItem }) => (
    <View style={styles.docCard}>
      <Image source={{ uri: item.preview }} style={styles.docPreview} />
      <View style={styles.docInfo}>
        <Text style={styles.docName}>{item.name}</Text>
        <Text style={styles.docDate}>{item.date}</Text>
      </View>
      <View style={styles.docActions}>
        {actions.map(action => (
          <TouchableOpacity
            key={action.label}
            style={styles.docActionBtn}
            onPress={
              action.label === 'Delete'
                ? () => handleDelete(item.id)
                : undefined
            }
          >
            <Text style={styles.docActionLabel}>{action.label}</Text>
            <Ionicons name={action.icon as any} size={16} color="#333" />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  if (isLoading) {
    return <View style={styles.container}><Text>Loading...</Text></View>;
  }
  if (isError) {
    return <View style={styles.container}><Text style={{ color: 'red' }}>Failed to load documents.</Text></View>;
  }

  return (
    <FlatList
      contentContainerStyle={styles.container}
      data={files}
      renderItem={renderDocument}
      keyExtractor={item => item.id}
      refreshing={isFetching && !isLoading}
      onRefresh={async () => { await refetch(); }}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f2f2f3',
    padding: 16,
    borderRadius: 32,
    margin: 8,
    borderColor: '#999',
    borderWidth: 1
  },
  docCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    padding: 12,
    borderBottomColor: '#e5e5e5',
    borderBottomWidth: 2
  },
  docPreview: {
    width: 60,
    height: '100%',
    borderRadius: 8,
    backgroundColor: '#fff',
    marginRight: 16,
  },
  docInfo: {
    flex: 1,
    justifyContent: 'center',
    borderRightColor: '#777',
    borderRightWidth: 2,
    paddingVertical: 24
  },
  docName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#222',
    marginBottom: 4,
  },
  docDate: {
    fontSize: 13,
    color: '#888',
  },
  docActions: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginLeft: 12,
  },
  docActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
    flex: 1,
    minWidth: 100,
  },
  docActionLabel: {
    fontSize: 13,
    color: '#333',
    marginRight: 6,
  },
});

export default FolderScreen; 