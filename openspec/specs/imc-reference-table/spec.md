# imc-reference-table Specification

## Purpose
TBD - created by archiving change imc-ui-improvements. Update Purpose after archive.
## Requirements
### Requirement: OMS IMC Classification Table
The system SHALL display a visual reference table outlining the official OMS BMI classifications below the calculated result.

#### Scenario: Displaying the reference table
- **WHEN** the application is rendered
- **THEN** a table is displayed containing the exact ranges and text:
  - "Menor que 18,5" -> "Abaixo do peso normal"
  - "18,5 - 24,9" -> "Peso normal"
  - "25,0 - 29,9" -> "Excesso de peso"
  - "30,0 - 34,9" -> "Obesidade classe I"
  - "35,0 - 39,9" -> "Obesidade classe II"
  - "Maior ou igual a 40,0" -> "Obesidade classe III"
- **AND** a caption text "Classificação segundo a OMS a partir do IMC" is displayed immediately below the table.

