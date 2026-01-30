import { Image } from 'react-native';
import { ScrollView } from 'react-native';

import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Dimensions,
    Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Document } from '@prinkout/types/quickPrint.types';
import CustomDropdown from '@prinkout/components/CustomDropdown';
import * as DocumentPicker from 'expo-document-picker';
import { fetchSizeOptionsWithCache, fetchTextureOptionsWithCache, DropdownOption } from '@prinkout/services/optionsApi';
import Selector from './Toggler';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const DocumentCard = ({ doc, setDocuments, goToShopStep }: { doc: Document, setDocuments: React.Dispatch<React.SetStateAction<Document[]>>, goToShopStep: () => void}) => {
    const [sizeOptions, setSizeOptions] = useState<DropdownOption[]>([]);
    const [textureOptions, setTextureOptions] = useState<DropdownOption[]>([]);
    const [isLoadingOptions, setIsLoadingOptions] = useState(false);
    const navigation = useNavigation<any>();

    useEffect(() => {
        const loadOptions = async () => {
            setIsLoadingOptions(true);
            try {
                const [sizes, textures] = await Promise.all([
                    fetchSizeOptionsWithCache(),
                    fetchTextureOptionsWithCache()
                ]);
                setSizeOptions(sizes);
                setTextureOptions(textures);
            } catch (error) {
                console.error('Failed to load options:', error);
                Alert.alert(
                    'Error', 
                    'Failed to load dropdown options. Please check your connection and try again.',
                    [
                        { text: 'Retry', onPress: () => loadOptions() },
                        { text: 'Cancel', style: 'cancel' }
                    ]
                );
            } finally {
                setIsLoadingOptions(false);
            }
        };

        loadOptions();
    }, []);

    const toggleDocumentExpansion = (id: number) => {
        setDocuments(prev =>
            prev.map(doc =>
                doc.id === id ? { ...doc, expanded: !doc.expanded } : { ...doc, expanded: false }
            )
        );
    };
    const updateDocument = (docId: number, field: keyof Document, value: any) => {
        setDocuments(prev =>
            prev.map(doc => doc.id === docId ? { ...doc, [field]: value } : doc)
        );
    };
    const uploadDocument = async (docId: number) => {
        try {
            const result = await DocumentPicker.getDocumentAsync({
                type: ['application/pdf', 'image/*'],
                copyToCacheDirectory: true,
            });

            if (result.assets && result.assets.length > 0) {
                const file = result.assets[0];
                updateDocument(docId, 'uploadedFile', file);
                Alert.alert('Success', `File "${file.name}" uploaded successfully`);
            }
        } catch (error) {
            console.error('Upload error:', error);
            Alert.alert('Error', 'Failed to upload document');
        }
    };

    function navigateToNextPage(): void {
        console.log('caling goToShopStep.');
        goToShopStep();
    }

    const handleEdit = (docId: number) => {
        console.log('Edit', `Edit action for document ID: ${docId}`);
  console.log("Edit action for document ID:", doc.id);
  navigation.navigate("EditScreen", { doc });

    };

    const handleMenu = (docId: number) => {
    Alert.alert('Menu', `Menu action for document ID: ${docId}`);
    };
    return (
        <ScrollView style={{ flex: 1 }}>
            <View key={doc.id} style={styles.documentCard}>
        <TouchableOpacity
            style={styles.documentHeader}
            onPress={() => toggleDocumentExpansion(doc.id)}
        >
            <View style={styles.documentHeaderContent}>
                <TextInput
                    style={styles.documentNameInput}
                    value={doc.name}
                    onChangeText={(text) => updateDocument(doc.id, 'name', text)}
                    placeholder="Document name"
                />
                <Ionicons
                    name={doc.expanded ? "chevron-up" : "chevron-down"}
                    size={20}
                    color="#666"
                />
            </View>
            {/* New Button on the right */}
            <TouchableOpacity
                style={styles.nextPageButton}
                onPress={() => navigateToNextPage()}  
            >
              <Ionicons name="print-outline" size={24} color={"#333"} />
  
            </TouchableOpacity>
        </TouchableOpacity>


            {doc.expanded && (
                <View style={styles.documentContent}>
                    {isLoadingOptions && (
                        <View style={styles.loadingContainer}>
                            <Text style={styles.loadingText}>Loading options...</Text>
                        </View>
                    )}
                    
                    <CustomDropdown
                        options={sizeOptions}
                        selected={doc.size}
                        setSelected={(val) => updateDocument(doc.id, 'size', val)}
                        placeholder={isLoadingOptions ? "Loading sizes..." : "Select Size"}
                        disabled={isLoadingOptions}
                    />

                    <CustomDropdown
                        options={textureOptions}
                        selected={doc.texture}
                        setSelected={(val) => updateDocument(doc.id, 'texture', val)}
                        placeholder={isLoadingOptions ? "Loading textures..." : "Select Texture"}
                        disabled={isLoadingOptions}
                    />

                    <View style={styles.uploadSection}>
                        <TouchableOpacity
                            style={[
                                styles.uploadCard,
                                doc.uploadedFile && styles.uploadCardSuccess
                            ]}
                            onPress={() => uploadDocument(doc.id)}
                        >
                            <Ionicons name="menu" size={20} style={styles.menuIcon} />
                            <Ionicons
                                name={doc.uploadedFile ? "checkmark-circle" : "cloud-upload-outline"}
                                size={40}
                                color={doc.uploadedFile ? "#4CAF50" : "#888"}
                            />
                            <Text style={styles.uploadText}>
                                {doc.uploadedFile ? doc.uploadedFile.name : 'Upload File'}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity 
                            style={[styles.uploadCard, { marginTop: 10, height: 60, borderColor: '#2196F3', backgroundColor: '#e3f2fd' }]}
                            onPress={() => navigation.navigate('DocumentScanner', { docId: doc.id })}
                        >
                             <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Ionicons name="document-attach-outline" size={24} color="#2196F3" />
                                <Text style={[styles.uploadText, { marginTop: 0, marginLeft: 10, color: '#2196F3', fontWeight: 'bold' }]}>
                                    Process & Size (PDF/IMG)
                                </Text>
                             </View>
                        </TouchableOpacity>

                        {/* Image Preview: show if file is an image */}
                        {doc.uploadedFile && doc.uploadedFile.mimeType?.startsWith('image/') && (
                            <Image
                                source={{ uri: doc.uploadedFile.uri }}
                                style={styles.imagePreview}
                                resizeMode="cover"
                            />
                        )}

                        <View style={styles.actionRow}>
                            <TouchableOpacity style={styles.actionIcon}
                                onPress={() => handleEdit(doc.id)}
                            >
                                <Ionicons name="pencil" size={16} color="#333" />
                            </TouchableOpacity>

                            <View style={{ width: 16 }} />

                            <TouchableOpacity style={styles.actionIcon}
                                onPress={() => handleMenu(doc.id)}
                            >
                                <Ionicons name="ellipsis-vertical" size={16} color="#333" />
                            </TouchableOpacity>
                            </View>

                    </View>
                </View>
            )}
        </View>
        </ScrollView>
    )
};

