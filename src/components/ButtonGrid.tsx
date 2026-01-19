import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button } from './Button';
import { theme } from '../styles/theme';

interface ButtonGridProps {
    onButtonPress: (value: string) => void;
}

export const ButtonGrid: React.FC<ButtonGridProps> = ({ onButtonPress }) => {
    return (
        <View style={styles.container}>
            {/* Row 1: C, DEL, (, ) */}
            <View style={styles.row}>
                <Button value="C" onPress={onButtonPress} type="function" />
                <Button value="DEL" onPress={onButtonPress} type="function" />
                <Button value="(" onPress={onButtonPress} type="function" />
                <Button value=")" onPress={onButtonPress} type="function" />
            </View>

            {/* Row 2: 7, 8, 9, ÷ */}
            <View style={styles.row}>
                <Button value="7" onPress={onButtonPress} type="number" />
                <Button value="8" onPress={onButtonPress} type="number" />
                <Button value="9" onPress={onButtonPress} type="number" />
                <Button value="÷" onPress={onButtonPress} type="operator" />
            </View>

            {/* Row 3: 4, 5, 6, × */}
            <View style={styles.row}>
                <Button value="4" onPress={onButtonPress} type="number" />
                <Button value="5" onPress={onButtonPress} type="number" />
                <Button value="6" onPress={onButtonPress} type="number" />
                <Button value="×" onPress={onButtonPress} type="operator" />
            </View>

            {/* Row 4: 1, 2, 3, - */}
            <View style={styles.row}>
                <Button value="1" onPress={onButtonPress} type="number" />
                <Button value="2" onPress={onButtonPress} type="number" />
                <Button value="3" onPress={onButtonPress} type="number" />
                <Button value="-" onPress={onButtonPress} type="operator" />
            </View>

            {/* Row 5: 0, ., =, + */}
            <View style={styles.row}>
                <Button value="0" onPress={onButtonPress} type="number" />
                <Button value="." onPress={onButtonPress} type="number" />
                <Button value="=" onPress={onButtonPress} type="equals" />
                <Button value="+" onPress={onButtonPress} type="operator" />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
});
