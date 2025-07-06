import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import { Text, View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AuthStackNavigationProp } from "../../navigation/AuthNavigator";
// import { auth } from "@prinkout/config/firebase";
import { signInWithPhoneNumber, ConfirmationResult } from "firebase/auth";

export default function LoginScreen() {
    const [mobileNumber, setMobileNumber] = useState("");
    const [otp, setOTP] = useState("");
    const [waitingForOtp, setWaitingForOtp] = useState(false);
    const [verifier, setVerifier] = useState<ConfirmationResult>();

    const navigation = useNavigation<AuthStackNavigationProp>();

    const requestOtp = async () => {
        // setWaitingForOtp(true);
        // signInWithPhoneNumber(auth, mobileNumber, {
        //     type: "recaptcha",
        //     verify: async () => ("")
        // })
        // .then((result: ConfirmationResult) => {
        //     setVerifier(result);
        // }, (reason: any) => console.error);
    }

    const handleLogin = async () => {
        if (!verifier) {
            console.log(verifier);
            setWaitingForOtp(false);
        }
        if (verifier?.confirm(otp))
            navigation.navigate("SignUp", { mobileNumber });
        // auth.beforeAuthStateChanged()
    }

    return (
        <SafeAreaView style={styles.container}>
            {waitingForOtp ?
                <View style={styles.formContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Enter OTP"
                    value={otp}
                    onChangeText={setOTP}
                    keyboardType="number-pad"
                    maxLength={6}
                />
                    <TouchableOpacity style={styles.button} onPress={handleLogin}>
                        <Text style={styles.buttonText}>Verify</Text>
                    </TouchableOpacity>
                </View>
            : <View style={styles.formContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Enter mobile number"
                    value={mobileNumber}
                    onChangeText={setMobileNumber}
                    keyboardType="phone-pad"
                    maxLength={15}
                />
                <TouchableOpacity style={styles.button} onPress={requestOtp}>
                    <Text style={styles.buttonText}>Login</Text>
                </TouchableOpacity>
            </View>}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    formContainer: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    input: {
        borderWidth: 1,
        borderRadius: 8,
        padding: 15,
        marginBottom: 20,
        fontSize: 16,
    },
    button: {
        borderRadius: 8,
        padding: 15,
        alignItems: 'center',
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '600',
    },
});