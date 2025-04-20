import React from "react";
import { TouchableOpacity } from "react-native";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import HomeScreen from "../Screens/HomeScreen/HomeScreen";
import ProgressScreen from "../Screens/ProgressScreen/ProgressScreen";
import Ionicons from "@expo/vector-icons/Ionicons";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

type SettingButtonNavigationProp = NavigationProp<
	{ SettingsScreen: { fromTab: string } },
	"SettingsScreen"
>;

export function SettingsButton() {
	const navigation = useNavigation<SettingButtonNavigationProp>();
	return (
		<TouchableOpacity
			onPress={() => {
				const currentTab = navigation.getState().routes[navigation.getState().index].name;
				navigation.navigate("SettingsScreen", { fromTab: currentTab });
			}}
			style={{ marginRight: 15 }}
		>
			<Ionicons name="settings-sharp" size={24} color="white" />
		</TouchableOpacity>
	);
}

export function HomeNavigationTab(Tab: any) {
	return (
		<Tab.Screen
			name="Home" component={HomeScreen}
			options={{
                tabBarIcon:
                    ({ focused, color }: { focused: boolean; color: string; }) => 
					<Entypo name="home" size={focused ? 25 : 20} color={color} />
			}}
		/>
	);
}

export function ProgressNavigationTab(Tab: any) {
	return (
		<Tab.Screen
			name="Progress" component={ProgressScreen}
			options={{
				tabBarIcon: ({ focused, color }: { focused: boolean; color: string; }) => 
					<FontAwesome name="line-chart" size={focused ? 25 : 20} color={color} />
			}}
		/>
	);
}

