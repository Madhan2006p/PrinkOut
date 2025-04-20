import { useContext } from "react";
import { View, StatusBar } from "react-native";
import styles from "./HomeScreen.styles";
// import CourseButtoanList from "../../components/CourseButtonList/CourseButtonList";
import { DisplayContext } from "@/store/DisplayProvider";
import { COLORS } from "@/constants/Colors";

const HomeScreen: React.FC = () => {
	const { title } = useContext(DisplayContext);

	return (
		<View style={styles.container}>
			<StatusBar
				barStyle="light-content"
				backgroundColor={COLORS.darkBlue}
			/>
		</View>
	);
};

export default HomeScreen;