export default DocumentCard;

const styles = StyleSheet.create({
    imagePreview: {
        marginTop: 12,
        width: width * 0.6,
        height: undefined,
        aspectRatio: 0.5,
        maxHeight: 400, 
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        backgroundColor: '#fff',
    },

    documentCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        marginBottom: 16,
        overflow: 'hidden',
    },

    documentHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',  // Space out the left and right items
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#f8f8f8',
    },

    documentHeaderContent: {
        flexDirection: 'row',          // Align TextInput and Chevron icon in a row
        alignItems: 'center',          // Vertically center the items
        flex: 1,                       // Allow the content to take up available space
    },

    documentNameInput: {
        flex: 1,
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
        paddingRight: 10,              // Space between input and icon
    },

    nextPageButton: {
        backgroundColor: '#e8e4e4',    // Light gray button background
        borderRadius: 20,              // Circular button
        width: 40,                     // Button size
        height: 40,                    // Button size
        justifyContent: 'center',      // Center the icon inside
        alignItems: 'center',          // Center the icon inside
    },

    documentContent: {
        padding: 16,
        gap: 12,
    },

    uploadSection: {
        alignItems: 'center',
        marginTop: 8,
    },

    uploadCard: {
        width: width * 0.7,
        height: 120,
        backgroundColor: '#f9f9f9',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#e0e0e0',
        borderStyle: 'dashed',
        position: 'relative',
    },

    uploadCardSuccess: {
        borderColor: '#4CAF50',
        backgroundColor: '#f1f8e9',
    },

    menuIcon: {
        position: 'absolute',
        top: 8,
        left: 8,
        color: '#666',
    },

    uploadText: {
        marginTop: 8,
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        paddingHorizontal: 16,
    },
    loadingContainer: {
        padding: 12,
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 8,
    },
    loadingText: {
        fontSize: 14,
        color: '#666',
        fontStyle: 'italic',
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 12,
        paddingHorizontal: 8,
    },

    actionIcon: {
        backgroundColor: '#f8f8f8',
        padding: 8,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
});
