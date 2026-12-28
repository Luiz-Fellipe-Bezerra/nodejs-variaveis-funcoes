# Node.js: variáveis e funções

Projeto da atividade do curso **Formação Acelerada em Programação (FAP)**: uma estrutura básica
de projeto Node.js com exemplos comentados de **variáveis** e **funções** em JavaScript, além de
testes automatizados das funções.

## O que foi feito

1. **Estrutura de projeto Node.js** criada do zero, sem dependências externas:
   `package.json` com scripts, código-fonte em `src/`, testes em `test/`, `.gitignore` e `.nvmrc`.
2. **Exemplos de variáveis** (`src/variaveis.js`):
   - diferença entre `const`, `let` e `var`;
   - tipos primitivos (`string`, `number`, `boolean`, `undefined`, `null`, `bigint`, `symbol`) e o
     resultado do `typeof` de cada um;
   - objetos e arrays declarados com `const` que ainda podem ter o conteúdo alterado;
   - escopo de bloco (`let`) e escopo de função (`var`);
   - template literals e desestruturação de objetos e arrays.
3. **Exemplos de funções** (`src/funcoes.js`):
   - declaração de função, expressão de função e arrow function;
   - validação com lançamento de erro (divisão por zero);
   - parâmetro com valor padrão e parâmetros rest (`...numeros`);
   - função com regra de negócio (classificar nota em Aprovado, Recuperação ou Reprovado);
   - callback (função passada como argumento);
   - closure (função que retorna outra função e guarda estado);
   - função assíncrona com `async`/`await`.
4. **Testes automatizados** (`test/funcoes.test.js`) com o test runner nativo do Node
   (`node:test`): 19 testes, incluindo valores-limite da classificação de nota (7 e 6,9; 5 e 4,9).

## Estrutura

```
nodejs-variaveis-funcoes/
├── src/
│   ├── index.js        ponto de entrada: executa todos os exemplos
│   ├── variaveis.js    exemplos de variáveis
│   └── funcoes.js      exemplos de funções (exportadas para os testes)
├── test/
│   └── funcoes.test.js testes das funções
├── .gitignore
├── .nvmrc              versão do Node recomendada
├── package.json
└── README.md
```

## Como executar

Requer **Node.js 20 ou superior**. Não há dependências para instalar.

```bash
npm start            # executa todos os exemplos
npm run variaveis    # só os exemplos de variáveis
npm run funcoes      # só os exemplos de funções
npm test             # roda os testes automatizados
```

Trecho da saída de `npm test`:

```
ℹ tests 19
ℹ pass 19
ℹ fail 0
```

## Decisões tomadas

- **ES Modules** (`"type": "module"` no `package.json`): usa `import`/`export`, o padrão atual
  do JavaScript.
- **Sem dependências:** os testes usam `node:test` e `node:assert`, que já vêm com o Node.
- Cada arquivo de exemplo pode ser executado sozinho ou importado pelo `index.js`. A verificação
  `import.meta.url === pathToFileURL(process.argv[1]).href` diferencia os dois casos.
