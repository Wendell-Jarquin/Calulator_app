import * as Haptics from 'expo-haptics';
import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

type CalculatorButtonProps = {
    label: string;
    onPress: () => void;
    type?: "number" | "operator" | "function";
    style?: object;
};

const COLORS = {
    number: "#333333",
    operator: "#FF9500",
    function: "#A5A5A5",
    textDark: "#000",
    textLight: "#fff",
};

const CalculatorButton: React.FC<CalculatorButtonProps> = ({ label, onPress, type = "number", style }) => {
    const backgroundColor =
        type === "operator"
            ? COLORS.operator
            : type === "function"
                ? COLORS.function
                : COLORS.number;
    const textColor =
        type === "function"
            ? COLORS.textDark
            : COLORS.textLight;

    const handlePress = () => {
        Haptics.selectionAsync();
        onPress();
    };
    return (
        <TouchableOpacity
            style={[styles.button, label === "0" ? styles.buttonZero : null, { backgroundColor }, style]}
            onPress={handlePress}
            activeOpacity={0.7}
        >
            <Text
                style={[
                    styles.label,
                    { color: textColor, fontFamily: 'SpaceMono' },
                    label === "0" ? styles.labelZero : null,
                ]}
            >
                {label}
            </Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        borderRadius: 40,
        width: 80,
        height: 80,
        justifyContent: "center",
        alignItems: "center",
        margin: 6,
    },
    buttonZero: {
        width: 172,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: 0,
    },
    label: {
        fontSize: 32,
        fontWeight: "bold",
    },
    labelZero: {
        textAlign: "center",
        width: "100%",
    },
});

export default CalculatorButton;
