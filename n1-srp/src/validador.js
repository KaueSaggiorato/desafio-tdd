export function emailValido(email) {
  return email.includes('@');
}

export function senhaValida(password) {
  return password.length >= 8;
}

export function idadeValida(age) {
  return age >= 18;
}

export function validadorUsuario(usuario) {
  return (
    emailValido(usuario.email) &&
    senhaValida(usuario.password) &&
    idadeValida(usuario.age)
  );
}