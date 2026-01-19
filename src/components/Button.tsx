import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ViewStyle,
    TextStyle,
    Pressable,
} from 'react-native';
import { theme } from '../styles/theme';

export type ButtonType = 'number' | 'operator' | 'function' | 'equals';

interface ButtonProps {
    value: string;
    onPress: (value: string) => void;
    type?: ButtonType;
    flex?: number;
}

export const Button: React.FC<ButtonProps> = ({
    value,
    onPress,
    type = 'number',
    flex = 1,
}) => {
    const getButtonStyle = (pressed: boolean): ViewStyle => {
        const baseStyle = [styles.button, { flex }];

        let styleArray;
        switch (type) {
            case 'operator':
                styleArray = [
                    ...baseStyle,
                    styles.operatorButton,
                    pressed && styles.operatorButtonPressed,
                ];
                break;
            case 'function':
                styleArray = [
                    ...baseStyle,
                    styles.functionButton,
                    pressed && styles.functionButtonPressed,
                ];
                break;
            case 'equals':
                styleArray = [
                    ...baseStyle,
                    styles.equalsButton,
                    pressed && styles.operatorButtonPressed,
                ];
                break;
            default:
                styleArray = [
                    ...baseStyle,
                    styles.numberButton,
                    pressed && styles.numberButtonPressed,
                ];
                break;
        }

        return StyleSheet.flatten(styleArray);
    };

    const getTextStyle = (): TextStyle => {
        const baseStyle = styles.buttonText;

        switch (type) {
            case 'operator':
                return { ...baseStyle, ...styles.operatorButtonText };
            case 'function':
                return { ...baseStyle, ...styles.functionButtonText };
            case 'equals':
                return { ...baseStyle, ...styles.equalsButtonText };
            default:
                return { ...baseStyle, ...styles.numberButtonText };
        }
    };

    return (
        <Pressable
            style={({ pressed }) => getButtonStyle(pressed)}
            onPress={() => onPress(value)}
            android_ripple={{ color: 'rgba(255, 255, 255, 0.1)' }}>
            <Text style={getTextStyle()}>{value}</Text>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    button: {
        aspectRatio: 1,
        justifyContent: 'center',
        alignItems: 'center',
        margin: theme.spacing.xs,
        borderRadius: theme.borderRadius.button,
        ...theme.shadows.button,
    },
    buttonText: {
        ...theme.typography.buttonLarge,
    },

    // Number buttons
    numberButton: {
        backgroundColor: theme.colors.numberButton,
    },
    numberButtonText: {
        color: theme.colors.numberButtonText,
    },
    numberButtonPressed: {
        backgroundColor: theme.colors.numberButtonPressed,
    },

    // Operator buttons
    operatorButton: {
        backgroundColor: theme.colors.operatorButton,
    },
    operatorButtonText: {
        color: theme.colors.operatorButtonText,
    },
    operatorButtonPressed: {
        backgroundColor: theme.colors.operatorButtonPressed,
    },

    // Function buttons (C, DEL, parentheses)
    functionButton: {
        backgroundColor: theme.colors.functionButton,
    },
    functionButtonText: {
        color: theme.colors.functionButtonText,
        ...theme.typography.buttonMedium,
    },
    functionButtonPressed: {
        backgroundColor: theme.colors.functionButtonPressed,
    },

    // Equals button
    equalsButton: {
        backgroundColor: theme.colors.equalsButton,
    },
    equalsButtonText: {
        color: theme.colors.equalsButtonText,
    },
});
