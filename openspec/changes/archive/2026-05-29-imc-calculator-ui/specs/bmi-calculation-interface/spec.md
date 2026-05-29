## ADDED Requirements

### Requirement: Input Fields
The system SHALL provide text input fields for weight in kilograms (kg) and height in meters (m).

#### Scenario: Rendering inputs
- **WHEN** the app loads
- **THEN** the weight and height inputs are visible.

### Requirement: BMI Calculation
The system SHALL calculate the BMI using the formula: weight / (height * height).

#### Scenario: Valid calculation
- **WHEN** weight is 70 and height is 1.75
- **THEN** BMI result is approximately 22.86.

### Requirement: BMI Classification
The system SHALL display a classification based on the BMI result:
- Underweight: < 18.5
- Normal weight: 18.5 - 24.9
- Overweight: 25 - 29.9
- Obesity: >= 30

#### Scenario: Normal weight classification
- **WHEN** BMI is 22.86
- **THEN** classification "Normal weight" is displayed.

### Requirement: Calculate Button
The system SHALL provide a button to trigger the calculation.

#### Scenario: Triggering calculation
- **WHEN** the user clicks the "Calculate" button
- **THEN** the BMI and classification are updated on the screen.
