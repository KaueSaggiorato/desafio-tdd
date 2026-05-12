import { calcularDesconto } from '../src/calculadoraVoucher.js';

describe('CalculadoraVoucher', () => {

  test('aplica desconto de 10%', () => {
    expect(calcularDesconto('DESC10', 100)).toBe(90);
  });

  test('aplica desconto de 20%', () => {
    expect(calcularDesconto('DESC20', 100)).toBe(80);
  });

  test('voucher inválido não aplica desconto', () => {
    expect(calcularDesconto('ABC', 100)).toBe(100);
  });

});