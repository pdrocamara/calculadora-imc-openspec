## Purpose

Este requisito define a tradução de todos os textos da interface do aplicativo para o Português do Brasil (PT-BR).
## Requirements
### Requirement: Portuguese (Brazil) Translation
The system SHALL display all user-facing text in Portuguese (Brazil). This includes the application title, input placeholders, buttons, labels, and results.

#### Scenario: Displaying translated title and inputs
- **WHEN** the app is opened
- **THEN** the title "Calculadora de IMC" is displayed
- **AND** the weight placeholder is "Peso (kg) - ex: 70"
- **AND** the height placeholder is "Altura (m) - ex: 1,75"

#### Scenario: Displaying translated button
- **WHEN** the app is rendered
- **THEN** the calculate button displays "Calcular"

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

### Requirement: Translated Error Messages
The system SHALL display error messages in Portuguese (Brazil) when invalid inputs are provided.

#### Scenario: Invalid input alert
- **WHEN** the user provides invalid weight or height and clicks "Calcular"
- **THEN** an alert is shown with the message "Por favor, insira valores válidos para peso e altura."

