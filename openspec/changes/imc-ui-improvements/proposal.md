## Why

O aplicativo de calculadora de IMC precisa oferecer uma experiência mais fluida e educativa para o usuário. O foco automático no campo de peso agiliza a entrada de dados, enquanto a tabela de referência visual fornece contexto imediato sobre as faixas de IMC da OMS, evitando que o usuário precise buscar essas informações externamente. Além disso, os textos da interface e as classificações precisam estar rigorosamente alinhados com o Português do Brasil (PT-BR).

## What Changes

- Adição da propriedade `autoFocus` no campo de entrada de Peso para abrir o teclado automaticamente ao carregar o app.
- Criação de uma tabela visual de referência (usando styled View no React Native) exibida abaixo do resultado do IMC.
- Atualização das faixas e descrições de classificação de IMC para corresponderem aos padrões da OMS:
  - Menor que 18,5 (Abaixo do peso normal)
  - 18,5 - 24,9 (Peso normal)
  - 25,0 - 29,9 (Excesso de peso)
  - 30,0 - 34,9 (Obesidade classe I)
  - 35,0 - 39,9 (Obesidade classe II)
  - Maior ou igual a 40,0 (Obesidade classe III)
- Inclusão da legenda "Classificação segundo a OMS a partir do IMC" abaixo da tabela.
- **BREAKING**: A lógica ou texto de classificação retornado ao calcular o IMC será atualizado para refletir as novas nomenclaturas e faixas de peso.

## Capabilities

### New Capabilities
- `imc-reference-table`: Adiciona uma tabela visual informativa com as classificações de IMC da OMS e respectivas faixas numéricas abaixo do resultado no aplicativo.
- `autofocus-input`: Foca automaticamente o input principal (Peso) quando o aplicativo é inicializado para otimizar o fluxo de preenchimento.

### Modified Capabilities
- `localization-pt-br`: Atualização das classificações de IMC (Requirement: BMI Classification Translation) para refletir a nomenclatura exata fornecida ("Abaixo do peso normal", "Excesso de peso", "Obesidade classe I", etc.) e inclusão da legenda da tabela.

## Impact

- `App.tsx`: Será modificado para incluir o autoFocus no TextInput, adicionar o novo componente visual de tabela e atualizar textos estáticos da interface.
- Os resultados calculados anteriormente usando as categorias antigas sofrerão leve alteração de texto (ex: "Sobrepeso" -> "Excesso de peso", "Obesidade" -> "Obesidade classe I/II/III") no momento da exibição do resultado.