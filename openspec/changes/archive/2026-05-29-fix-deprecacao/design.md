## Context

The application currently uses `TouchableWithoutFeedback` to handle keyboard dismissal when the user taps outside an input. React Native recommends `Pressable` for new development as it is more performant and offers a richer API for handling interactions. Additionally, all text in `App.tsx` is hardcoded in English.

## Goals / Non-Goals

**Goals:**
- Upgrade the main touch interaction component to `Pressable`.
- Fully translate the application to Portuguese (Brazil).

**Non-Goals:**
- Implementing a full i18n framework (like `i18next` or `react-intl`). Direct replacement in `App.tsx` is sufficient for this single-language requirement.
- Modifying the styling or layout of the application beyond what is necessary for the component replacement.

## Decisions

### Decision: Use `Pressable` instead of `TouchableWithoutFeedback`
- **Rationale**: `Pressable` is the modern standard in React Native. It provides a more consistent experience across platforms and better future-proofing.
- **Alternatives**: Keeping `TouchableWithoutFeedback` (deprecated/legacy) or using `TouchableOpacity` (not suitable for full-screen keyboard dismissal as it adds unwanted visual feedback on every tap).

### Decision: Direct String Replacement for PT-BR
- **Rationale**: The app is a single-screen utility. Setting up an i18n system would add unnecessary complexity and bundle size for a simple request to "change the language".
- **Alternatives**: Using `expo-localization` or `react-i18next`. These are overkill for a simple one-file translation.

## Risks / Trade-offs

- **[Risk]** Potential differences in hit area or tap detection between `TouchableWithoutFeedback` and `Pressable`.
  - **Mitigation**: Verify that tapping anywhere in the background correctly dismisses the keyboard as before.
- **[Risk]** Text expansion (Portuguese strings are often longer than English).
  - **Mitigation**: Check that the UI remains responsive and labels don't wrap unexpectedly or break the layout.
