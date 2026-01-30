import React, { useState, useRef, useEffect } from 'react';
import { 
    View, 
    Text, 
    StyleSheet, 
    Image, 
    Dimensions, 
    TouchableOpacity, 
    PanResponder, 
    Alert,
    SafeAreaView 
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import * as ImageManipulator from 'expo-image-manipulator';
import { Ionicons } from '@expo/vector-icons';

type ParamList = {
    ImageCropper: {
        imageUri: string;
        index: number;
        onSave: (uri: string) => void;
    };
};

const SCREEN_WIDTH = Dimensions.get('window').width;
const SCREEN_HEIGHT = Dimensions.get('window').height;
const IMAGE_AREA_HEIGHT = SCREEN_HEIGHT - 200;

export default function ImageCropperScreen() {
    const navigation = useNavigation<any>();
    const route = useRoute<RouteProp<ParamList, 'ImageCropper'>>();
    const { imageUri, onSave } = route.params;

    const [imageLayout, setImageLayout] = useState({ width: 0, height: 0 });
    const [originalImageSize, setOriginalImageSize] = useState({ width: 0, height: 0 });
    const [imageOffset, setImageOffset] = useState({ x: 0, y: 0 });
    const [isProcessing, setIsProcessing] = useState(false);

    // Crop box state
    const [box, setBox] = useState({
        x: 40,
        y: 40,
        w: SCREEN_WIDTH - 80,
        h: (SCREEN_WIDTH - 80) * 1.3
    });
    const lastBox = useRef({ x: 40, y: 40, w: SCREEN_WIDTH - 80, h: (SCREEN_WIDTH - 80) * 1.3 });

    useEffect(() => {
        Image.getSize(imageUri, (width, height) => {
            setOriginalImageSize({ width, height });
        }, (err) => console.error("Failed to get image size:", err));
    }, [imageUri]);

    // Calculate rendered image dimensions (for contain mode)
    const calculateRenderedImage = () => {
        if (imageLayout.width === 0 || originalImageSize.width === 0) {
            return { renderW: 0, renderH: 0, renderX: 0, renderY: 0 };
        }

        const viewRatio = imageLayout.width / imageLayout.height;
        const imgRatio = originalImageSize.width / originalImageSize.height;

        let renderW, renderH, renderX, renderY;

        if (viewRatio > imgRatio) {
            renderH = imageLayout.height;
            renderW = renderH * imgRatio;
            renderX = (imageLayout.width - renderW) / 2;
            renderY = 0;
        } else {
            renderW = imageLayout.width;
            renderH = renderW / imgRatio;
            renderX = 0;
            renderY = (imageLayout.height - renderH) / 2;
        }

        return { renderW, renderH, renderX, renderY };
    };

    // Move crop box
    const moveResponder = PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderGrant: () => {
            lastBox.current = { ...box };
        },
        onPanResponderMove: (_, gesture) => {
            const newX = Math.max(0, Math.min(lastBox.current.x + gesture.dx, imageLayout.width - box.w));
            const newY = Math.max(0, Math.min(lastBox.current.y + gesture.dy, imageLayout.height - box.h));
            setBox(prev => ({ ...prev, x: newX, y: newY }));
        },
    });

    // Resize from bottom-right corner
    const resizeResponder = PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderGrant: () => {
            lastBox.current = { ...box };
        },
        onPanResponderMove: (_, gesture) => {
            const newW = Math.max(80, Math.min(lastBox.current.w + gesture.dx, imageLayout.width - box.x));
            const newH = Math.max(80, Math.min(lastBox.current.h + gesture.dy, imageLayout.height - box.y));
            setBox(prev => ({ ...prev, w: newW, h: newH }));
        },
    });

    // Resize from top-left corner
    const resizeTopLeftResponder = PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderGrant: () => {
            lastBox.current = { ...box };
        },
        onPanResponderMove: (_, gesture) => {
            const dx = gesture.dx;
            const dy = gesture.dy;
            const newX = Math.max(0, lastBox.current.x + dx);
            const newY = Math.max(0, lastBox.current.y + dy);
            const newW = Math.max(80, lastBox.current.w - dx);
            const newH = Math.max(80, lastBox.current.h - dy);
            setBox({ x: newX, y: newY, w: newW, h: newH });
        },
    });

    const performCrop = async () => {
        if (originalImageSize.width === 0) {
            Alert.alert("Error", "Image not loaded yet. Please wait.");
            return;
        }

        setIsProcessing(true);
        try {
            const { renderW, renderH, renderX, renderY } = calculateRenderedImage();

            if (renderW === 0) {
                Alert.alert("Error", "Unable to calculate crop dimensions.");
                setIsProcessing(false);
                return;
            }

            // Convert box coordinates to original image coordinates
            const scale = originalImageSize.width / renderW;

            const cropX_in_render = box.x - renderX;
            const cropY_in_render = box.y - renderY;

            let finalCropX = Math.max(0, cropX_in_render * scale);
            let finalCropY = Math.max(0, cropY_in_render * scale);
            let finalCropW = Math.min(originalImageSize.width - finalCropX, box.w * scale);
            let finalCropH = Math.min(originalImageSize.height - finalCropY, box.h * scale);

            // Ensure minimum crop size
            if (finalCropW < 50) finalCropW = 50;
            if (finalCropH < 50) finalCropH = 50;

            const result = await ImageManipulator.manipulateAsync(
                imageUri,
                [{ 
                    crop: { 
                        originX: finalCropX, 
                        originY: finalCropY, 
                        width: finalCropW, 
                        height: finalCropH 
                    } 
                }],
                { compress: 0.9, format: ImageManipulator.SaveFormat.JPEG }
            );

            onSave(result.uri);
            navigation.goBack();

        } catch (error) {
            console.error("Crop error:", error);
            Alert.alert("Error", "Failed to crop image. Please try again.");
        } finally {
            setIsProcessing(false);
        }
    };

    const skipCrop = () => {
        onSave(imageUri);
        navigation.goBack();
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
                    <Ionicons name="close" size={28} color="white" />
                </TouchableOpacity>
                
                <Text style={styles.headerTitle}>Crop Document</Text>
                
                <TouchableOpacity onPress={skipCrop} style={styles.headerBtn}>
                    <Text style={styles.skipText}>Skip</Text>
                </TouchableOpacity>
            </View>

            {/* Instructions */}
            <View style={styles.instructions}>
                <Text style={styles.instructionText}>
                    Drag corners to select the document area
                </Text>
            </View>

            {/* Image Area */}
            <View 
                style={styles.imageArea}
                onLayout={(e) => setImageLayout(e.nativeEvent.layout)}
            >
                <Image
                    source={{ uri: imageUri }}
                    style={styles.targetImage}
                    resizeMode="contain"
                />

                {/* Crop Box Overlay */}
                <View
                    style={[styles.cropBox, {
                        left: box.x,
                        top: box.y,
                        width: box.w,
                        height: box.h,
                    }]}
                    {...moveResponder.panHandlers}
                >
                    {/* Grid lines */}
                    <View style={styles.gridVertical1} />
                    <View style={styles.gridVertical2} />
                    <View style={styles.gridHorizontal1} />
                    <View style={styles.gridHorizontal2} />

                    {/* Corner handles */}
                    <View style={[styles.cornerHandle, styles.handleTopLeft]} {...resizeTopLeftResponder.panHandlers}>
                        <View style={styles.handleInner} />
                    </View>
                    <View style={[styles.cornerHandle, styles.handleTopRight]}>
                        <View style={styles.handleInner} />
                    </View>
                    <View style={[styles.cornerHandle, styles.handleBottomLeft]}>
                        <View style={styles.handleInner} />
                    </View>
                    <View style={[styles.cornerHandle, styles.handleBottomRight]} {...resizeResponder.panHandlers}>
                        <View style={[styles.handleInner, styles.handleInnerActive]} />
                    </View>
                </View>

                {/* Dark overlay outside crop area */}
                <View style={[styles.overlay, styles.overlayTop, { height: box.y }]} />
                <View style={[styles.overlay, styles.overlayBottom, { top: box.y + box.h, height: imageLayout.height - box.y - box.h }]} />
                <View style={[styles.overlay, styles.overlayLeft, { top: box.y, height: box.h, width: box.x }]} />
                <View style={[styles.overlay, styles.overlayRight, { top: box.y, height: box.h, left: box.x + box.w, width: imageLayout.width - box.x - box.w }]} />
            </View>

            {/* Footer */}
            <View style={styles.footer}>
                <TouchableOpacity 
                    style={styles.cancelBtn}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="close-circle" size={24} color="#ff5252" />
                    <Text style={styles.cancelBtnText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={[styles.applyBtn, isProcessing && styles.disabledBtn]}
                    onPress={performCrop}
                    disabled={isProcessing}
                >
                    {isProcessing ? (
                        <Text style={styles.applyBtnText}>Processing...</Text>
                    ) : (
                        <>
                            <Ionicons name="checkmark-circle" size={24} color="white" />
                            <Text style={styles.applyBtnText}>Apply Crop</Text>
                        </>
                    )}
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1a1a2e',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    headerBtn: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: 'white',
    },
    skipText: {
        color: '#4CAF50',
        fontSize: 16,
        fontWeight: '600',
    },
    instructions: {
        alignItems: 'center',
        paddingVertical: 8,
    },
    instructionText: {
        color: '#888',
        fontSize: 14,
    },
    imageArea: {
        flex: 1,
        marginHorizontal: 10,
        marginVertical: 10,
        position: 'relative',
    },
    targetImage: {
        width: '100%',
        height: '100%',
    },
    cropBox: {
        position: 'absolute',
        borderWidth: 2,
        borderColor: '#4CAF50',
        borderStyle: 'solid',
    },
    gridVertical1: {
        position: 'absolute',
        left: '33%',
        top: 0,
        bottom: 0,
        width: 1,
        backgroundColor: 'rgba(76, 175, 80, 0.3)',
    },
    gridVertical2: {
        position: 'absolute',
        left: '66%',
        top: 0,
        bottom: 0,
        width: 1,
        backgroundColor: 'rgba(76, 175, 80, 0.3)',
    },
    gridHorizontal1: {
        position: 'absolute',
        top: '33%',
        left: 0,
        right: 0,
        height: 1,
        backgroundColor: 'rgba(76, 175, 80, 0.3)',
    },
    gridHorizontal2: {
        position: 'absolute',
        top: '66%',
        left: 0,
        right: 0,
        height: 1,
        backgroundColor: 'rgba(76, 175, 80, 0.3)',
    },
    cornerHandle: {
        position: 'absolute',
        width: 44,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
    },
    handleTopLeft: {
        top: -22,
        left: -22,
    },
    handleTopRight: {
        top: -22,
        right: -22,
    },
    handleBottomLeft: {
        bottom: -22,
        left: -22,
    },
    handleBottomRight: {
        bottom: -22,
        right: -22,
    },
    handleInner: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#4CAF50',
        borderWidth: 3,
        borderColor: 'white',
    },
    handleInnerActive: {
        backgroundColor: '#81C784',
        transform: [{ scale: 1.1 }],
    },
    overlay: {
        position: 'absolute',
        backgroundColor: 'rgba(0,0,0,0.55)',
    },
    overlayTop: {
        top: 0,
        left: 0,
        right: 0,
    },
    overlayBottom: {
        left: 0,
        right: 0,
    },
    overlayLeft: {
        left: 0,
    },
    overlayRight: {},
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 20,
        gap: 16,
    },
    cancelBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        borderRadius: 12,
        backgroundColor: 'rgba(255,82,82,0.15)',
        borderWidth: 1,
        borderColor: '#ff5252',
        gap: 8,
    },
    cancelBtnText: {
        color: '#ff5252',
        fontSize: 16,
        fontWeight: '600',
    },
    applyBtn: {
        flex: 1.5,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        borderRadius: 12,
        backgroundColor: '#4CAF50',
        gap: 8,
    },
    disabledBtn: {
        opacity: 0.6,
    },
    applyBtnText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
});
