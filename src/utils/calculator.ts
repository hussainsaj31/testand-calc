/**
 * Calculator utility with BODMAS/PEMDAS support
 * Handles mathematical expressions with proper operator precedence
 */

export interface CalculationResult {
    success: boolean;
    result?: number;
    error?: string;
}

/**
 * Evaluates a mathematical expression with BODMAS order
 * B - Brackets (Parentheses)
 * O - Orders (not applicable for basic calculator)
 * D - Division
 * M - Multiplication
 * A - Addition
 * S - Subtraction
 */
export function evaluateExpression(expression: string): CalculationResult {
    try {
        // Replace × and ÷ with * and /
        const normalizedExpression = expression
            .replace(/×/g, '*')
            .replace(/÷/g, '/');

        // Validate expression
        if (!isValidExpression(normalizedExpression)) {
            return {
                success: false,
                error: 'Invalid expression',
            };
        }

        // Evaluate using the Shunting Yard algorithm for proper BODMAS
        const result = calculate(normalizedExpression);

        // Check for invalid results
        if (!isFinite(result)) {
            return {
                success: false,
                error: 'Cannot divide by zero',
            };
        }

        return {
            success: true,
            result: parseFloat(result.toFixed(10)), // Limit decimal places
        };
    } catch (error) {
        return {
            success: false,
            error: 'Calculation error',
        };
    }
}

/**
 * Validates if the expression is properly formed
 */
function isValidExpression(expression: string): boolean {
    // Check for empty expression
    if (!expression || expression.trim() === '') {
        return false;
    }

    // Check for balanced parentheses
    let parenthesesCount = 0;
    for (const char of expression) {
        if (char === '(') parenthesesCount++;
        if (char === ')') parenthesesCount--;
        if (parenthesesCount < 0) return false;
    }
    if (parenthesesCount !== 0) return false;

    // Check for invalid characters
    if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
        return false;
    }

    // Check for consecutive operators (except for negative numbers)
    if (/[+\-*/]{2,}/.test(expression.replace(/\(-/g, '('))) {
        return false;
    }

    return true;
}

/**
 * Calculate expression using Shunting Yard algorithm
 * This ensures proper BODMAS/PEMDAS order of operations
 */
function calculate(expression: string): number {
    const tokens = tokenize(expression);
    const outputQueue: (number | string)[] = [];
    const operatorStack: string[] = [];

    const precedence: { [key: string]: number } = {
        '+': 1,
        '-': 1,
        '*': 2,
        '/': 2,
    };

    const isOperator = (token: string): boolean => {
        return ['+', '-', '*', '/'].includes(token);
    };

    // Shunting Yard algorithm
    for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];

        if (!isNaN(parseFloat(token))) {
            // Token is a number
            outputQueue.push(parseFloat(token));
        } else if (isOperator(token)) {
            // Token is an operator
            while (
                operatorStack.length > 0 &&
                operatorStack[operatorStack.length - 1] !== '(' &&
                precedence[operatorStack[operatorStack.length - 1]] >= precedence[token]
            ) {
                outputQueue.push(operatorStack.pop()!);
            }
            operatorStack.push(token);
        } else if (token === '(') {
            operatorStack.push(token);
        } else if (token === ')') {
            while (
                operatorStack.length > 0 &&
                operatorStack[operatorStack.length - 1] !== '('
            ) {
                outputQueue.push(operatorStack.pop()!);
            }
            operatorStack.pop(); // Remove the '('
        }
    }

    // Pop remaining operators
    while (operatorStack.length > 0) {
        outputQueue.push(operatorStack.pop()!);
    }

    // Evaluate RPN (Reverse Polish Notation)
    return evaluateRPN(outputQueue);
}

/**
 * Tokenize the expression into numbers and operators
 */
function tokenize(expression: string): string[] {
    const tokens: string[] = [];
    let currentNumber = '';

    for (let i = 0; i < expression.length; i++) {
        const char = expression[i];

        if (char === ' ') {
            continue;
        }

        if (char >= '0' && char <= '9' || char === '.') {
            currentNumber += char;
        } else {
            if (currentNumber) {
                tokens.push(currentNumber);
                currentNumber = '';
            }

            // Handle negative numbers
            if (
                char === '-' &&
                (i === 0 ||
                    expression[i - 1] === '(' ||
                    ['+', '-', '*', '/'].includes(expression[i - 1]))
            ) {
                currentNumber = '-';
            } else {
                tokens.push(char);
            }
        }
    }

    if (currentNumber) {
        tokens.push(currentNumber);
    }

    return tokens;
}

/**
 * Evaluate Reverse Polish Notation
 */
function evaluateRPN(tokens: (number | string)[]): number {
    const stack: number[] = [];

    for (const token of tokens) {
        if (typeof token === 'number') {
            stack.push(token);
        } else {
            const b = stack.pop()!;
            const a = stack.pop()!;

            switch (token) {
                case '+':
                    stack.push(a + b);
                    break;
                case '-':
                    stack.push(a - b);
                    break;
                case '*':
                    stack.push(a * b);
                    break;
                case '/':
                    stack.push(a / b);
                    break;
            }
        }
    }

    return stack[0];
}

/**
 * Format number for display
 */
export function formatNumber(num: number): string {
    // Handle very large or very small numbers
    if (Math.abs(num) > 1e10 || (Math.abs(num) < 1e-6 && num !== 0)) {
        return num.toExponential(6);
    }

    // Remove trailing zeros after decimal point
    const str = num.toString();
    if (str.includes('.')) {
        return parseFloat(str).toString();
    }

    return str;
}
