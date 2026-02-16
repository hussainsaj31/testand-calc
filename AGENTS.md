# AI Agents Documentation

## Overview
This document tracks AI agent interactions, patterns, and architectural decisions made during the development of the **testand-calc** calculator application.

---

## Project Context

### Application Details
- **Name**: testand-calc
- **Type**: Cross-platform calculator (React Native)
- **Platforms**: Android & iOS
- **Purpose**: Classic and chic calculator with support for simple calculations and parentheses (BODMAS/PEMDAS)

### Technology Stack
- **Framework**: React Native
- **Language**: TypeScript
- **State Management**: Custom hooks (`useCalculator`)
- **Styling**: StyleSheet with custom theme system

---

## Project Structure

```
testand-calc/
├── src/
│   ├── components/
│   │   ├── Button.tsx          # Individual calculator button component
│   │   ├── ButtonGrid.tsx      # Grid layout for calculator buttons
│   │   └── Display.tsx         # Display for expression and results
│   ├── hooks/
│   │   └── useCalculator.tsx   # Core calculator logic hook
│   ├── styles/
│   │   └── theme.ts            # Theme configuration (colors, spacing)
│   └── utils/
│       └── calculator.ts       # Calculation utilities
├── App.tsx                     # Main application component
└── app.json                    # App configuration
```

---

## AI Agent Contributions

### Conversation History

#### 1. **Creating Cross-Platform Calculator** (2026-01-19)
- **Conversation ID**: `379a2814-5104-4910-9a24-e678ae99f866`
- **Objective**: Initial setup and development of the calculator application
- **Key Contributions**:
  - Project scaffolding and setup
  - Component architecture design
  - Implementation of calculator logic with BODMAS/PEMDAS support
  - Cross-platform compatibility (Android/iOS)
  - Classic and chic UI design

---

## Architectural Patterns

### Component Architecture
The application follows a **component-based architecture** with clear separation of concerns:

1. **Presentation Components**:
   - `Display.tsx`: Shows expression and calculated results
   - `Button.tsx`: Individual button with styling and interaction
   - `ButtonGrid.tsx`: Layout manager for calculator buttons

2. **Business Logic**:
   - `useCalculator` hook: Manages calculator state and operations
   - `calculator.ts`: Pure utility functions for calculations

3. **Styling**:
   - Centralized theme system for consistent design
   - Responsive layout using React Native's StyleSheet

### State Management Pattern
- **Hook-based state management**: Using custom `useCalculator` hook
- **Props drilling**: Parent-to-child communication via props
- **Callback pattern**: Event handlers passed down to child components

---

## Key Features Implemented

### Core Functionality
- ✅ Basic arithmetic operations (+, -, ×, ÷)
- ✅ Parentheses support for operation priority
- ✅ BODMAS/PEMDAS calculation order
- ✅ Real-time expression display
- ✅ Error handling and validation
- ✅ Clear and delete functionality

### UI/UX Features
- ✅ Classic and chic design aesthetic
- ✅ Responsive button grid layout
- ✅ Visual feedback for user interactions
- ✅ Cross-platform compatibility (Android & iOS)

---

## Design Decisions

### 1. **TypeScript Over JavaScript**
- **Rationale**: Type safety, better IDE support, reduced runtime errors
- **Impact**: Improved code quality and maintainability

### 2. **Custom Hook for Calculator Logic**
- **Rationale**: Separation of business logic from UI components
- **Impact**: Reusable logic, easier testing, cleaner components

### 3. **Theme System**
- **Rationale**: Centralized styling for consistency and easy customization
- **Impact**: Maintainable styles, potential for theme switching

### 4. **Component Composition**
- **Rationale**: Small, focused components for better reusability
- **Impact**: Easier debugging, testing, and maintenance

---

## Development Guidelines

### When Working with AI Agents

1. **Context Sharing**: Always provide relevant file paths and current state
2. **Incremental Changes**: Make small, testable changes rather than large rewrites
3. **Documentation**: Update this file when significant architectural decisions are made
4. **Testing**: Verify changes on both Android and iOS platforms
5. **Code Review**: Review AI-generated code for edge cases and optimization opportunities

### Best Practices Established

- **Component Naming**: Use PascalCase for components (e.g., `ButtonGrid`)
- **File Organization**: Group by feature/type in `src/` directory
- **Type Definitions**: Define interfaces for props and state
- **Error Handling**: Graceful error display in the UI
- **Code Style**: Follow ESLint and Prettier configurations

---

## Future Enhancements

### Potential AI-Assisted Features
- [ ] Scientific calculator mode
- [ ] Calculation history
- [ ] Theme customization (light/dark mode)
- [ ] Haptic feedback
- [ ] Landscape mode optimization
- [ ] Accessibility improvements (screen readers, larger text)
- [ ] Unit and integration tests
- [ ] Performance optimization
- [ ] Animation enhancements

---

## Agent Interaction Patterns

### Effective Prompts
✅ **Good**: "Add error handling to the calculator when dividing by zero"
✅ **Good**: "Create a theme system with colors and spacing constants"
✅ **Good**: "Implement BODMAS/PEMDAS calculation order in the calculator logic"

❌ **Avoid**: "Make it better"
❌ **Avoid**: "Fix the bugs"
❌ **Avoid**: "Add features"

### Context Provision
When requesting AI assistance, provide:
- Current file being modified
- Related component dependencies
- Expected behavior vs. actual behavior (for bugs)
- Platform-specific requirements (if any)

---

## Troubleshooting with AI

### Common Issues and Solutions

1. **Build Errors**
   - Share complete error logs
   - Mention recent changes made
   - Specify platform (Android/iOS)

2. **Logic Errors**
   - Provide test cases that fail
   - Share relevant code snippets
   - Describe expected vs. actual output

3. **Styling Issues**
   - Include screenshots if possible
   - Mention device/simulator being used
   - Share theme configuration

---

## Version History

| Date       | Version | Changes                          | Agent Contribution |
|------------|---------|----------------------------------|--------------------|
| 2026-01-19 | 1.0.0   | Initial calculator implementation | Full project setup |
| 2026-02-07 | 1.0.1   | Documentation added              | Agents.md creation |

---

## Notes

- This document should be updated whenever significant AI-assisted changes are made
- Keep track of conversation IDs for future reference
- Document any non-obvious design decisions or workarounds
- Use this as a knowledge base for onboarding new developers or AI agents

---

## Contact & Resources

- **Project Repository**: hussainsaj31/testand-calc
- **React Native Docs**: https://reactnative.dev/
- **TypeScript Docs**: https://www.typescriptlang.org/

---

*Last Updated: 2026-02-07*
