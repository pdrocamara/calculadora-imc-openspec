## Context

O aplicativo Calculadora de IMC atual calcula o IMC e exibe um resultado textualmente, mas não contextualiza as faixas para o usuário e requer interação inicial extra ao não focar automaticamente no primeiro campo. Além disso, as nomenclaturas de categorização de peso estão desatualizadas em relação à tabela oficial da OMS adotada em português (Brasil).

## Goals / Non-Goals

**Goals:**
- Melhorar a usabilidade com a abertura automática do teclado virtual ao entrar na tela (autofocus no peso).
- Adicionar uma referência visual clara (tabela) das faixas de IMC e suas classificações, segundo a OMS.
- Adequar os textos das classificações aos termos oficiais em PT-BR definidos pela OMS.

**Non-Goals:**
- Refatorar completamente o código de `App.tsx` para múltiplos arquivos (manteremos em App.tsx).
- Adicionar armazenamento de histórico ou backend.
- Modificar o sistema de layout (permanece React Native / Flexbox).

## Decisions

- **Autofocus**: Adicionar a prop `autoFocus={true}` ao componente `TextInput` correspondente ao Peso. Rationale: É a implementação nativa e recomendada do React Native.
- **Tabela de Referência**: Será renderizada usando componentes nativos (`View` para as linhas/colunas e `Text` para o conteúdo), disposta abaixo da exibição do resultado e formatada estaticamente, uma vez que as faixas da OMS não mudam dinamicamente.
- **Atualização da Lógica de Classificação**: A função que avalia as faixas de IMC (`calculateBMI`) terá seus limiares e strings de retorno atualizados diretamente.

## Risks / Trade-offs

- [Risk] Em dispositivos com telas muito pequenas e resolução baixa, a tabela pode empurrar o layout ou sofrer quebra de texto (overflow) caso o teclado esteja aberto.
  - Mitigation: Usar `ScrollView` (se já não estiver em uso) e flexWrap na tabela, além de fontes de tamanho legível porém contido.