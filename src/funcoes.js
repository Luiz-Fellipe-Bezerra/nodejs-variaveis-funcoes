/**
 * EXEMPLOS DE FUNÇÕES EM JAVASCRIPT (Node.js)
 *
 * As funções são exportadas para poderem ser usadas no index.js e
 * verificadas pelos testes automatizados (test/funcoes.test.js).
 *
 * Execute: npm run funcoes
 */
import { pathToFileURL } from 'node:url';

// ---------------------------------------------------------------------
// 1. Declaração de função (function declaration)
//    Pode ser chamada antes de aparecer no código (hoisting).
// ---------------------------------------------------------------------
export function somar(a, b) {
  return a + b;
}

// ---------------------------------------------------------------------
// 2. Expressão de função (function expression)
//    A função é guardada numa variável.
// ---------------------------------------------------------------------
export const subtrair = function (a, b) {
  return a - b;
};

// ---------------------------------------------------------------------
// 3. Arrow function
//    Sintaxe curta. Com uma única expressão, o return é implícito.
// ---------------------------------------------------------------------
export const multiplicar = (a, b) => a * b;

// Arrow function com corpo em bloco e validação de entrada.
export const dividir = (a, b) => {
  if (b === 0) {
    throw new Error('Não é possível dividir por zero');
  }
  return a / b;
};

// ---------------------------------------------------------------------
// 4. Parâmetro com valor padrão
// ---------------------------------------------------------------------
export function saudar(nome = 'visitante') {
  return `Olá, ${nome}!`;
}

// ---------------------------------------------------------------------
// 5. Parâmetros rest (...): número variável de argumentos
// ---------------------------------------------------------------------
export function calcularMedia(...numeros) {
  if (numeros.length === 0) return 0;
  const total = numeros.reduce((acumulado, n) => acumulado + n, 0);
  return total / numeros.length;
}

// ---------------------------------------------------------------------
// 6. Função com regra de negócio (combina condicionais)
// ---------------------------------------------------------------------
export function classificarNota(nota) {
  if (nota >= 7) return 'Aprovado';
  if (nota >= 5) return 'Recuperação';
  return 'Reprovado';
}

// ---------------------------------------------------------------------
// 7. Callback: função passada como argumento para outra função
// ---------------------------------------------------------------------
export function aplicarEmTodos(lista, transformacao) {
  const resultado = [];
  for (const item of lista) {
    resultado.push(transformacao(item));
  }
  return resultado;
}

// ---------------------------------------------------------------------
// 8. Função que retorna função (closure)
//    A função interna "lembra" da variável `contagem`, mesmo depois que
//    criarContador terminou de executar.
// ---------------------------------------------------------------------
export function criarContador(inicio = 0) {
  let contagem = inicio;
  return () => {
    contagem += 1;
    return contagem;
  };
}

// ---------------------------------------------------------------------
// 9. Função assíncrona (async/await)
//    Simula uma operação demorada, como buscar dados de uma API.
// ---------------------------------------------------------------------
export async function buscarUsuario(id) {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return { id, nome: `Usuário ${id}` };
}

// ---------------------------------------------------------------------
// Saída no console
// ---------------------------------------------------------------------
export async function exibirExemplosDeFuncoes() {
  console.log('=== FUNÇÕES ===');

  console.log('\n1-3) Declaração, expressão e arrow function');
  console.log('  somar(2, 3) =', somar(2, 3));
  console.log('  subtrair(10, 4) =', subtrair(10, 4));
  console.log('  multiplicar(6, 7) =', multiplicar(6, 7));
  console.log('  dividir(9, 3) =', dividir(9, 3));
  try {
    dividir(1, 0);
  } catch (erro) {
    console.log('  dividir(1, 0) -> erro:', erro.message);
  }

  console.log('\n4) Parâmetro padrão');
  console.log('  saudar("Felipe") =', saudar('Felipe'));
  console.log('  saudar() =', saudar());

  console.log('\n5) Parâmetros rest');
  console.log('  calcularMedia(7, 8, 9) =', calcularMedia(7, 8, 9));

  console.log('\n6) Regra de negócio');
  for (const nota of [9, 6, 3]) {
    console.log(`  classificarNota(${nota}) =`, classificarNota(nota));
  }

  console.log('\n7) Callback');
  console.log('  aplicarEmTodos([1, 2, 3], n => n * 10) =', aplicarEmTodos([1, 2, 3], (n) => n * 10));

  console.log('\n8) Closure');
  const proximo = criarContador();
  console.log('  contador:', proximo(), proximo(), proximo());

  console.log('\n9) Função assíncrona');
  const usuario = await buscarUsuario(1);
  console.log('  await buscarUsuario(1) =', usuario);
}

// Executa só quando o arquivo é chamado diretamente (npm run funcoes).
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await exibirExemplosDeFuncoes();
}
