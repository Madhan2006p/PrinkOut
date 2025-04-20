import React, { createContext, useState, useEffect, ReactNode, SetStateAction } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loadContent } from '@/Services/contentService';

interface UserType{
    authenticated: boolean, 
    data: object | undefined
    phoneNumber: string
}
export interface AuthContextType {
    user: UserType;
    setUser: React.Dispatch<React.SetStateAction<UserType>>
}

export const AuthContext = createContext<AuthContextType | null>(null);

const defaultUser = {
    authenticated: false, 
    data: undefined,
    phoneNumber: ""
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<UserType>(defaultUser);
    console.log("auth context rerendering");

    const loadUser = async () => {
        const token = await AsyncStorage.getItem('token');
        const classKey = await AsyncStorage.getItem('classKey');
        console.log("load user is called");
        if (token && !user.authenticated && classKey) {
            try {
                console.log("classkey found, jwt key found");
                await loadContent(classKey);
            } catch (error) {
                console.error('Failed to load user:', error);
                await AsyncStorage.removeItem('token');
                await AsyncStorage.removeItem('classKey');
            }
        };
        //if only token is found and classKey is not found // user jwt check needs to be done
        //TODO
    }

    useEffect(() => {loadUser()}, []);

    return (
        <AuthContext.Provider value={{ user, setUser }}>
        {children}
        </AuthContext.Provider>
    );
};