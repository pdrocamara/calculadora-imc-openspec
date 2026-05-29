## MODIFIED Requirements

### Requirement: BMI Classification Translation
The system SHALL provide the BMI classification results in Portuguese (Brazil) adhering to the official OMS nomenclatures.

#### Scenario: Translated classifications
- **WHEN** a BMI is calculated
- **THEN** classifications are displayed as:
  - "Abaixo do peso normal"
  - "Peso normal"
  - "Excesso de peso"
  - "Obesidade classe I"
  - "Obesidade classe II"
  - "Obesidade classe III"
