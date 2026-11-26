import { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, View } from 'react-native';
import { DadosAtleta } from '../api/cadastrarAtleta';
import { ContextoEquipe, nomeDaEquipe } from '../api/equipe';
import { mensagemDe } from '../servicos/http';
import { somenteDigitos } from '../utils/formatar';
import { Botao } from './Botao';
import { Campo } from './Campo';

interface FormularioAtletaProps {
  titulo: string;
  equipe: ContextoEquipe;
  inicial: DadosAtleta;
  telefoneTravado?: boolean;
  aoSalvar: (dados: DadosAtleta) => Promise<void>;
  aoCancelar: () => void;
}

export function FormularioAtleta(props: FormularioAtletaProps) {
  const { titulo, equipe, inicial, telefoneTravado = false, aoSalvar, aoCancelar } = props;
  const [dados, setDados] = useState<DadosAtleta>(inicial);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');

  function alterar(campo: keyof DadosAtleta, valor: string) {
    setDados({ ...dados, [campo]: valor });
  }

  async function salvar() {
    const problema = validar(dados, telefoneTravado);
    if (problema) {
      setErro(problema);
      return;
    }
    setSalvando(true);
    setErro('');
    try {
      await aoSalvar(dados);
    } catch (e) {
      setErro(mensagemDe(e));
      setSalvando(false);
    }
  }

  return (
    <Modal visible animationType="slide" onRequestClose={aoCancelar}>
      <ScrollView
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.titulo}>{titulo}</Text>
        <Campo rotulo="Unidade / Equipe" value={nomeDaEquipe(equipe)} editable={false} />
        <Campo rotulo="Nome" value={dados.nome} onChangeText={(v) => alterar('nome', v)} />
        <Campo
          rotulo="CPF"
          value={dados.cpf}
          onChangeText={(v) => alterar('cpf', v)}
          keyboardType="number-pad"
          placeholder="000.000.000-00"
        />
        <Campo
          rotulo="E-mail"
          value={dados.email}
          onChangeText={(v) => alterar('email', v)}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Campo
          rotulo="Telefone"
          value={dados.telefone}
          onChangeText={(v) => alterar('telefone', v)}
          keyboardType="phone-pad"
          placeholder="(16) 99999-8888"
          editable={!telefoneTravado}
        />
        {telefoneTravado ? (
          <Text style={styles.aviso}>O telefone so pode ser informado no cadastro.</Text>
        ) : null}
        {erro ? <Text style={styles.erro}>{erro}</Text> : null}
        <View style={styles.botoes}>
          <View style={styles.botao}>
            <Botao rotulo="Cancelar" variante="secundario" aoTocar={aoCancelar} />
          </View>
          <View style={styles.botao}>
            <Botao rotulo="Salvar" aoTocar={salvar} carregando={salvando} />
          </View>
        </View>
      </ScrollView>
    </Modal>
  );
}

function validar(dados: DadosAtleta, telefoneTravado: boolean): string {
  if (dados.nome.trim().length < 3) {
    return 'Informe o nome completo.';
  }
  if (somenteDigitos(dados.cpf).length !== 11) {
    return 'O CPF precisa ter 11 digitos.';
  }
  if (dados.email && !dados.email.includes('@')) {
    return 'E-mail invalido.';
  }
  const digitos = somenteDigitos(dados.telefone).length;
  if (!telefoneTravado && digitos > 0 && (digitos < 10 || digitos > 11)) {
    return 'Telefone com DDD: 10 ou 11 digitos.';
  }
  return '';
}

const styles = StyleSheet.create({
  conteudo: {
    padding: 24,
    paddingTop: 56,
    backgroundColor: '#F1F5F9',
    flexGrow: 1,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F1B33',
    marginBottom: 20,
  },
  aviso: {
    color: '#64748B',
    fontSize: 13,
    marginTop: -8,
    marginBottom: 14,
  },
  erro: {
    color: '#DC2626',
    marginBottom: 12,
  },
  botoes: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  botao: {
    flex: 1,
  },
});