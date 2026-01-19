import { useState } from 'react';
import { evaluateExpression, formatNumber } from '../utils/calculator';

export interface CalculatorState {
    expression: string;
    result: string;
    error: string;
}

export function useCalculator() {
    const [state, setState] = useState<CalculatorState>({
        expression: '',
        result: '0',
        error: '',
    });

    const handleNumberPress = (num: string) => {
        setState(prev => ({
            ...prev,
            expression: prev.expression + num,
            error: '',
        }));
    };

    const handleOperatorPress = (operator: string) => {
        const lastChar = state.expression.slice(-1);

        // Don't add operator if expression is empty (except for negative numbers)
        if (state.expression === '' && operator !== '-') {
            return;
        }

        // Replace last operator if user presses another operator
        if (['+', '-', '×', '÷'].includes(lastChar) && operator !== '-') {
            setState(prev => ({
                ...prev,
                expression: prev.expression.slice(0, -1) + operator,
                error: '',
            }));
        } else {
            setState(prev => ({
                ...prev,
                expression: prev.expression + operator,
                error: '',
            }));
        }
    };

    const handleParenthesisPress = (paren: string) => {
        setState(prev => ({
            ...prev,
            expression: prev.expression + paren,
            error: '',
        }));
    };

    const handleDecimalPress = () => {
        // Check if current number already has a decimal point
        const parts = state.expression.split(/[+\-×÷()]/);
        const lastPart = parts[parts.length - 1];

        if (!lastPart.includes('.')) {
            setState(prev => ({
                ...prev,
                expression: prev.expression + '.',
                error: '',
            }));
        }
    };

    const handleClear = () => {
        setState({
            expression: '',
            result: '0',
            error: '',
        });
    };

    const handleDelete = () => {
        setState(prev => ({
            ...prev,
            expression: prev.expression.slice(0, -1),
            error: '',
        }));
    };

    const handleEquals = () => {
        if (state.expression === '') {
            return;
        }

        const calculationResult = evaluateExpression(state.expression);

        if (calculationResult.success && calculationResult.result !== undefined) {
            const formattedResult = formatNumber(calculationResult.result);
            setState({
                expression: formattedResult,
                result: formattedResult,
                error: '',
            });
        } else {
            setState(prev => ({
                ...prev,
                error: calculationResult.error || 'Error',
                result: 'Error',
            }));
        }
    };

    const handleButtonPress = (value: string) => {
        switch (value) {
            case 'C':
                handleClear();
                break;
            case 'DEL':
                handleDelete();
                break;
            case '=':
                handleEquals();
                break;
            case '+':
            case '-':
            case '×':
            case '÷':
                handleOperatorPress(value);
                break;
            case '(':
            case ')':
                handleParenthesisPress(value);
                break;
            case '.':
                handleDecimalPress();
                break;
            default:
                handleNumberPress(value);
                break;
        }
    };

    return {
        expression: state.expression,
        result: state.result,
        error: state.error,
        handleButtonPress,
    };
}
