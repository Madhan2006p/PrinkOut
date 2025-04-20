import "react-native-reanimated";
import MainStack from "@/navigation/MainStack";
import { AuthProvider } from "../store/AuthProvider";

export default function RootLayout() {
	return (
		<AuthProvider>
			<MainStack />
		</AuthProvider>
	);
}
