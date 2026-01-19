import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { Display } from './src/components/Display';
import { ButtonGrid } from './src/components/ButtonGrid';
import { useCalculator } from './src/hooks/useCalculator';
import { theme } from './src/styles/theme';

function App(): React.JSX.Element {
  const { expression, result, error, handleButtonPress } = useCalculator();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={theme.colors.background}
      />
      <View style={styles.content}>
        <Display expression={expression} result={result} error={error} />
        <ButtonGrid onButtonPress={handleButtonPress} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    padding: theme.spacing.lg,
  },
});

export default App;
