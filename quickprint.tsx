import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Switch,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Dimensions,
  Platform,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

export default function QuickPrint() {
  const navigation = useNavigation();
  const [colorToggle, setColorToggle] = useState(false); // Toggle state
  const [size, setSize] = useState(''); // Size input state
  const [texture, setTexture] = useState(''); // Texture input state
  const [documents, setDocuments] = useState([
    { id: 1, name: 'Document 1', expanded: true },
    { id: 2, name: 'Document 2', expanded: false },
    { id: 3, name: 'Document 3', expanded: false },
  ]);

  const handlePrint = () => {
    alert(`Printing with settings:\nSize: ${size}\nTexture: ${texture}\nMode: ${colorToggle ? 'Color' : 'B/W'}`);
  };

  const handleUpload = async () => {
    try {
      const result: DocumentPicker.DocumentPickerResult = await DocumentPicker.getDocumentAsync();

      if (result.assets && result.assets.length > 0) {
        const file = result.assets[0];
        alert(`File selected:\nName: ${file.name}\nURI: ${file.uri}`);
      } else {
        alert('No file selected.');
      }
    } catch (error) {
      console.error('Error picking document:', error);
      alert('An error occurred while picking the document.');
    }
  };

  const handleAddDocument = () => {
    const newId = documents.length + 1;
    setDocuments([...documents, { id: newId, name: `Document ${newId}`, expanded: false }]);
  };

  const toggleDocumentExpansion = (id: number) => {
    setDocuments((prevDocs) =>
      prevDocs.map((doc) =>
        doc.id === id ? { ...doc, expanded: !doc.expanded } : { ...doc, expanded: false }
      )
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/** Back Button */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>

        <Text style={styles.header}>Edit</Text>

        {/** Documents Section */}
        {documents.map((doc) => (
          <View key={doc.id}>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => toggleDocumentExpansion(doc.id)}
            >
              <TextInput
                style={{ fontSize: 16 }}
                value={doc.name}
                onChangeText={(text) =>
                  setDocuments((prevDocs) =>
                    prevDocs.map((d) => (d.id === doc.id ? { ...d, name: text } : d))
                  )
                }
              />
              <Ionicons
                name={doc.expanded ? "chevron-up" : "chevron-down"}
                size={20}
                color="#000"
                style={styles.arrowIcon}
              />
            </TouchableOpacity>
            {doc.expanded && (
              <View>
                <TextInput
                  style={styles.dropdown}
                  placeholder="Enter Size"
                  value={size}
                  onChangeText={setSize}
                />
                <TextInput
                  style={styles.dropdown}
                  placeholder="Enter Texture"
                  value={texture}
                  onChangeText={setTexture}
                />
                <View style={styles.uploadSection}>
                  <Text style={styles.paperSize}>A4 - 210 x 297 mm</Text>
                  <TouchableOpacity style={styles.uploadCard} onPress={handleUpload}>
                    <Ionicons name="menu" size={20} style={styles.menuIcon} />
                    <Ionicons name="cloud-upload-outline" size={40} color="#888" />
                    <Text style={styles.uploadText}>Upload</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.toggleRow}>
                  <Text style={styles.toggleText}>B/W</Text>
                  <Switch
                    value={colorToggle}
                    onValueChange={setColorToggle}
                    thumbColor={colorToggle ? '#000' : '#ccc'}
                  />
                  <Text style={styles.toggleText}>COLOR</Text>
                </View>
              </View>
            )}
          </View>
        ))}

        {/** Print Button */}
        <TouchableOpacity style={styles.printButton} onPress={handlePrint}>
          <MaterialIcons name="print" size={20} color="#fff" />
          <Text style={styles.printText}>Print</Text>
        </TouchableOpacity>

        {/** Add Document Button */}
        <TouchableOpacity style={styles.plusButton} onPress={handleAddDocument}>
          <Text style={styles.plusText}>+</Text>
        </TouchableOpacity>
      </ScrollView>

      {/** Bottom Nav */}
      <View style={styles.bottomNav}>
        <Text>📁 Folder</Text>
        <Text>📰 Blog</Text>
        <TouchableOpacity style={styles.navPrint}>
          <MaterialIcons name="print" size={20} color="#fff" />
          <Text style={styles.navPrintText}>Print</Text>
        </TouchableOpacity>
        <Text>💬 Chats</Text>
        <Text>👤 Profile</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: Platform.OS === 'android' ? 30 : 0,
  },
  scroll: {
    backgroundColor: '#f2f2f2',
    paddingBottom: 120,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
  },
  backButton: {
    marginBottom: 10,
  },
  header: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 20,
  },
  dropdown: {
    backgroundColor: '#e5e5e5',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    fontSize: 16,
  },
  uploadSection: {
    alignItems: 'center',
    marginTop: 20,
  },
  paperSize: {
    fontSize: 13,
    marginBottom: 8,
  },
  uploadCard: {
    width: width * 0.5,
    height: width * 0.6,
    backgroundColor: '#fff',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    position: 'relative',
  },
  menuIcon: {
    position: 'absolute',
    top: 10,
    left: 10,
    color: '#333',
  },
  uploadText: {
    marginTop: 10,
    fontSize: 14,
    color: '#555',
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 18,
  },
  toggleText: {
    fontSize: 14,
    marginHorizontal: 10,
  },
  printButton: {
    backgroundColor: '#000',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 14,
    marginBottom: 16,
    marginHorizontal: 40,
  },
  printText: {
    color: '#fff',
    marginLeft: 8,
    fontSize: 16,
  },
  plusButton: {
    alignSelf: 'center',
    backgroundColor: '#666',
    borderRadius: 25,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusText: {
    fontSize: 24,
    color: '#fff',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: '#fff',
    position: 'absolute',
    bottom: 0,
    width: '100%',
    alignItems: 'center',
  },
  navPrint: {
    backgroundColor: '#000',
    padding: 10,
    borderRadius: 30,
    alignItems: 'center',
  },
  navPrintText: {
    fontSize: 12,
    color: '#fff',
  },
  arrowIcon: {
    position: 'absolute',
    right: 10,
    top: 14,
  },
});
