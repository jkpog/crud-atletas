import { ROTAS } from '../config';
import { requisicao } from '../servicos/http';
import { Sessao } from './login';
import { listarLocal } from './storeLocal';

export interface Atleta {
  id: string;
  nome: string;
  email?: string | null;
  cpf?: string | null;
  telefone?: string | null;
}

interface RespostaLista {
  data: Atleta[];
  meta: { total: number };
}

interface RespostaDetalhe {
  data: Atleta;
}

export async function listarAtletas(sessao: Sessao): Promise<Atleta[]> {
  if (sessao.local) {
    return listarLocal();
  }
  const caminho = `${ROTAS.atletas}?page=1&page_size=100`;
  const resposta = await requisicao<RespostaLista>(caminho, { token: sessao.token });
  return Promise.all(resposta.data.map((atleta) => buscarAtleta(sessao, atleta.id)));
}

export async function buscarAtleta(sessao: Sessao, id: string): Promise<Atleta> {
  const resposta = await requisicao<RespostaDetalhe>(`${ROTAS.atletas}${id}`, {
    token: sessao.token,
  });
  return resposta.data;
}