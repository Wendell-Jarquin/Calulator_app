

import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import CalculatorButton from "../components/CalculatorButton";
import { globalStyles } from "../styles/global-styles";




const buttons = [
    [
        { label: "C", type: "function" },
        { label: "+/-", type: "function" },
        { label: "del", type: "function" },
        { label: "÷", type: "operator" },
    ],
    [
        { label: "7", type: "number" },
        { label: "8", type: "number" },
        { label: "9", type: "number" },
        { label: "×", type: "operator" },
    ],
    [
        { label: "4", type: "number" },
        { label: "5", type: "number" },
        { label: "6", type: "number" },
        { label: "-", type: "operator" },
    ],
    [
        { label: "1", type: "number" },
        { label: "2", type: "number" },
        { label: "3", type: "number" },
        { label: "+", type: "operator" },
    ],
    [
        { label: "0", type: "number" },
        { label: ".", type: "number" },
        { label: "=", type: "operator" },
    ],
];

const CalculatorApp = () => {
    const [mainResult, setMainResult] = useState("0");
    const [subResult, setSubResult] = useState("");
    const [operator, setOperator] = useState<string | null>(null);
    const [firstOperand, setFirstOperand] = useState<string | null>(null);
    const [waitingForOperand, setWaitingForOperand] = useState(false);

    const handleButtonPress = (label: string) => {
        if (!isNaN(Number(label))) {
            inputDigit(label);
        } else if (label === ".") {
            inputDot();
        } else if (["+", "-", "×", "÷"].includes(label)) {
            inputOperator(label);
        } else if (label === "=") {
            performCalculation();
        } else if (label === "C") {
            clearAll();
        } else if (label === "+/-") {
            toggleSign();
        } else if (label === "del") {
            deleteLast();
        }
    };

    const inputDigit = (digit: string) => {
        if (waitingForOperand) {
            setMainResult(digit);
            setWaitingForOperand(false);
        } else {
            setMainResult(prev => (prev === "0" ? digit : prev + digit));
        }
    };

    const inputDot = () => {
        if (waitingForOperand) {
            setMainResult("0.");
            setWaitingForOperand(false);
            return;
        }
        if (!mainResult.includes(".")) {
            setMainResult(mainResult + ".");
        }
    };

    const inputOperator = (nextOperator: string) => {
        if (operator && !waitingForOperand) {
            performCalculation(nextOperator);
        } else {
            setFirstOperand(mainResult);
            setOperator(nextOperator);
            setSubResult(mainResult + " " + nextOperator);
            setWaitingForOperand(true);
        }
    };

    const performCalculation = (nextOperator?: string) => {
        if (!operator || firstOperand == null) return;
        const inputValue = parseFloat(mainResult);
        const prevValue = parseFloat(firstOperand);
        let result = 0;
        switch (operator) {
            case "+":
                result = prevValue + inputValue;
                break;
            case "-":
                result = prevValue - inputValue;
                break;
            case "×":
                result = prevValue * inputValue;
                break;
            case "÷":
                result = inputValue === 0 ? NaN : prevValue / inputValue;
                break;
        }
        setMainResult(result.toString());
        setSubResult(`${firstOperand} ${operator} ${mainResult}`);
        setFirstOperand(nextOperator ? result.toString() : null);
        setOperator(nextOperator || null);
        setWaitingForOperand(!!nextOperator);
        if (!nextOperator) setOperator(null);
    };

    const clearAll = () => {
        setMainResult("0");
        setSubResult("");
        setOperator(null);
        setFirstOperand(null);
        setWaitingForOperand(false);
    };

    const toggleSign = () => {
        setMainResult(prev =>
            prev === "0" ? "0" : prev.startsWith("-") ? prev.slice(1) : "-" + prev
        );
    };

    const deleteLast = () => {
        setMainResult(prev =>
            prev.length === 1 || (prev.length === 2 && prev.startsWith("-")) ? "0" : prev.slice(0, -1)
        );
    };

    return (
        <View style={[globalStyles.container, globalStyles.calculatorContainer]}>
            <View style={{ flex: 1, justifyContent: 'flex-end' }}>
                <Text numberOfLines={1} adjustsFontSizeToFit={true} style={[globalStyles.mainResult, { fontFamily: 'SpaceMono' }]}>{subResult}</Text>
                <Text style={[globalStyles.subResult, { fontFamily: 'SpaceMono' }]}>{mainResult}</Text>
                <View style={{ height: 32 }} />
                {buttons.map((row, rowIndex) => (
                    <View key={rowIndex} style={styles.row}>
                        {row.map((btn, colIndex) => (
                            <CalculatorButton
                                key={btn.label}
                                label={btn.label}
                                type={btn.type}
                                onPress={() => handleButtonPress(btn.label)}
                            />
                        ))}
                    </View>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default CalculatorApp;