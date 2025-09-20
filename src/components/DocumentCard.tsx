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

const { width } = Dimensions.get('window');

const DocumentCard = ({ doc, setDocuments }: { doc: Document, setDocuments: React.Dispatch<React.SetStateAction<Document[]>> }) => {
    const [sizeOptions, setSizeOptions] = useState<DropdownOption[]>([]);
    const [textureOptions, setTextureOptions] = useState<DropdownOption[]>([]);
    const [isLoadingOptions, setIsLoadingOptions] = useState(false);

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

    return (
        <ScrollView style={{ flex: 1 }}>
            <View key={doc.id} style={styles.documentCard}>
            <TouchableOpacity
                style={styles.documentHeader}
                onPress={() => toggleDocumentExpansion(doc.id)}
            >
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

                        {/* Image Preview: show if file is an image */}
                        {doc.uploadedFile && doc.uploadedFile.mimeType?.startsWith('image/') && (
                            <Image
                                source={{ uri: doc.uploadedFile.uri }}
                                style={styles.imagePreview}
                                resizeMode="cover"
                            />
                        )}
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
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        backgroundColor: '#f8f8f8',
    },
    documentNameInput: {
        flex: 1,
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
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
})