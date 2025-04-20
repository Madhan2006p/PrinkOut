import { useContext, useRef, useState } from "react";
import {
	TextInput,
	View,
	Text,
	TouchableOpacity,
	Keyboard,
	SafeAreaView,
	ActivityIndicator,
} from "react-native";
import styles from "./OTPScreen.styles";
import { AuthContext } from "@/store/AuthProvider";
import { postResquest } from "@/Services/apiService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { RESEND_OTP_URL, VERIFY_OTP_URL } from "@/constants/Properties";

const OTPScreen: React.FC = () => {
	const OTP_LENGTH = 4;
	const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
	const [loading, setLoading] = useState(false);
	const [validationText, setValidationText] = useState<string | null>(null);
	const inputRefs = useRef<Array<TextInput | null>>([]);
	const auth = useContext(AuthContext);

	const verifyOtp = async (otp: string) => {
		try {
			const response = await postResquest(VERIFY_OTP_URL, {
				mobile: auth?.user.phoneNumber,
				otp: otp,
			});
			if (response.data.success === false)
				if (response.data.error === "Invalid OTP") {
					setOtp(() => Array(OTP_LENGTH).fill(""));
					setValidationText("Incorrect OTP try again");
					return;
				} else return;
			auth?.setUser((prev) => ({
				...prev,
				data: response.data.data,
				authenticated: true,
			}));
			const token = response.headers["set-cookie"]?.[0]
				?.split("=")?.[1]
				?.split(";")?.[0];
			if (token) {
				console.log("Token:", token);
				await AsyncStorage.setItem("token", token);
			}
		} catch (error) {
			console.error("Signup failed:", error);
			throw new Error("OTP failed. Please check your credentials.");
		}
	};

	const resendOtp = async () => {
		try {
			await postResquest(RESEND_OTP_URL, {
				mobile: auth?.user.phoneNumber,
			});
			setValidationText("A new otp has been sent again");
		} catch (error) {
			console.error("Signup failed:", error);
			throw new Error("Signup failed. Please check your credentials.");
		}
	};
	const handleSubmit = async () => {
		if (otp.some((digit) => digit === "")) {
			Keyboard.dismiss();
			setValidationText("Please fill in all the fields.");
			inputRefs.current[otp.findIndex((digit) => digit === "")]?.focus();
			return;
		}
		setLoading(true);
		await verifyOtp(otp.join(""));
	};

	const handleResend = () => {
		resendOtp();
		setOtp(() => Array(OTP_LENGTH).fill(""));
	};

	const handleInputChange = (value: string, index: number) => {
		if (value.length < otp[index].length) {
			setOtp((prev) => {
				const newOtp = [...prev];
				newOtp[index] = "";
				return newOtp;
			});
			if (index > 0) {
				inputRefs.current[index - 1]?.focus();
			}
		}
		value = value.replace(/[^0-9]/g, "");

		if (value.length === 1) {
			setOtp((prev) => {
				const newOtp = [...prev];
				newOtp[index] = value;
				return newOtp;
			});
			// Focus the next input if available
			if (index < inputRefs.current.length - 1) {
				inputRefs.current[index + 1]?.focus();
			}
		} else if (value === "") {
			// Clear the current input
			setOtp((prev) => {
				const newOtp = [...prev];
				newOtp[index] = value;
				return newOtp;
			});
		}
	};

	return (
		<SafeAreaView style={{ flex: 1 }}>
			<View style={styles.container}>
				<Text style={styles.mainHeading}>Enter OTP</Text>
				<Text style={styles.otpSubheading}>
					We have sent a verification code to your mobile number
				</Text>

				<View style={styles.inputContainer}>
					{otp.map((_, index) => (
						<TextInput
							key={index}
							style={styles.otpInput}
							keyboardType="number-pad"
							maxLength={1}
							value={otp[index]}
							onChangeText={(value) =>
								handleInputChange(value, index)
							}
							ref={(ref) => (inputRefs.current[index] = ref)}
						/>
					))}
				</View>

				<TouchableOpacity
					style={styles.submitButton}
					onPress={handleSubmit}
					disabled={loading}
				>
					{loading ? (
						<ActivityIndicator size="small" color="white" />
					) : (
						<Text style={styles.submitButtonText}>Submit</Text>
					)}
				</TouchableOpacity>

				{validationText != null && (
					<View>
						<Text style={styles.validationText}>
							{validationText}
						</Text>
					</View>
				)}

				<View style={styles.resendContainer}>
					<Text style={styles.resendText}>
						Didn't receive the code?
					</Text>
					<TouchableOpacity onPress={handleResend}>
						<Text style={styles.resendButton}>Resend Code</Text>
					</TouchableOpacity>
				</View>
			</View>
		</SafeAreaView>
	);
};

export default OTPScreen;
