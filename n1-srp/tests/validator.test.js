import { emailValido, senhaValida, idadeValida } from "./validadorUsuario";

test("email válido", () => {
  expect(emailValido("user@email.com")).toBe(true);
});

test("email inválido", () => {
  expect(emailValido("useremail.com")).toBe(false);
});

test("senha mínima", () => {
  expect(senhaValida("12345678")).toBe(true);
});

test("idade mínima", () => {
  expect(idadeValida(18)).toBe(true);
});