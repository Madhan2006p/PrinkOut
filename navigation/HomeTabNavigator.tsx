import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {
	HomeNavigationTab,
	ProgressNavigationTab,
	SettingsButton,
} from "./HomeTabScreens";
import { COLORS } from "@/constants/Colors";
import { View, Text } from "react-native";
const HomeTabNavigator = () => {
	const Tab = createBottomTabNavigator();

	return (

		<Tab.Navigator
			screenOptions={{
				headerStyle: {
					backgroundColor: COLORS.darkBlue, 
				},
				headerTitleStyle: {
					color: "#ffffff", 
					fontWeight: "bold", 
				},
				headerTintColor: "#ffffff", 
				headerRight: () => <SettingsButton />,
				tabBarActiveTintColor: COLORS.darkBlue,
				tabBarInactiveTintColor: "grey",
				tabBarStyle: {
					height: 55, // Adjust the height here
				  },
			}}
		>
			{HomeNavigationTab(Tab)}
		   {ProgressNavigationTab(Tab)}
			{/* {ClassroomNavigationTab(Tab)} */}
			{/* {ProfileNavigationTab(Tab)}  */}
		</Tab.Navigator>
	);
};

export default HomeTabNavigator;
