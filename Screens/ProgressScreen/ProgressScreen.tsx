import React from "react";
import { View, Text } from "react-native";
import styles from "./ProgressScreen.styles";
// import ProgressIcon from "@/components/ProgressIcon/ProgressIcon";
import { COLORS } from "@/constants/Colors";

const progress = {
	leaderBoard: [
		{ name: "John N.", percentage: "30%" },
		{ name: "You", percentage: "20%" },
		{ name: "Sarah M.", percentage: "10%" },
	],
	subjects: [
		{
			name: "English",
			completed: 10,
			total: 20,
		},
		{
			name: "Maths",
			completed: 8,
			total: 20,
		},
		{
			name: "Science",
			completed: 14,
			total: 20,
		},
		{
			name: "History",
			completed: 12,
			total: 20,
		},
	],
};

const ProgressScreen: React.FC = () => {
	return (
		<View style={styles.container}>
			<View style={styles.leaderBoardContainer}>
				{progress.leaderBoard.map((item, index) => (
					<View style={styles.leaderBoardelement} key={index}>
						<View
							style={
								item.name === "You"
									? [ styles.indexCircle, { backgroundColor: COLORS.darkBlue } ]
									: styles.indexCircle
							}
						>
							<Text style={styles.indexText}>{index + 1}</Text>
						</View>
						<Text
							style={
								item.name === "You"
									? [ styles.leaderboardText, { color: "#009998" } ]
									: styles.leaderboardText
							}
						>
							{item.name}
						</Text>
						<Text
							style={
								item.name === "You"
									? [ styles.leaderPercentageText, { color: "#009998" } ]
									: styles.leaderPercentageText
							}
						>
							{item.percentage}
						</Text>
					</View>
				))}
			</View>
			<View style={styles.progressContainer}>
				{progress.subjects.map((item, index) => (
					<View style={styles.progressCardContainer} key={index}>
						{/* <ProgressIcon
							percent={(item.completed / item.total) * 100}
						/> */}
						<Text style={styles.progressCardText}>{item.name}</Text>
					</View>
				))}
			</View>
		</View>
	);
};

export default ProgressScreen;