import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../styles/theme';

interface DisplayProps {
    expression: string;
    result: string;
    error: string;
}

export const Display: React.FC<DisplayProps> = ({ expression, result, error }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.expression} numberOfLines={2} adjustsFontSizeToFit>
                {expression || '0'}
            </Text>
            <Text style={styles.result} numberOfLines={1} adjustsFontSizeToFit>
                {error || result}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: theme.colors.displayBg,
        borderRadius: theme.borderRadius.display,
        padding: theme.spacing.xl,
        marginBottom: theme.spacing.lg,
        minHeight: 160,
        justifyContent: 'flex-end',
        ...theme.shadows.display,
    },
    expression: {
        ...theme.typography.displayMedium,
        color: theme.colors.expressionText,
        textAlign: 'right',
        marginBottom: theme.spacing.sm,
    },
    result: {
        ...theme.typography.displayLarge,
        color: theme.colors.displayText,
        textAlign: 'right',
    },
});
