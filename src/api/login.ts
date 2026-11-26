import { MODO_LOCAL, ROTAS } from '../config';
import { requisicao } from '../servicos/http';
import { lerClaims } from '../servicos/jwt';

export interface Sessao {
  token: string;
  nome: string;
  idUnidadeContexto: string;
  local?: boolean;
}

interface RespostaLogin {
  token: string;
  nome: string;
}

function criarTokenLocal(usuario: string): string {
  const payload = btoa(
    JSON.stringify({
      nome: usuario,
      condominios: ['unidade-01'],
      exp: Math.floor(Date.now() / 1000) + 86400,
    }),
  );
  return `local.${payload}.sig`;
}

export async function entrar(usuario: string, senha: string): Promise<Sessao> {
  if (MODO_LOCAL) {
    return {
      token: criarTokenLocal(usuario),
      nome: usuario,
      idUnidadeContexto: 'unidade-01',
      local: true,
    };
  }
  const resposta = await requisicao<RespostaLogin>(ROTAS.login, {
    metodo: 'POST',
    corpo: { username: usuario, password: senha, connected: false },
  });
  const idUnidadeContexto = lerClaims(resposta.token).condominios?.[0];
  if (!idUnidadeContexto) {
    throw new Error('Este usuario nao tem contexto de unidade liberado.');
  }
  return { token: resposta.token, nome: resposta.nome, idUnidadeContexto };
}