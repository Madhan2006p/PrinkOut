import { useState, useContext } from "react";
import { Text, TouchableOpacity, View, ActivityIndicator, Alert, TextInput } from "react-native";
import styles from "./SignupScreen.styles";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../../store/AuthProvider";
import { postResquest } from "@/Services/apiService";
import { IS_EXISTING_USER_URL, LOGIN_URL, REGISTER_URL } from "@/constants/Properties";
import countryCodelist from "../../constants/countryCodeList";
import Dropdown from "@/components/Dropdown/Dropdown";
import { COLORS } from "@/constants/Colors";

const SignupScreen: React.FC = () => {
	const auth = useContext(AuthContext);
	const [phoneNumber, setPhoneNumber] = useState({
		countryCode: {
			label: "+91 IN",
			value: { format: "XXXXX XXXXX", maxLength: 10 },
		},
		number: "",
	});
	const { countryCode, number } = phoneNumber;
	const [loading, setLoading] = useState(false);
	const navigator = useNavigation();

	const isExistingUser = async (userNumber: string) => {
		try {
			const response = await postResquest(`${IS_EXISTING_USER_URL}${userNumber}`);
			console.log("is existing user completed", response.data);
			if (response.data.data === true)
			await postResquest(LOGIN_URL, { mobile: userNumber });
			else await postResquest(REGISTER_URL, { mobile: userNumber });
		} catch (error) {
			console.error("Signup failed:", error);
			throw new Error("Signup failed. Please check your credentials.");
		}
	};

	const Signup = async () => {
		if (number === "") {
			Alert.alert("Incorrect value", "Please enter a number");
			return;
		}
		try {
			setLoading(true);
			const derivedNumber = `${countryCode.label.substring(0,countryCode.label.length - 3)}${number}`;
			auth?.setUser((prev) => ({
			...prev,
			phoneNumber: derivedNumber,
			}));
			console.log("signup clicked: ", derivedNumber);
			await isExistingUser(derivedNumber);
			navigator.replace("OTPScreen");
		} catch (error) {
			console.log("Error occurred while calling existing user");
		}
	};

	const handleCodeChange = (value: string) => {
	const selectedCode = countryCodelist.find(item => item.label === value);
	if (selectedCode) {
		setPhoneNumber((prev) => ({
		...prev,
		countryCode: selectedCode,
		}));
	}
	};

	const handleTextChange = (value: string) => {
		setPhoneNumber((prev) => ({
			...prev,
			number: value,
		}));
	};

	return (
	<View style={styles.container}>
		<Text style={styles.title}>Welcome!</Text>
		<Text style={styles.subtitle}>Enter your phone number to continue</Text>
		<View style={styles.row}>	
			<Dropdown
				list={countryCodelist.map((item) => item.label)}
				setStateVariable={handleCodeChange}
				stateVariable={countryCode.label}
				placeHolder="Select Country"	
			/>
			<TextInput
				placeholder={countryCode.value.format || "Enter phone number"}
				keyboardType="phone-pad"
				maxLength={countryCode.value.maxLength}
				value={number}
				onChangeText={handleTextChange}
				style={styles.inputfield}
				placeholderTextColor={COLORS.lightBlue}
				/>
		</View>
		<TouchableOpacity onPress={Signup} disabled={loading} style={styles.buttonContainer}>
				{loading ? 
					<ActivityIndicator size="small" color="white" />:
					<Text style={styles.buttonText}>Signup</Text>}
		</TouchableOpacity>
	</View>
	);
};

export default SignupScreen;