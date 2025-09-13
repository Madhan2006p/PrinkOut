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
import ScreenLayout from '@prinkout/components/ScreenLayout';
import CustomDropdown from '@prinkout/components/CustomDropdown';

const { width } = Dimensions.get('window');

export default function QuickPrint() {
  const navigation = useNavigation();
  const [colorToggle, setColorToggle] = useState(false); // Toggle state

  const sizeOptions = [
    { label: 'A4 (210 x 297 mm)', value: 'A4' },
    { label: 'A3 (297 x 420 mm)', value: 'A3' },
    { label: 'A5 (148 x 210 mm)', value: 'A5' },
    { label: 'Letter (216 x 279 mm)', value: 'Letter' },
    { label: 'Legal (216 x 356 mm)', value: 'Legal' },
  ];
  const textureOptions = [
    { label: 'Glossy', value: 'glossy' },
    { label: 'Matte', value: 'matte' },
    { label: 'Satin', value: 'satin' },
    { label: 'Textured', value: 'textured' },
    { label: 'Smooth', value: 'smooth' },
  ];
  const [documents, setDocuments] = useState([
    { id: 1, name: 'Document 1', expanded: true, size: '', texture: '' },
  ]);

  const handlePrint = () => {
    alert(`Printing with settings:\nSize: ${"size"}\nTexture: ${"texture"}\nMode: ${colorToggle ? 'Color' : 'B/W'}`);
  };
  const handleChange = (docId: number, value: string, field: "size" | "texture") => {
    setDocuments(prev => prev.map(doc => doc.id === docId ? { ...doc, [field]: value } : doc));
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
    setDocuments([...documents, { id: newId, name: `Document ${newId}`, expanded: false, size: '', texture: '' }]);
  };

  const toggleDocumentExpansion = (id: number) => {
    setDocuments((prevDocs) =>
      prevDocs.map((doc) =>
        doc.id === id ? { ...doc, expanded: !doc.expanded } : { ...doc, expanded: false }
      )
    );
  };

  const header = (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Quick Print</Text>
    </View>
  );

  return (
    <ScreenLayout header={header}>
      <ScrollView contentContainerStyle={styles.scroll}>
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
                <CustomDropdown
                  options={sizeOptions}
                  selected={doc.size}
                  setSelected={(val) => handleChange(doc.id, val, "size")}
                  placeholder="Select Size"
                />
                <CustomDropdown
                  options={textureOptions}
                  selected={doc.texture}
                  setSelected={(val) => handleChange(doc.id, val, "texture")}
                  placeholder="Select Texture"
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
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#bebebe',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'semibold',
    color: '#000',
    flex: 1,
  },
  scroll: {
    backgroundColor: '#f2f2f2',
    paddingBottom: 120,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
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
