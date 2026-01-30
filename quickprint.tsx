import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Document } from '@prinkout/types/quickPrint.types';
import ScreenLayout from '@prinkout/components/ScreenLayout';
import Selector from '@prinkout/components/Toggler';
import DocumentCard from '@prinkout/components/DocumentCard';

// Types
type PrintStep = "init" | "shops" | "order_confirmation";

export default function QuickPrint() {
  const navigation = useNavigation();
  const [colorToggle, setColorToggle] = useState<boolean>(false);
  const [printStep, setPrintStep] = useState<PrintStep>("init");
  const route = useRoute<any>();
  const [documents, setDocuments] = useState<Document[]>([
    { id: 1, name: 'Document 1', expanded: true, size: '', texture: '' },
  ]);

  useEffect(() => {
    if (route.params?.scannedDocumentUri && route.params?.docId) {
       const { scannedDocumentUri, docId } = route.params;
       setDocuments(prev => prev.map(d => d.id === docId ? { 
           ...d, 
           uploadedFile: { uri: scannedDocumentUri, name: 'Scanned Document.pdf', mimeType: 'application/pdf', size: 0 } as any // Mock file object
       } : d));
       // Clear params to prevent re-trigger on focus if needed, but params usually persist until changed.
       navigation.setParams({ scannedDocumentUri: undefined, docId: undefined } as any);
    }
  }, [route.params?.scannedDocumentUri, route.params?.docId]);

  const addDocument = () => {
    const newId = Date.now(); // Better unique ID
    setDocuments(prev => [...prev, {
      id: newId,
      name: `Document ${prev.length + 1}`,
      expanded: false,
      size: '',
      texture: ''
    }]);
  };

  const handlePrint = () => {
    const validDocs = documents.filter(doc => doc.uploadedFile && doc.size && doc.texture);
    if (validDocs.length === 0) {
      Alert.alert('Missing Information', 'Please upload files and select size/texture for all documents');
      return;
    }
    setPrintStep("shops");
  };

  // Components
  const InitStep = () => (
    <>
      {documents.map(doc => <DocumentCard key={doc.id} doc={doc} setDocuments={setDocuments} goToShopStep={goToShopStep}  />)}
      {/* <View style={styles.colorToggleSection}>
        <Text style={styles.toggleText}>B/W</Text>
        <Switch
          value={colorToggle}
          onValueChange={setColorToggle}
          thumbColor={colorToggle ? '#000' : '#ccc'}
          trackColor={{ false: '#ccc', true: '#666' }}
        />
        <Text style={styles.toggleText}>COLOR</Text>
      </View> */}

      {/* <TouchableOpacity style={styles.printButton} onPress={handlePrint}>
        <MaterialIcons name="print" size={20} color="#fff" />
        <Text style={styles.printText}>Find Print Shops</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.addButton} onPress={addDocument}>
        <Ionicons name="add" size={24} color="#fff" />
      </TouchableOpacity> */}

      <View style={{ height: 50 }}></View>
    </>
  );

  const goToShopStep = () => {
    const validDocs = documents.filter(doc => doc.uploadedFile && doc.size && doc.texture);
    if (validDocs.length === 0) {
      Alert.alert('Missing Information', 'Please upload files and select size/texture for all documents');
      return;
    }
    setPrintStep("shops");
  };

  const ShopsStep = () => (
    <View style={styles.shopsContainer}>
      <Text style={styles.stepTitle}>Available Print Shops</Text>
      <Text style={styles.stepSubtitle}>Select a shop to continue</Text>
      {/* Add shop cards here */}
      <TouchableOpacity
        style={styles.shopCard}
        onPress={() => setPrintStep("order_confirmation")}
      >
        <Text>Digital Printing Solutions - 0.5km away</Text>
      </TouchableOpacity>
    </View>
  );

  const OrderConfirmationStep = () => (
    <View style={styles.orderContainer}>
      <View style={styles.shopHeader}>
        <View style={styles.shopInfoRow}>
          <Image
            style={styles.shopLogo}
            source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
          />
          <View style={styles.shopInfo}>
            <Text style={styles.shopName}>Digital Printing Solutions</Text>
            <Text style={styles.shopAddress}>
              22, Madambakkam Main Rd, opp. to medplus, Jyothi Nagar,
              Noothencheri, Madambakkam, Chennai, Tamil Nadu 600126
            </Text>
          </View>
        </View>
        <View style={styles.shopStatusRow}>
          <Text style={styles.shopStatus}>Open · 0.5 kms away</Text>
        </View>
      </View>
      <Selector />
    </View>
  );

  const renderStep = () => {
    switch (printStep) {
      case "init": return <InitStep />;
      case "shops": return <ShopsStep />;
      case "order_confirmation": return <OrderConfirmationStep />;
      default: return <InitStep />;
    }
  };

  return (
    <ScreenLayout
      header={
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Quick Print</Text>
          <View style={{ width: 24 }} />
        </View>
      }
    >
      <View style={{ flex: 1, justifyContent: 'flex-end', borderTopLeftRadius: 20, borderTopRightRadius: 20, }}>
        <View style={styles.mainContainer}>
          <ScrollView
            contentContainerStyle={styles.container}
            showsVerticalScrollIndicator={false}
          >
            {renderStep()}
          </ScrollView>
        </View>
      </View>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    justifyContent: "flex-end",
    maxHeight: '90%',
    backgroundColor: '#f5f5f5',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
  // Container
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingBottom: 100,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    minHeight: '90%',
  },
  // Color Toggle
  colorToggleSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  toggleText: {
    fontSize: 16,
    fontWeight: '500',
    marginHorizontal: 16,
    color: '#333',
  },
  // Buttons
  printButton: {
    backgroundColor: '#000',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  printText: {
    color: '#fff',
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
  },
  addButton: {
    alignSelf: 'center',
    backgroundColor: '#666',
    borderRadius: 28,
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Steps
  stepTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  stepSubtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  shopsContainer: {
    padding: 4,
  },
  shopCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },

  // Order Confirmation
  orderContainer: {
    flex: 1,
  },
  shopHeader: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  shopInfoRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  shopLogo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
    backgroundColor: '#f0f0f0',
  },
  shopInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  shopName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  shopAddress: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  shopStatusRow: {
    flexDirection: 'row',
  },
  shopStatus: {
    fontSize: 12,
    color: '#999',
  },
});