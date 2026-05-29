## 1. Ajustes na Unidade de Altura e Lógica

- [x] 1.1 Atualizar o placeholder do `TextInput` de altura para "Altura (cm) - ex: 175" em `App.tsx`.
- [x] 1.2 Modificar a função `calculateIMC` para converter a altura de centímetros para metros (dividir por 100) antes de realizar o cálculo.
- [x] 1.3 Atualizar a mensagem de alerta de validação, se necessário, para refletir que os valores esperados agora são em centímetros para a altura.

## 2. Melhorias na Interação de Entrada (Tap-to-Edit)

- [x] 2.1 Adicionar a propriedade `selectTextOnFocus={true}` em ambos os `TextInput` (Peso e Altura) para facilitar a reinserção de dados.
- [x] 2.2 Garantir que a área de toque dos inputs seja adequada para facilitar o foco com apenas um toque.

## 3. Validação e Testes

- [x] 3.1 Verificar se o cálculo do IMC com altura em centímetros produz o mesmo resultado que a versão anterior em metros (ex: 70kg e 175cm deve resultar em ~22.86).
- [x] 3.2 Testar o comportamento de `selectTextOnFocus` ao tocar nos campos com valores já preenchidos.
- [x] 3.3 Validar se a transição entre o teclado e a tabela de referência (ScrollView) permanece fluida com as novas mudanças.
