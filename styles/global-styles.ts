import { Colors } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
    container: {
        backgroundColor: Colors.Background,
        flex: 1,
    },


    calculatorContainer: {
        flex: 1,
        justifyContent: "flex-end",
        paddingBottom: 100,
    },

    mainResult: {
        color: Colors.textPrimary,
        fontSize: 40,
        textAlign: "right",
        fontWeight: "400",
    },

    subResult: {
        color: Colors.textSecundary,
        fontSize: 20,
        textAlign: "right",
        fontWeight: "400",
    },

});
