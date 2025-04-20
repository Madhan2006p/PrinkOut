import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import SignupScreen from '../Screens/SignupScreen/SignupScreen';
import OTPScreen from '@/Screens/OTPScreen/OTPScreen';

const AuthStack: React.FC = () => {
    
    const Stack = createStackNavigator();

    return (
            <Stack.Navigator 
                initialRouteName="Signup" 
                screenOptions={{
                headerShown: false, 
            }}>
                <Stack.Screen name="Signup" component={SignupScreen} />
                <Stack.Screen name="OTPScreen" component={OTPScreen} />
            </Stack.Navigator>
    );
}

export default AuthStack;