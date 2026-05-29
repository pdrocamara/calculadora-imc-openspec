## Context

O aplicativo Calculadora de IMC atualmente solicita a altura em metros e exige que o usuário toque especificamente no `TextInput` para focar, o que pode ser menos eficiente em dispositivos móveis. A mudança para centímetros visa simplificar a entrada numérica, evitando o uso de separadores decimais (ponto/vírgula) para a maioria dos usuários brasileiros.

## Goals / Non-Goals

**Goals:**
- Simplificar a entrada de altura mudando a unidade para centímetros.
- Melhorar a acessibilidade e velocidade de entrada com "um toque" para focar inputs.
- Garantir que o cálculo do IMC permaneça correto após a mudança de escala da altura.

**Non-Goals:**
- Alterar o design visual da tabela de referência da OMS.
- Implementar máscaras de entrada complexas.

## Decisions

- **Altura em Centímetros**: O input passará a exibir "Altura (cm)". A lógica de cálculo `w / (h * h)` será alterada para `w / ((h / 100) * (h / 100))`.
- **Tap-to-Edit**: Envolver cada `TextInput` em um `Pressable` ou utilizar a prop `onPress` (se disponível via wrapper) para disparar o método `focus()` do input correspondente. No entanto, em React Native, o `TextInput` padrão já foca ao tocar. Para garantir o "um toque" mesmo em áreas ligeiramente fora ou facilitar o toque, podemos aumentar a área de hit do input ou garantir que não haja atrasos no foco.
- **Auto-seleção de texto**: Ao focar no input (via toque), o texto existente deve ser selecionado ou limpo para facilitar a substituição. Usaremos a prop `selectTextOnFocus={true}`.

## Risks / Trade-offs

- [Risk] Usuários acostumados a digitar em metros podem inserir "1.75" resultando em um IMC incorreto se não houver validação.
  - Mitigation: Atualizar o placeholder para "ex: 175" e adicionar uma validação simples que alerta se a altura for muito baixa (ex: < 3 metros/300cm, mas se o usuário digitar 1.75cm o IMC será astronômico).
- [Risk] O uso de `selectTextOnFocus` pode ser irritante se o usuário quiser apenas corrigir um dígito.
  - Mitigation: É um padrão comum em calculadoras rápidas para facilitar a reinserção total de valores.
