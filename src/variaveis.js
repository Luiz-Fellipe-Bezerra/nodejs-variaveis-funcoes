/**
 * EXEMPLOS DE VARIÁVEIS EM JAVASCRIPT (Node.js)
 *
 * Execute: npm run variaveis
 */
import { pathToFileURL } from 'node:url';

// ---------------------------------------------------------------------
// 1. const, let e var
// ---------------------------------------------------------------------

// const: o valor não pode ser reatribuído. É a escolha padrão.
const curso = 'Formação Acelerada em Programação';

// let: o valor pode mudar depois. Use quando precisar reatribuir.
let tentativas = 0;
tentativas = tentativas + 1;

// var: forma antiga. Tem escopo de função (não de bloco) e causa
// confusões; aparece aqui só para comparação. Prefira const/let.
var mensagemAntiga = 'evite var em código novo';

// ---------------------------------------------------------------------
// 2. Tipos primitivos
// ---------------------------------------------------------------------
const nome = 'Felipe'; // string
const idade = 25; // number (inteiro)
const nota = 8.5; // number (decimal: em JS é o mesmo tipo)
const aprovado = true; // boolean
let semValor; // undefined: declarada, mas sem valor
const vazio = null; // null: "nenhum valor", atribuído de propósito
const populacaoMundial = 8_100_000_000n; // bigint: inteiros enormes
const identificador = Symbol('id'); // symbol: valor único

// ---------------------------------------------------------------------
// 3. Tipos de referência: objetos e arrays
// ---------------------------------------------------------------------
const aluno = {
  nome: 'Ana',
  idade: 22,
  cursos: ['QA', 'Automação'],
};

const notas = [7, 8.5, 10];

// const impede REATRIBUIR a variável, mas o conteúdo do objeto/array
// ainda pode ser alterado:
aluno.idade = 23;
notas.push(9);

// ---------------------------------------------------------------------
// 4. Escopo de bloco
// ---------------------------------------------------------------------
function demonstrarEscopo() {
  if (true) {
    let dentroDoBlocoLet = 'só existe dentro do if';
    var dentroDoBlocoVar = 'existe na função inteira';
    console.log('  dentro do if:', dentroDoBlocoLet);
  }
  // console.log(dentroDoBlocoLet); // ReferenceError: não existe aqui
  console.log('  fora do if (var):', dentroDoBlocoVar);
}

// ---------------------------------------------------------------------
// 5. Template literals e desestruturação
// ---------------------------------------------------------------------
const apresentacao = `${nome} tem ${idade} anos e tirou ${nota}.`;

const { nome: nomeDoAluno, cursos } = aluno; // desestruturação de objeto
const [primeiraNota, segundaNota] = notas; // desestruturação de array

// ---------------------------------------------------------------------
// Saída no console
// ---------------------------------------------------------------------
export function exibirExemplosDeVariaveis() {
  console.log('=== VARIÁVEIS ===');

  console.log('\n1) const, let e var');
  console.log('  const curso =', curso);
  console.log('  let tentativas =', tentativas);
  console.log('  var mensagemAntiga =', mensagemAntiga);

  console.log('\n2) Tipos primitivos (valor -> typeof)');
  const primitivos = { nome, idade, nota, aprovado, semValor, vazio, populacaoMundial, identificador };
  for (const [variavel, valor] of Object.entries(primitivos)) {
    console.log(`  ${variavel} = ${String(valor)} -> ${typeof valor}`);
  }
  console.log('  (curiosidade: typeof null é "object", um erro histórico do JavaScript)');

  console.log('\n3) Objetos e arrays (alterados mesmo sendo const)');
  console.log('  aluno =', aluno);
  console.log('  notas =', notas);

  console.log('\n4) Escopo de bloco');
  demonstrarEscopo();

  console.log('\n5) Template literal e desestruturação');
  console.log('  ', apresentacao);
  console.log('  nomeDoAluno =', nomeDoAluno, '| cursos =', cursos);
  console.log('  primeiraNota =', primeiraNota, '| segundaNota =', segundaNota);
}

// Executa só quando o arquivo é chamado diretamente (npm run variaveis),
// e não quando é importado pelo index.js.
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  exibirExemplosDeVariaveis();
}
