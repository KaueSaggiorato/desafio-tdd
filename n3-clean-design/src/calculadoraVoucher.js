const vouchers = {
  DESC10: 0.10,
  DESC20: 0.20
};

export function calcularDesconto(codigo, valor) {
  const desconto = vouchers[codigo] || 0;
  return valor * (1 - desconto);
}