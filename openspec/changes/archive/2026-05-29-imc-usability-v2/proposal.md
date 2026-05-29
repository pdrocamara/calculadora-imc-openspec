## Why

A experiência do usuário com a Calculadora de IMC pode ser ainda mais otimizada simplificando a entrada de dados. Mudar a unidade de altura para centímetros (cm) é mais intuitivo para o público brasileiro, evitando confusões com vírgulas/pontos em metros. Além disso, permitir a ativação dos campos de entrada com apenas um toque, sem a necessidade de múltiplos cliques para focar, torna o processo de preenchimento mais ágil e fluido.

## What Changes

- Alteração da unidade de medida de Altura de metros (m) para centímetros (cm) na interface e na lógica de cálculo.
- **BREAKING**: A função `calculateIMC` será modificada para tratar a altura em centímetros, dividindo-a por 100 antes de elevar ao quadrado.
- Atualização do placeholder e label do campo de altura para refletir a nova unidade (cm).
- Implementação de um comportamento de "um toque" para focar e abrir o teclado em todos os campos de entrada, garantindo que o toque em qualquer área do input (ou container de input) acione a edição imediatamente.

## Capabilities

### New Capabilities
- `tap-to-edit-inputs`: Garante que os campos de entrada de peso e altura respondam instantaneamente ao primeiro toque para focar e abrir o teclado, otimizando a interação.

### Modified Capabilities
- `height-unit-cm`: Modifica a especificação de entrada de dados para aceitar altura em centímetros em vez de metros, impactando a validação e o cálculo do IMC.

## Impact

- `App.tsx`: Modificação na função `calculateIMC`, nos componentes `TextInput` e nos estilos/placeholders relacionados.
- Tabela de Referência: A tabela visual permanece a mesma, mas a lógica de entrada dos dados que levam ao resultado será alterada.
