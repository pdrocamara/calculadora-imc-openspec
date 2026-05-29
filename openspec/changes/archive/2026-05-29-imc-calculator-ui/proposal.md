## Why

The goal is to provide a simple tool for users to calculate their Body Mass Index (BMI) and understand their weight status based on height and weight inputs. This provides a functional utility for health tracking.

## What Changes

- Create a BMI calculator UI in `App.tsx`.
- Implement input fields for weight (kg) and height (m).
- Implement a button to trigger the calculation.
- Display the BMI result and classification (e.g., Underweight, Normal, Overweight, Obese).
- Add basic styling to ensure a clean interface.

## Capabilities

### New Capabilities
- `bmi-calculation-interface`: Interface for inputting weight and height, calculating BMI, and displaying results with classification.

### Modified Capabilities
(None)

## Impact

- `App.tsx`: Main entry point will be modified to host the calculator UI.
- Dependencies: Standard React Native components (`View`, `Text`, `TextInput`, `TouchableOpacity`, `StyleSheet`).
