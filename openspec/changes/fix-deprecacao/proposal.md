## Why

`TouchableWithoutFeedback` is a legacy component in React Native; `Pressable` is the modern and more flexible alternative for handling touch interactions. Additionally, the application currently lacks localization for Portuguese-speaking users (PT-BR).

## What Changes

- Replace `TouchableWithoutFeedback` with `Pressable` in `App.tsx` to handle keyboard dismissal.
- Translate all user-facing text, placeholders, labels, and BMI classifications from English to Portuguese (PT-BR).
- Update alert messages to be in Portuguese.

## Capabilities

### New Capabilities

- `localization-pt-br`: The user interface and calculation results must be displayed in Portuguese (Brazil).

### Modified Capabilities

<!-- No existing global specs to modify -->

## Impact

- `App.tsx`: Main application component will be updated.
- User Experience: The interface will be fully localized for PT-BR users and use modern touch handling.
