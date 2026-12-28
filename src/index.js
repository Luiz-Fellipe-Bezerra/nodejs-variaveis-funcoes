/**
 * Ponto de entrada do projeto. Executa todos os exemplos.
 *
 * Execute: npm start
 */
import { exibirExemplosDeVariaveis } from './variaveis.js';
import { exibirExemplosDeFuncoes } from './funcoes.js';

exibirExemplosDeVariaveis();
console.log('\n');
await exibirExemplosDeFuncoes();
