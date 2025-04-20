// import React, { useContext } from "react";
// import { View, TouchableOpacity, Alert, Text } from "react-native";
// import { AuthContext } from "../../Store/AuthProvider";
// import styles from "./SettingsScreen.styles";

// const SettingsScreen: React.FC = () => {
// 	const auth = useContext(AuthContext);

// 	const logout = async () => {
// 		Alert.alert(
// 			"Confirm Logout",
// 			"Are you sure you want to logout?",
// 			[
// 				{ text: "No", style: "cancel" },
// 				{ text: "Yes", onPress: async () => await auth?.logout() },
// 			],
// 			{ cancelable: true }
// 		);
// 	};

// 	return (
// 		<View style={styles.container}>
// 			<TouchableOpacity onPress={logout} style={styles.logoutButton}>
// 				<Text style={styles.logoutButtonText}>Log Out</Text>
// 			</TouchableOpacity>
// 		</View>
// 	);
// };

// export default SettingsScreen;
