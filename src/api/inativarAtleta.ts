import { ROTAS } from '../config';
import { requisicao } from '../servicos/http';
import { Sessao } from './login';
import { inativarLocal } from './storeLocal';

export async function inativarAtleta(sessao: Sessao, idAtleta: string): Promise<void> {
  if (sessao.local) {
    inativarLocal(idAtleta);
    return;
  }
  await requisicao(`${ROTAS.atletas}${idAtleta}`, {
    metodo: 'DELETE',
    token: sessao.token,
  });
}