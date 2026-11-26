import { ROTAS } from '../config';
import { requisicao } from '../servicos/http';
import { Sessao } from './login';

export interface ContextoEquipe {
  academia: string;
  bloco: string;
  sala: string;
  codigo: string;
}

interface RespostaPerfil {
  condomino: { bloco?: string; apartamento?: string; numero?: string };
  condominio: { nome: string };
}

export async function buscarContextoEquipe(sessao: Sessao): Promise<ContextoEquipe> {
  if (sessao.local) {
    return {
      academia: 'CT Titan Performance',
      bloco: 'A',
      sala: '1103',
      codigo: '1103',
    };
  }
  const resposta = await requisicao<RespostaPerfil>(ROTAS.unidade, {
    token: sessao.token,
  });
  const { condomino, condominio } = resposta;
  return {
    academia: condominio.nome,
    bloco: condomino.bloco ?? '',
    sala: condomino.apartamento ?? '',
    codigo: condomino.numero ?? '',
  };
}

export function nomeDaEquipe(ctx: ContextoEquipe): string {
  const area = ctx.bloco ? `Bloco/Setor ${ctx.bloco}` : '';
  const sala = ctx.sala ? `Unidade/Sala ${ctx.sala}` : '';
  const resumo = [area, sala].filter(Boolean).join(' - ');
  return resumo || `Unidade ${ctx.codigo}`;
}