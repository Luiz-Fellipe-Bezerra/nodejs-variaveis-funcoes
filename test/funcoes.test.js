/**
 * Testes das funções de src/funcoes.js com o test runner nativo do Node
 * (node:test), sem instalar nenhuma dependência.
 *
 * Execute: npm test
 */
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  somar,
  subtrair,
  multiplicar,
  dividir,
  saudar,
  calcularMedia,
  classificarNota,
  aplicarEmTodos,
  criarContador,
  buscarUsuario,
} from '../src/funcoes.js';

describe('operações matemáticas', () => {
  test('somar', () => assert.equal(somar(2, 3), 5));
  test('subtrair', () => assert.equal(subtrair(10, 4), 6));
  test('multiplicar', () => assert.equal(multiplicar(6, 7), 42));
  test('dividir', () => assert.equal(dividir(9, 3), 3));
  test('dividir por zero lança erro', () => {
    assert.throws(() => dividir(1, 0), { message: 'Não é possível dividir por zero' });
  });
});

describe('parâmetros', () => {
  test('saudar usa o nome informado', () => assert.equal(saudar('Felipe'), 'Olá, Felipe!'));
  test('saudar usa o valor padrão sem argumento', () => assert.equal(saudar(), 'Olá, visitante!'));
  test('calcularMedia com vários números', () => assert.equal(calcularMedia(7, 8, 9), 8));
  test('calcularMedia sem números retorna 0', () => assert.equal(calcularMedia(), 0));
});

describe('classificarNota (valores-limite)', () => {
  const casos = [
    [10, 'Aprovado'],
    [7, 'Aprovado'],
    [6.9, 'Recuperação'],
    [5, 'Recuperação'],
    [4.9, 'Reprovado'],
    [0, 'Reprovado'],
  ];
  for (const [nota, esperado] of casos) {
    test(`nota ${nota} -> ${esperado}`, () => assert.equal(classificarNota(nota), esperado));
  }
});

describe('callback, closure e async', () => {
  test('aplicarEmTodos aplica o callback a cada item', () => {
    assert.deepEqual(aplicarEmTodos([1, 2, 3], (n) => n * 10), [10, 20, 30]);
  });

  test('criarContador mantém o estado entre chamadas', () => {
    const proximo = criarContador(5);
    assert.equal(proximo(), 6);
    assert.equal(proximo(), 7);
  });

  test('contadores diferentes não compartilham estado', () => {
    const a = criarContador();
    const b = criarContador();
    a();
    a();
    assert.equal(b(), 1);
  });

  test('buscarUsuario retorna o usuário', async () => {
    assert.deepEqual(await buscarUsuario(1), { id: 1, nome: 'Usuário 1' });
  });
});
