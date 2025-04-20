import React, { useContext, useEffect } from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { useNavigation } from "@react-navigation/native";
import HomeTabNavigator from "./HomeTabNavigator";
// import VideoScreen from "@/Screens/VideoScreen/VideoScreen";
// import SettingsScreen from "@/Screens/SettingsScreen/SettingsScreen";
// import StudentData from "@/Screens/StudentData/StudentData";
import { ContentContext } from "@/store/ContentProvided";
import { Text, View } from 'react-native';


const AppStack: React.FC = () => {
	const Stack = createStackNavigator();
	const navigation = useNavigation();
	const { content } = useContext(ContentContext);

	useEffect(() => {
		console.log("AppStack content", content?.data.contentData);
		if (Object.keys(content.data.contentData).length != 0) {
		// navigation.navigate("HomeTabNavigator");
		}
	}, [content?.data.contentData]);

	return (
			// 		<View style={{ padding: 20 }}>
			//   <Text>Hello, this is a basic Text component!</Text>
			// </View>
		<Stack.Navigator
			screenOptions={{
				headerShown: false,
				gestureEnabled: false,
			}}
		>
			{/* <Stack.Screen name="StudentData" component={StudentData} /> */}
			<Stack.Screen
				name="HomeTabNavigator"
				component={HomeTabNavigator}
			/>
			{/* <Stack.Screen name="VideoScreen" component={VideoScreen} /> */}
			{/* <Stack.Screen name="SettingsScreen" component={SettingsScreen} /> */}
		</Stack.Navigator>
	);
};

export default AppStack;
