## ADDED Requirements

### Requirement: Height in Centimeters
The system SHALL use centimeters (cm) as the unit of measure for height inputs and calculations.

#### Scenario: Height input unit
- **WHEN** the application is rendered
- **THEN** the height input placeholder MUST display "Altura (cm)"
- **AND** the example height in the placeholder SHOULD be shown in centimeters (e.g., "ex: 175").

### Requirement: Centimeter-based BMI Calculation
The system SHALL adjust the BMI calculation formula to account for height being provided in centimeters.

#### Scenario: Calculating BMI with centimeters
- **WHEN** a user provides weight in kg and height in cm
- **THEN** the system MUST divide the height by 100 before squaring it in the BMI formula: `weight / ((height/100) * (height/100))`
- **AND** the resulting BMI value MUST be accurate based on standard formulas.
