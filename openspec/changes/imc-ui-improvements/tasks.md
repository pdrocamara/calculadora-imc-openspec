## 1. Atualizações de Lógica e Componentes de Entrada

- [ ] 1.1 Adicionar a propriedade `autoFocus={true}` no componente `TextInput` correspondente ao Peso em `App.tsx`.
- [ ] 1.2 Atualizar a função `calculateBMI` para utilizar as novas nomenclaturas da OMS: "Abaixo do peso normal", "Peso normal", "Excesso de peso", "Obesidade classe I", "Obesidade classe II", "Obesidade classe III" e as faixas exatas correspondentes.

## 2. Implementação da Tabela de Referência da OMS

- [ ] 2.1 Criar a estrutura visual da tabela no `App.tsx` (usando `View` e `Text`) contendo as faixas numéricas e classificações da OMS.
- [ ] 2.2 Inserir o texto de legenda "Classificação segundo a OMS a partir do IMC" diretamente abaixo da tabela.
- [ ] 2.3 Estilizar a tabela (bordas, espaçamentos, cores) para harmonizar com o layout atual, garantindo que seja posicionada logo abaixo da exibição do resultado do IMC calculado.

## 3. Validação Final e Ajustes

- [ ] 3.1 Testar se o teclado virtual é aberto e o input de peso é focado ao carregar a tela inicial.
- [ ] 3.2 Realizar testes com diferentes pares de peso/altura para garantir que a classificação no resultado do usuário corresponda exatamente ao texto e faixa previstos.
- [ ] 3.3 Validar se a tabela é renderizada corretamente sem quebrar o layout, testando o redimensionamento/scroll, se aplicável.