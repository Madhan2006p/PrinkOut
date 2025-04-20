import { StyleSheet } from "react-native";
import { COLORS } from "@/constants/Colors";

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 16,
		backgroundColor: "white",
	},
	progressContainer: {
		flexDirection: "row",
		flexWrap: "wrap",
		gap: 30,
		justifyContent: "space-between",
	},
	progressCardContainer: {
		borderRadius: 12,
		backgroundColor: "white",
		alignItems: "center",
		justifyContent: "center",
		padding: 10,
		width: "45%",
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.1,
		shadowRadius: 4,
		elevation: 5,
	},
	progressCardText: {
		textAlign: "center",
		color: COLORS.darkBlue,
		fontSize: 16,
		fontWeight: "bold",
	},
	leaderBoardContainer: {
		borderRadius: 8,
        elevation: 5,
        backgroundColor: "white",
        padding: 10, 
        marginBottom: 20
	},
	leaderBoardelement: {
		flexDirection: "row",
		alignItems: "center",
		paddingVertical: 10,
		paddingHorizontal: 10,
	},
	indexCircle: {
		width: 30,
		height: 30,
		borderRadius: 15,
		backgroundColor: "grey",
		alignItems: "center",
		justifyContent: "center",
		marginRight: 10,
	},
	indexText: {
		color: "white",
		fontWeight: "bold",
		fontSize: 14,
	},
	leaderboardText: {
		flex: 1,
		color: COLORS.darkBlue,
		fontSize: 16,
		fontWeight: "bold",
	},
	leaderPercentageText: {
        color: COLORS.darkBlue,
        fontSize: 16,
        textAlign: "right",
        minWidth: 50, // Optional: Set a minimum width for the text container
    }
});

export default styles;
