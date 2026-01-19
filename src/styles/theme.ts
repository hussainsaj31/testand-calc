export const theme = {
    colors: {
        // Classic and chic color palette
        background: '#1a1a1a',
        displayBg: '#2d2d2d',
        displayText: '#ffffff',
        expressionText: '#b0b0b0',

        // Button colors
        numberButton: '#3a3a3a',
        numberButtonText: '#ffffff',
        operatorButton: '#ff9500',
        operatorButtonText: '#ffffff',
        functionButton: '#505050',
        functionButtonText: '#ffffff',
        equalsButton: '#ff9500',
        equalsButtonText: '#ffffff',

        // Pressed states
        numberButtonPressed: '#4a4a4a',
        operatorButtonPressed: '#ffaa33',
        functionButtonPressed: '#606060',
    },

    typography: {
        displayLarge: {
            fontSize: 56,
            fontWeight: '300' as const,
            letterSpacing: -0.5,
        },
        displayMedium: {
            fontSize: 32,
            fontWeight: '400' as const,
            letterSpacing: 0,
        },
        buttonLarge: {
            fontSize: 32,
            fontWeight: '400' as const,
        },
        buttonMedium: {
            fontSize: 24,
            fontWeight: '400' as const,
        },
    },

    spacing: {
        xs: 4,
        sm: 8,
        md: 12,
        lg: 16,
        xl: 24,
    },

    borderRadius: {
        button: 50, // Circular buttons for classic look
        display: 16,
    },

    shadows: {
        button: {
            shadowColor: '#000',
            shadowOffset: {
                width: 0,
                height: 2,
            },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
        },
        display: {
            shadowColor: '#000',
            shadowOffset: {
                width: 0,
                height: 4,
            },
            shadowOpacity: 0.3,
            shadowRadius: 4.65,
            elevation: 8,
        },
    },
};

export type Theme = typeof theme;
