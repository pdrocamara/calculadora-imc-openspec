## Context

The application is a React Native project using TypeScript. We need to implement a functional BMI calculator as the main interface in `App.tsx`.

## Goals / Non-Goals

**Goals:**
- Provide a clean and functional BMI calculator interface.
- Implement weight and height inputs with appropriate validation.
- Display calculated BMI and its corresponding classification.
- Ensure the UI is responsive and clean.

**Non-Goals:**
- History of calculations or persistent storage.
- User profile management.
- Integration with external health APIs.

## Decisions

### 1. State Management
Use React `useState` hook to manage weight, height, BMI result, and classification. This is sufficient for a single-screen utility.

### 2. UI Components
Use standard React Native components:
- `TextInput` with `keyboardType="numeric"` for numerical input.
- `TouchableOpacity` for the calculation button.
- `View` and `Text` for layout and information display.

### 3. Logic Placement
The calculation logic will be placed within a `calculateIMC` function inside the `App` component for simplicity, as it is a single-purpose utility.

### 4. Styling
Use `StyleSheet.create` to define styles, keeping the code organized and performant.

## Risks / Trade-offs

- **[Risk] Invalid Input**: User enters non-numeric text, zero, or negative values.
  - **Mitigation**: Use `keyboardType="numeric"` and add logic to ensure inputs are valid numbers greater than zero before performing the calculation.
- **[Risk] UI Overflow**: Long text or large font settings might cause UI elements to overlap.
  - **Mitigation**: Use `ScrollView` or ensure enough padding/flex behavior to handle different screen sizes.
