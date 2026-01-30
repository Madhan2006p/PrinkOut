import React, { useContext, useState, useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AuthNavigator from './AuthNavigator';
import CustomBottomTabNavigator from '../components/CustomBottomTabNavigator';
import HomePage from '../../HomePage';
import { AuthContext } from '../context/AuthContext';
import EditScreen from '@prinkout/screens/folder/EditScreen';
import DocumentScannerScreen from '../screens/scanner/DocumentScannerScreen';
import PDFPreviewScreen from '../screens/scanner/PDFPreviewScreen';
import ImageCropperScreen from '../screens/scanner/ImageCropperScreen';
import OnboardingWalkthrough from '../components/OnboardingWalkthrough';

const Stack = createStackNavigator();
const ONBOARDING_KEY = '@prinkout_onboarding_completed';

const RootNavigator = () => {
  const { user } = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  const checkOnboardingStatus = async () => {
    try {
      const completed = await AsyncStorage.getItem(ONBOARDING_KEY);
      setShowOnboarding(completed !== 'true');
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      setShowOnboarding(false);
    } finally {
      setIsLoading(false);
    }
  };

  const completeOnboarding = async () => {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
      setShowOnboarding(false);
    } catch (error) {
      console.error('Error saving onboarding status:', error);
      setShowOnboarding(false);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#667eea" />
      </View>
    );
  }

  // Show onboarding for first-time users (even before auth)
  if (showOnboarding) {
    return <OnboardingWalkthrough onComplete={completeOnboarding} />;
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      {user ? (
        // User is authenticated
        <>
          <Stack.Screen name="MainApp" component={CustomBottomTabNavigator} />
          <Stack.Screen name="EditScreen" component={EditScreen} />
          <Stack.Screen name="DocumentScanner" component={DocumentScannerScreen} options={{ headerShown: false }} />
          <Stack.Screen name="PDFPreview" component={PDFPreviewScreen} options={{ title: 'Preview PDF', headerShown: true }} />
          <Stack.Screen name="ImageCropper" component={ImageCropperScreen} options={{ headerShown: false }} />
          {/* <Stack.Screen name="HomePage" component={HomePage} /> {/* check and remove if not needed */}
        </>
      ) : (
        // User is not authenticated
        <Stack.Screen name="Auth" component={AuthNavigator} />
      )}
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});

export default RootNavigator;