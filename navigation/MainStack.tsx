import AppStack from "./AppStack";
import React, { useContext } from "react";
import { AuthContext } from "../store/AuthProvider";
import { ContentProvider } from "@/store/ContentProvided";
import { DisplayProvider } from "@/store/DisplayProvider";
import { Text, View } from 'react-native';
import AuthStack from "./AuthStack";

const MainStack: React.FC = () => {
	
	const auth = useContext(AuthContext);

	return (
		(auth?.user?.authenticated) ?
		 <ContentProvider>
			<DisplayProvider>
				<AppStack />
			</DisplayProvider>
		</ContentProvider>
		: 
		<AuthStack/>

	);
};

export default MainStack;


// return ( auth?.user?.authenticated ?
// 	<ContentProvider><AppStack /></ContentProvider> :
// 	<AuthStack />