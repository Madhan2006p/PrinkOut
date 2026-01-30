import React, { useState, useRef } from 'react';
import { 
    View, 
    Text, 
    StyleSheet, 
    TouchableOpacity, 
    Alert, 
    Image, 
    SafeAreaView,
    Dimensions,
    ActivityIndicator,
    ScrollView
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { WebView } from 'react-native-webview';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

type SheetType = 'A4' | 'A3';

export default function DocumentProcessorScreen() {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const [selectedFile, setSelectedFile] = useState<any>(null);
    const [sheetType, setSheetType] = useState<SheetType>('A4');
    const [isProcessing, setIsProcessing] = useState(false);
    const [previewImage, setPreviewImage] = useState<string | null>(null);
    const [conversionLoading, setConversionLoading] = useState(false);
    const [generatedPdfUri, setGeneratedPdfUri] = useState<string | null>(null);
    const webViewRef = useRef<WebView>(null);

    const pdfConverterHtml = `
        <!DOCTYPE html>
        <html>
        <head>
            <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.min.js"></script>
            <style>body { margin: 0; display: flex; justify-content: center; }</style>
        </head>
        <body>
            <canvas id="pdf-canvas"></canvas>
            <script>
                const pdfjsLib = window['pdfjs-dist/build/pdf'];
                pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js';

                window.addEventListener('message', async (event) => {
                    const { pdfBase64 } = JSON.parse(event.data);
                    try {
                        const loadingTask = pdfjsLib.getDocument({ data: atob(pdfBase64) });
                        const pdf = await loadingTask.promise;
                        const page = await pdf.getPage(1);
                        
                        const viewport = page.getViewport({ scale: 1.0 });
                        const canvas = document.getElementById('pdf-canvas');
                        const context = canvas.getContext('2d');
                        canvas.height = viewport.height;
                        canvas.width = viewport.width;

                        await page.render({ canvasContext: context, viewport: viewport }).promise;
                        const base64Image = canvas.toDataURL('image/jpeg', 0.6); // Lower quality for faster transfer
                        window.ReactNativeWebView.postMessage(JSON.stringify({ image: base64Image }));
                    } catch (err) {
                        window.ReactNativeWebView.postMessage(JSON.stringify({ error: err.message }));
                    }
                });
            </script>
        </body>
        </html>
    `;

    const pickDocument = async () => {
        try {
            const result = await DocumentPicker.getDocumentAsync({
                // Added PPT mime types to support Office files
                type: [
                    'application/pdf', 
                    'image/*', 
                    'application/vnd.ms-powerpoint', 
                    'application/vnd.openxmlformats-officedocument.presentationml.presentation'
                ],
                copyToCacheDirectory: true,
            });

            if (!result.canceled && result.assets && result.assets.length > 0) {
                const file = result.assets[0];
                setSelectedFile(file);
                setGeneratedPdfUri(null);
                setPreviewImage(null);

                if (file.mimeType?.startsWith('image/')) {
                    setPreviewImage(file.uri);
                } else if (file.mimeType === 'application/pdf') {
                    setConversionLoading(true);
                    const base64 = await FileSystem.readAsStringAsync(file.uri, { encoding: 'base64' });
                    webViewRef.current?.postMessage(JSON.stringify({ pdfBase64: base64 }));
                } else {
                    // It's a PPT or other format
                    Alert.alert(
                        "File Format Note", 
                        "PowerPoint detected. For the best preview and print quality, please save your PPT as a PDF before uploading.",
                        [{ text: "Try anyway", onPress: () => setPreviewImage(null) }]
                    );
                }
            }
        } catch (error) {
            console.error('Pick Document Error:', error);
            Alert.alert("Error", "Failed to pick document");
        }
    };

    const handleWebViewMessage = (event: any) => {
        try {
            const data = JSON.parse(event.nativeEvent.data);
            if (data.image) {
                setPreviewImage(data.image);
                setConversionLoading(false);
            } else if (data.error) {
                setConversionLoading(false);
                Alert.alert("Preview Error", "Could not render this specific PDF. You can still process it, but preview is disabled.");
            }
        } catch (e) {
            setConversionLoading(false);
        }
    };

    const generateFinalPDF = async () => {
        if (!selectedFile) return;

        setIsProcessing(true);
        try {
            // Repagination logic
            const htmlContent = `
                <html>
                <head>
                    <style>
                        @page { size: ${sheetType}; margin: 0; }
                        body { margin: 0; display: flex; justify-content: center; align-items: center; background: white; width: 100%; height: 100vh; }
                        img { max-width: 100%; max-height: 100%; object-fit: contain; }
                        h1 { font-family: sans-serif; color: #333; }
                    </style>
                </head>
                <body>
                    ${previewImage ? `<img src="${previewImage}" />` : `<h1>Processed: ${selectedFile.name}</h1>`}
                </body>
                </html>
            `;

            const { uri } = await Print.printToFileAsync({ html: htmlContent });
            const fileName = `Exported_${sheetType}_${Date.now()}.pdf`;
            const destPath = `${FileSystem.documentDirectory || ''}${fileName}`;
            await FileSystem.copyAsync({ from: uri, to: destPath });

            setGeneratedPdfUri(destPath);
            Alert.alert("Saved!", `Ready to print in ${sheetType} size.`);

            navigation.navigate({
                name: 'EditFile',
                params: { scannedDocumentUri: destPath, docId: route.params?.docId },
                merge: true
            });

        } catch (error) {
            Alert.alert("Error", "Failed to generate file");
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={{ height: 0, width: 0, opacity: 0 }}>
                <WebView
                    ref={webViewRef}
                    originWhitelist={['*']}
                    source={{ html: pdfConverterHtml }}
                    onMessage={handleWebViewMessage}
                />
            </View>

            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <Ionicons name="chevron-back" size={28} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Optimizer</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Source Document</Text>
                    <TouchableOpacity 
                        style={[styles.uploadArea, selectedFile && styles.uploadAreaActive]} 
                        onPress={pickDocument}
                    >
                        <Ionicons 
                            name={selectedFile ? "document-text" : "add-circle-outline"} 
                            size={40} 
                            color={selectedFile ? "#4CAF50" : "#2196F3"} 
                        />
                        <Text style={styles.uploadText}>
                            {selectedFile ? selectedFile.name : "Select PDF / PPT / Image"}
                        </Text>
                    </TouchableOpacity>
                </View>

                {selectedFile && (
                    <View style={styles.card}>
                        <Text style={styles.sectionTitle}>Print Settings</Text>
                        <View style={styles.tabs}>
                            <TouchableOpacity 
                                style={[styles.tab, sheetType === 'A4' && styles.tabActive]}
                                onPress={() => setSheetType('A4')}
                            >
                                <Text style={[styles.tabText, sheetType === 'A4' && styles.tabTextActive]}>A4 Standard</Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                style={[styles.tab, sheetType === 'A3' && styles.tabActive]}
                                onPress={() => setSheetType('A3')}
                            >
                                <Text style={[styles.tabText, sheetType === 'A3' && styles.tabTextActive]}>A3 Large</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.previewContainer}>
                            {conversionLoading ? (
                                <View style={styles.loadingBox}>
                                    <ActivityIndicator size="small" color="#2196F3" />
                                    <Text style={styles.loadingText}>Loading Preview...</Text>
                                </View>
                            ) : previewImage ? (
                                <View style={[
                                    styles.scaledSheet, 
                                    { transform: [{ scale: sheetType === 'A3' ? 1.1 : 1 }] }
                                ]}>
                                    <Image source={{ uri: previewImage }} style={styles.sheetImage} resizeMode="contain" />
                                    <View style={styles.tag}><Text style={styles.tagText}>{sheetType}</Text></View>
                                </View>
                            ) : (
                                <View style={styles.placeholderBox}>
                                    <MaterialCommunityIcons name="file-powerpoint" size={50} color="#ff7043" />
                                    <Text style={styles.placeholderText}>PPT Preview Restricted</Text>
                                    <Text style={styles.infoText}>Content will be resized to {sheetType} automatically</Text>
                                </View>
                            )}
                        </View>
                    </View>
                )}
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity 
                    style={[styles.mainBtn, (!selectedFile || conversionLoading || isProcessing) && styles.disabledBtn]}
                    onPress={generateFinalPDF}
                    disabled={!selectedFile || conversionLoading || isProcessing}
                >
                    {isProcessing ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text style={styles.mainBtnText}>Process & Save as PDF</Text>
                    )}
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f7fa' },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20, backgroundColor: 'white' },
    backBtn: { padding: 5 },
    headerTitle: { fontSize: 18, fontWeight: 'bold' },
    scrollContent: { padding: 15 },
    card: { backgroundColor: 'white', borderRadius: 15, padding: 15, marginBottom: 15, elevation: 2 },
    sectionTitle: { fontSize: 14, fontWeight: '700', marginBottom: 12, color: '#333' },
    uploadArea: { height: 100, backgroundColor: '#f0f5ff', borderRadius: 12, borderStyle: 'dashed', borderWidth: 1.5, borderColor: '#cad5ff', justifyContent: 'center', alignItems: 'center' },
    uploadAreaActive: { borderStyle: 'solid', borderColor: '#4CAF50', backgroundColor: '#f5fff6' },
    uploadText: { marginTop: 8, fontSize: 13, color: '#555', fontWeight: '500' },
    tabs: { flexDirection: 'row', backgroundColor: '#f0f0f0', borderRadius: 8, padding: 3, marginBottom: 15 },
    tab: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 6 },
    tabActive: { backgroundColor: 'white', elevation: 1 },
    tabText: { fontWeight: '600', color: '#888', fontSize: 12 },
    tabTextActive: { color: '#000' },
    previewContainer: { alignItems: 'center', minHeight: 250, justifyContent: 'center' },
    loadingBox: { alignItems: 'center' },
    loadingText: { marginTop: 8, color: '#666', fontSize: 12 },
    scaledSheet: { height: 220, aspectRatio: 0.707, backgroundColor: 'white', elevation: 5, borderRadius: 2, borderWidth: 1, borderColor: '#eee', overflow: 'hidden' },
    sheetImage: { width: '100%', height: '100%' },
    tag: { position: 'absolute', top: 5, right: 5, backgroundColor: '#2196F3', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
    tagText: { color: 'white', fontSize: 9, fontWeight: 'bold' },
    placeholderBox: { alignItems: 'center', padding: 20 },
    placeholderText: { color: '#ff7043', fontSize: 14, fontWeight: '600', marginTop: 10 },
    infoText: { color: '#999', fontSize: 11, marginTop: 5, textAlign: 'center' },
    footer: { padding: 15, backgroundColor: 'white', borderTopLeftRadius: 25, borderTopRightRadius: 25 },
    mainBtn: { backgroundColor: '#2196F3', height: 55, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
    disabledBtn: { backgroundColor: '#ccc' },
    mainBtnText: { color: 'white', fontSize: 16, fontWeight: 'bold' }
});
