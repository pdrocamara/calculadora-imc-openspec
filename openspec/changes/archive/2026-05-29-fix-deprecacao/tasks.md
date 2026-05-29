## 1. Component Migration

- [x] 1.1 Import `Pressable` from `react-native` and remove `TouchableWithoutFeedback`.
- [x] 1.2 Replace the root `TouchableWithoutFeedback` with `Pressable` in `App.tsx`.
- [x] 1.3 Ensure `style={{ flex: 1 }}` is applied to `Pressable` if needed to maintain touch area (or check if current layout is fine).

## 2. Localization Implementation

- [x] 2.1 Translate "IMC Calculator" to "Calculadora de IMC".
- [x] 2.2 Translate "Weight (kg) - e.g. 70" to "Peso (kg) - ex: 70".
- [x] 2.3 Translate "Height (m) - e.g. 1.75" to "Altura (m) - ex: 1,75".
- [x] 2.4 Translate "Calculate" to "Calcular".
- [x] 2.5 Translate classification results: "Underweight" -> "Abaixo do peso", "Normal weight" -> "Peso normal", "Overweight" -> "Sobrepeso", "Obesity" -> "Obesidade".
- [x] 2.6 Translate "Your BMI:" to "Seu IMC:".
- [x] 2.7 Translate the alert message to Portuguese.

## 3. Verification

- [x] 3.1 Verify that tapping the background correctly dismisses the keyboard.
- [x] 3.2 Verify all UI text is correctly displayed in Portuguese (PT-BR).
- [x] 3.3 Verify that the BMI calculation still works as expected.
