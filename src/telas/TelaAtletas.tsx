import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { ATLETA_VAZIO, cadastrarAtleta, DadosAtleta } from '../api/cadastrarAtleta';
import { editarAtleta } from '../api/editarAtleta';
import { ContextoEquipe, nomeDaEquipe } from '../api/equipe';
import { inativarAtleta } from '../api/inativarAtleta';
import { Atleta, listarAtletas } from '../api/listarAtletas';
import { Sessao } from '../api/login';
import { Botao } from '../componentes/Botao';
import { ConfirmarInativacao } from '../componentes/ConfirmarInativacao';
import { FormularioAtleta } from '../componentes/FormularioAtleta';
import { mensagemDe } from '../servicos/http';
import { formatarCpf, formatarTelefone } from '../utils/formatar';

interface TelaAtletasProps {
  sessao: Sessao;
  equipe: ContextoEquipe;
}

export function TelaAtletas({ sessao, equipe }: TelaAtletasProps) {
  const [atletas, setAtletas] = useState<Atleta[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [cadastrando, setCadastrando] = useState(false);
  const [editando, setEditando] = useState<Atleta | null>(null);
  const [inativando, setInativando] = useState<Atleta | null>(null);

  async function carregar() {
    setCarregando(true);
    setErro('');
    try {
      setAtletas(await listarAtletas(sessao));
    } catch (e) {
      setErro(mensagemDe(e));
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregar();
  }, [sessao.token]);

  async function salvarNovo(dados: DadosAtleta) {
    await cadastrarAtleta(sessao, dados);
    setCadastrando(false);
    await carregar();
  }

  async function salvarEdicao(dados: DadosAtleta) {
    if (!editando) {
      return;
    }
    await editarAtleta(sessao, editando.id, dados);
    setEditando(null);
    await carregar();
  }

  async function confirmarInativacao() {
    if (!inativando) {
      return;
    }
    await inativarAtleta(sessao, inativando.id);
    setInativando(null);
    await carregar();
  }

  return (
    <View style={styles.tela}>
      <Botao
        rotulo="+ Cadastrar novo na unidade"
        aoTocar={() => setCadastrando(true)}
      />
      {erro ? <Text style={styles.erro}>{erro}</Text> : null}
      <FlatList
        data={atletas}
        keyExtractor={(atleta) => atleta.id}
        refreshing={carregando}
        onRefresh={carregar}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <View style={styles.cartao}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.detalhe}>CPF: {formatarCpf(item.cpf ?? '') || '-'}</Text>
            <Text style={styles.detalhe}>Telefone: {telefoneDe(item) || '-'}</Text>
            <View style={styles.acoes}>
              <View style={styles.acao}>
                <Botao
                  rotulo="Editar"
                  variante="secundario"
                  aoTocar={() => setEditando(item)}
                />
              </View>
              <View style={styles.acao}>
                <Botao
                  rotulo="Inativar"
                  variante="perigo"
                  aoTocar={() => setInativando(item)}
                />
              </View>
            </View>
          </View>
        )}
        ListEmptyComponent={
          carregando ? undefined : (
            <Text style={styles.vazio}>
              Nenhum outro cadastro ativo em {nomeDaEquipe(equipe)}.
            </Text>
          )
        }
      />
      {cadastrando && (
        <FormularioAtleta
          titulo="Novo cadastro"
          equipe={equipe}
          inicial={ATLETA_VAZIO}
          aoSalvar={salvarNovo}
          aoCancelar={() => setCadastrando(false)}
        />
      )}
      {editando && (
        <FormularioAtleta
          titulo="Editar cadastro"
          equipe={equipe}
          inicial={paraFormulario(editando)}
          telefoneTravado
          aoSalvar={salvarEdicao}
          aoCancelar={() => setEditando(null)}
        />
      )}
      {inativando && (
        <ConfirmarInativacao
          nome={inativando.nome}
          aoConfirmar={confirmarInativacao}
          aoCancelar={() => setInativando(null)}
        />
      )}
    </View>
  );
}

function telefoneDe(atleta: Atleta): string {
  return formatarTelefone(undefined, atleta.telefone ?? '');
}

function paraFormulario(atleta: Atleta): DadosAtleta {
  return {
    nome: atleta.nome,
    cpf: formatarCpf(atleta.cpf ?? ''),
    email: atleta.email ?? '',
    telefone: telefoneDe(atleta),
  };
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    padding: 16,
  },
  lista: {
    paddingTop: 12,
  },
  cartao: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  nome: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0F1B33',
    marginBottom: 4,
  },
  detalhe: {
    fontSize: 14,
    color: '#475569',
  },
  acoes: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  acao: {
    flex: 1,
  },
  erro: {
    color: '#DC2626',
    marginTop: 12,
  },
  vazio: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 24,
  },
});