import { StyleSheet } from 'react-native';
import { COLORS } from "@/constants/Colors";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 16,
        backgroundColor: "white",
        alignItems: "center"
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
        color: COLORS.darkBlue,
    },
    subtitle: {
        fontSize: 20,
        textAlign: 'center',
        marginBottom: 30,
        color: COLORS.darkBlue,
        fontWeight: 'bold',
    },
    buttonContainer: {
        width: 100,
        height: 40,
        backgroundColor: COLORS.darkBlue, 
        borderRadius: 4,
        justifyContent: "center"
    },
    buttonText: {
        fontWeight: 'bold',
        color: "white",
        fontSize: 16,
        textAlign: "center"
    },
    inputfield: {
        flex: 1,
        backgroundColor: 'white',
        fontSize: 16,
        padding: 10,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: COLORS.lightBlue,
        elevation: 5,
    },
    row: {
        display: "flex",
        flexDirection: "row",
        margin: 10,
        gap: 10,
        alignItems: "center",
        marginBottom: 40
    }
  });
  
  export default styles;