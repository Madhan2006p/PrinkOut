import { StyleSheet } from "react-native";
import { COLORS } from "@/constants/Colors";

const styles = StyleSheet.create({
    container: {
        justifyContent: "center",
        backgroundColor: COLORS.lightBlue,
        elevation: 2,
    },
    dropdownButton: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 10,
        backgroundColor: "white",
        borderRadius: 4,
        borderWidth: 1,
        borderColor: COLORS.lightBlue,
        elevation: 1,
        gap: 10
    },
    dropdownText: {
        fontSize: 16,
        color: "#999999",
        fontWeight: "600",
    },
    dropdownSelectedText: {
		fontSize: 16,
		fontWeight: "600",
		color: COLORS.darkBlue,
	},
    modalContainer: {
        backgroundColor: "white",
        borderRadius: 10,
        elevation: 5,
        borderWidth: 1,
        borderColor: COLORS.lightBlue,
        width: "70%",
        padding: 20
    },
    listElement: {
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderColor: "#bcbcbc",
        padding: 20,
    },
    listElementText: {
        fontSize: 16,
        color: COLORS.darkBlue,
    },
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
});

export default styles;