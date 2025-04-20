import { StyleSheet } from 'react-native';
import { COLORS } from '@/constants/Colors';

const sharedButtonStyle = {
    height: 30,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
};
  
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white",
        alignItems: "center",
        padding: 10,
    },
    mainHeading: {
        fontSize: 32,
        color: COLORS.darkBlue,
        fontWeight: "700",
        padding: 20, 
        marginTop: 70,
    },
    otpSubheading: {
        fontSize: 18,
        color: COLORS.darkBlue,
        textAlign: "center",
        lineHeight: 20,
        marginVertical: 20,
        marginBottom: 50
    },
    inputContainer: {
        flexDirection: "row",
        gap: 20,
        alignItems: "center",
    },
    otpInput: {
        backgroundColor: "#f0f7ff",
        width: 50,
        height: 50,
        textAlign: "center",
        borderRadius: 7,
        color: COLORS.darkBlue,
        fontWeight: "bold",
        fontSize: 18,
        borderColor: COLORS.darkBlue,
        borderWidth: 1,
        marginBottom: 50
    },
    submitButton: {
        backgroundColor: COLORS.darkBlue,
        borderRadius: 6,
        justifyContent: "center",
        alignItems: "center",
        height: 40,
        width: 100
    },
    submitButtonText: {
        fontSize: 18,
        color: "white",
        fontWeight: "bold",
    },
    validationText: {
        color: COLORS.darkBlue, 
        marginTop: 20, 
        marginBottom: 20, 
        textAlign: "center", 
        fontSize: 16,
    },
    resendContainer: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        position: "absolute",
        bottom: 10,
        width: "100%",
        paddingBottom: 10,
    },
    resendText: {
        fontSize: 16,
        color: COLORS.darkBlue,
        textAlign: "center",
        width: "52%",
        alignItems: "center"
    },
    resendButton: {
        color: COLORS.darkBlue,
        fontWeight: "bold",
        fontSize: 17
    },   
  });
  

export default styles;
     