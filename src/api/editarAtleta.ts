import { ROTAS } from '../config';
import { requisicao } from '../servicos/http';
import { somenteDigitos } from '../utils/formatar';
import { DadosAtleta } from './cadastrarAtleta';
import { Sessao } from './login';
import { editarLocal } from './storeLocal';

export async function editarAtleta(
  sessao: Sessao,
  idAtleta: string,
  dados: DadosAtleta,
): Promise<void> {
  if (sessao.local) {
    editarLocal(idAtleta, {
      nome: dados.nome.trim(),
      cpf: somenteDigitos(dados.cpf),
      email: dados.email.trim(),
    });
    return;
  }
  await requisicao(`${ROTAS.atletas}${idAtleta}`, {
    metodo: 'PUT',
    token: sessao.token,
    corpo: {
      nome: dados.nome.trim(),
      cpf: somenteDigitos(dados.cpf),
      email: dados.email.trim(),
    },
  });
}