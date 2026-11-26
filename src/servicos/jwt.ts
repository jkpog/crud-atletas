export interface ClaimsJwt {
  condominios?: string[];
  condomino?: string;
  nome?: string;
  exp?: number;
  iat?: number;
}

export function lerClaims(token: string): ClaimsJwt {
  const partes = token.split('.');
  if (partes.length < 2) {
    return {};
  }
  const base64 = partes[1].replace(/-/g, '+').replace(/_/g, '/');
  const completo = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');
  return JSON.parse(atob(completo));
}

export function tokenExpirado(token: string): boolean {
  if (token.startsWith('local.')) {
    return false;
  }
  try {
    const { exp } = lerClaims(token);
    return !exp || Date.now() / 1000 >= exp;
  } catch {
    return true;
  }
}