import React, { useState, useEffect } from 'react';
import { 
    View, 
    Text, 
    StyleSheet, 
    FlatList, 
    Image, 
    TouchableOpacity, 
    Alert, 
    ActivityIndicator,
    SafeAreaView,
    Dimensions
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system';
import { Ionicons } from '@expo/vector-icons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

type ParamList = {
    PDFPreview: {
        images: string[];
        docId?: number;
    };
    ImageCropper: {
        imageUri: string;
        index: number;
        onSave: (uri: string) => void;
    };
};

export default function PDFPreviewScreen() {
    const navigation = useNavigation<any>();
    const route = useRoute<RouteProp<ParamList, 'PDFPreview'>>();
    const [images, setImages] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const [pdfUri, setPdfUri] = useState<string | null>(null);

    useEffect(() => {
        if (route.params?.images && route.params.images.length > 0) {
            setImages(route.params.images);
        }
    }, [route.params?.images]);

    // Convert image to base64 for HTML embedding
    const imageToBase64 = async (uri: string): Promise<string> => {
        try {
            const base64 = await FileSystem.readAsStringAsync(uri, {
                encoding: FileSystem.EncodingType.Base64,
            });
            return `data:image/jpeg;base64,${base64}`;
        } catch (error) {
            console.error('Failed to convert image to base64:', error);
            return uri; // Fallback to original URI
        }
    };

    // Handle crop action
    const handleCrop = (uri: string, index: number) => {
        navigation.navigate('ImageCropper', {
            imageUri: uri,
            index,
            onSave: (newUri: string) => {
                setImages(prev => {
                    const newImages = [...prev];
                    newImages[index] = newUri;
                    return newImages;
                });
                setPdfUri(null); // Reset PDF when images change
            }
        });
    };

    // Delete a page
    const handleDelete = (index: number) => {
        if (images.length === 1) {
            Alert.alert(
                "Delete Last Page?",
                "This will remove the only page. You'll need to scan again.",
                [
                    { text: "Cancel", style: "cancel" },
                    {
                        text: "Delete",
                        style: "destructive",
                        onPress: () => {
                            setImages([]);
                            setPdfUri(null);
                        }
                    }
                ]
            );
        } else {
            setImages(prev => prev.filter((_, i) => i !== index));
            setPdfUri(null);
        }
    };

    // Generate PDF from images
    const generatePDF = async () => {
        if (images.length === 0) {
            Alert.alert("No Pages", "Please add at least one page to generate PDF.");
            return;
        }

        setLoading(true);
        try {
            // Convert all images to base64 for reliable embedding
            const base64Images: string[] = [];
            for (const img of images) {
                const base64 = await imageToBase64(img);
                base64Images.push(base64);
            }

            // Create HTML with embedded base64 images
            let htmlContent = `
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <style>
                        @page {
                            margin: 0;
                            size: A4;
                        }
                        * {
                            margin: 0;
                            padding: 0;
                            box-sizing: border-box;
                        }
                        html, body {
                            width: 100%;
                            height: 100%;
                        }
                        .page {
                            width: 210mm;
                            min-height: 297mm;
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            page-break-after: always;
                            background: white;
                            padding: 10mm;
                        }
                        .page:last-child {
                            page-break-after: auto;
                        }
                        .page img {
                            max-width: 100%;
                            max-height: 277mm;
                            object-fit: contain;
                        }
                    </style>
                </head>
                <body>
            `;

            for (const base64Img of base64Images) {
                htmlContent += `<div class="page"><img src="${base64Img}" /></div>`;
            }

            htmlContent += `</body></html>`;

            // Generate PDF file
            const result = await Print.printToFileAsync({
                html: htmlContent,
                base64: false,
            });

            setPdfUri(result.uri);
            
            Alert.alert(
                "PDF Generated! 🎉", 
                "Your document is ready. You can now share it or use it for printing.",
                [{ text: "OK" }]
            );

        } catch (error) {
            console.error("PDF Generation Error:", error);
            Alert.alert(
                "Generation Failed", 
                "Could not generate PDF. Please try again.\n\nError: " + (error as Error).message
            );
        } finally {
            setLoading(false);
        }
    };

    // Share PDF
    const sharePDF = async () => {
        if (!pdfUri) {
            await generatePDF();
            return;
        }

        try {
            const isAvailable = await Sharing.isAvailableAsync();
            if (isAvailable) {
                await Sharing.shareAsync(pdfUri, {
                    mimeType: 'application/pdf',
                    dialogTitle: 'Share Scanned Document',
                });
            } else {
                Alert.alert("Sharing Unavailable", "Sharing is not available on this device.");
            }
        } catch (error) {
            console.error("Share Error:", error);
            Alert.alert("Share Failed", "Could not share the PDF.");
        }
    };

    // Use PDF for printing
    const usePDF = async () => {
        let uri = pdfUri;
        
        if (!uri) {
            // Generate first if not already done
            setLoading(true);
            try {
                const base64Images: string[] = [];
                for (const img of images) {
                    const base64 = await imageToBase64(img);
                    base64Images.push(base64);
                }

                let htmlContent = `<!DOCTYPE html><html><head><style>
                    @page { margin: 0; }
                    .page { width: 100%; height: 100vh; display: flex; justify-content: center; align-items: center; page-break-after: always; }
                    .page img { max-width: 100%; max-height: 100%; object-fit: contain; }
                </style></head><body>`;
                
                for (const base64Img of base64Images) {
                    htmlContent += `<div class="page"><img src="${base64Img}" /></div>`;
                }
                htmlContent += `</body></html>`;

                const result = await Print.printToFileAsync({ html: htmlContent });
                uri = result.uri;
                setPdfUri(uri);
            } catch (error) {
                Alert.alert("Error", "Failed to generate PDF");
                setLoading(false);
                return;
            }
            setLoading(false);
        }

        // Navigate back with the PDF
        navigation.navigate({
            name: 'MainApp',
            params: { 
                scannedDocumentUri: uri, 
                docId: route.params?.docId 
            },
            merge: true
        });
    };

    // Render image card
    const renderImageCard = ({ item, index }: { item: string; index: number }) => (
        <View style={styles.cardContainer}>
            <TouchableOpacity 
                style={styles.imageCard}
                onPress={() => handleCrop(item, index)}
                activeOpacity={0.9}
            >
                <Image 
                    source={{ uri: item }} 
                    style={styles.cardImage}
                    resizeMode="cover"
                />
                
                {/* Page number */}
                <View style={styles.pageNumBadge}>
                    <Text style={styles.pageNumText}>Page {index + 1}</Text>
                </View>

                {/* Edit hint */}
                <View style={styles.editHint}>
                    <Ionicons name="crop" size={16} color="white" />
                    <Text style={styles.editHintText}>Tap to edit</Text>
                </View>
            </TouchableOpacity>

            {/* Delete button */}
            <TouchableOpacity 
                style={styles.deleteBtn}
                onPress={() => handleDelete(index)}
            >
                <Ionicons name="close" size={18} color="white" />
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity 
                    onPress={() => navigation.goBack()}
                    style={styles.backBtn}
                >
                    <Ionicons name="arrow-back" size={24} color="#333" />
                </TouchableOpacity>
                
                <Text style={styles.headerTitle}>
                    {images.length} {images.length === 1 ? 'Page' : 'Pages'} Scanned
                </Text>

                <TouchableOpacity 
                    onPress={sharePDF}
                    style={styles.shareBtn}
                >
                    <Ionicons name="share-outline" size={24} color="#2196F3" />
                </TouchableOpacity>
            </View>

            {/* Images Grid */}
            {images.length > 0 ? (
                <FlatList
                    data={images}
                    renderItem={renderImageCard}
                    keyExtractor={(_, index) => `page-${index}`}
                    numColumns={2}
                    contentContainerStyle={styles.gridContainer}
                    showsVerticalScrollIndicator={false}
                />
            ) : (
                <View style={styles.emptyContainer}>
                    <Ionicons name="document-outline" size={80} color="#ddd" />
                    <Text style={styles.emptyText}>No pages scanned</Text>
                    <TouchableOpacity 
                        style={styles.goBackBtn}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.goBackBtnText}>Go back to scan</Text>
                    </TouchableOpacity>
                </View>
            )}

            {/* PDF Status */}
            {pdfUri && (
                <View style={styles.pdfStatus}>
                    <Ionicons name="checkmark-circle" size={22} color="#4CAF50" />
                    <Text style={styles.pdfStatusText}>PDF Ready</Text>
                </View>
            )}

            {/* Footer */}
            {images.length > 0 && (
                <View style={styles.footer}>
                    <TouchableOpacity 
                        style={[styles.generateBtn, loading && styles.btnDisabled]}
                        onPress={generatePDF}
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <ActivityIndicator color="white" size="small" />
                                <Text style={styles.btnText}>Generating...</Text>
                            </>
                        ) : (
                            <>
                                <Ionicons name="document-text" size={22} color="white" />
                                <Text style={styles.btnText}>
                                    {pdfUri ? 'Regenerate PDF' : 'Generate PDF'}
                                </Text>
                            </>
                        )}
                    </TouchableOpacity>

                    {pdfUri && (
                        <TouchableOpacity 
                            style={styles.useBtn}
                            onPress={usePDF}
                        >
                            <Ionicons name="print" size={22} color="white" />
                            <Text style={styles.btnText}>Use for Print</Text>
                        </TouchableOpacity>
                    )}
                </View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 14,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    backBtn: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
    shareBtn: {
        padding: 8,
    },
    gridContainer: {
        padding: 10,
    },
    cardContainer: {
        flex: 1,
        margin: 6,
        maxWidth: (SCREEN_WIDTH - 44) / 2,
    },
    imageCard: {
        aspectRatio: 0.75,
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: 'white',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 3,
    },
    cardImage: {
        width: '100%',
        height: '100%',
    },
    pageNumBadge: {
        position: 'absolute',
        bottom: 40,
        left: 8,
        backgroundColor: 'rgba(0,0,0,0.7)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 10,
    },
    pageNumText: {
        color: 'white',
        fontSize: 12,
        fontWeight: '600',
    },
    editHint: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0,0,0,0.6)',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 8,
    },
    editHintText: {
        color: 'white',
        fontSize: 12,
        marginLeft: 6,
    },
    deleteBtn: {
        position: 'absolute',
        top: 6,
        right: 6,
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#ff4444',
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    emptyText: {
        fontSize: 18,
        color: '#999',
        marginTop: 16,
        marginBottom: 20,
    },
    goBackBtn: {
        backgroundColor: '#2196F3',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 25,
    },
    goBackBtnText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
    pdfStatus: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        backgroundColor: '#e8f5e9',
        borderTopWidth: 1,
        borderTopColor: '#c8e6c9',
    },
    pdfStatusText: {
        color: '#4CAF50',
        fontSize: 15,
        fontWeight: '600',
        marginLeft: 8,
    },
    footer: {
        padding: 16,
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
        gap: 10,
    },
    generateBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#2196F3',
        paddingVertical: 15,
        borderRadius: 12,
        gap: 10,
    },
    useBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#4CAF50',
        paddingVertical: 15,
        borderRadius: 12,
        gap: 10,
    },
    btnDisabled: {
        opacity: 0.6,
    },
    btnText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
});
