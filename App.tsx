import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { buscarContextoEquipe, ContextoEquipe } from './src/api/equipe';
import { Sessao } from './src/api/login';
import { Botao } from './src/componentes/Botao';
import { CabecalhoEquipe } from './src/componentes/CabecalhoEquipe';
import { apagarSessao, lerSessao, salvarSessao } from './src/servicos/armazenamento';
import { mensagemDe } from './src/servicos/http';
import { tokenExpirado } from './src/servicos/jwt';
import { TelaAtletas } from './src/telas/TelaAtletas';
import { TelaLogin } from './src/telas/TelaLogin';

export default function App() {
  const [sessao, setSessao] = useState<Sessao | null>(null);
  const [equipe, setEquipe] = useState<ContextoEquipe | null>(null);
  const [verificando, setVerificando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function restaurar() {
      const salva = await lerSessao();
      if (salva) {
        const anterior: Sessao = JSON.parse(salva);
        if (tokenExpirado(anterior.token)) {
          await apagarSessao();
        } else {
          setSessao(anterior);
        }
      }
      setVerificando(false);
    }
    restaurar();
  }, []);

  useEffect(() => {
    if (!sessao) {
      return;
    }
    const atual = sessao;
    async function carregarEquipe() {
      setErro('');
      try {
        setEquipe(await buscarContextoEquipe(atual));
      } catch (e) {
        setErro(mensagemDe(e));
      }
    }
    carregarEquipe();
  }, [sessao]);

  async function entrou(nova: Sessao) {
    await salvarSessao(JSON.stringify(nova));
    setSessao(nova);
  }

  async function sair() {
    await apagarSessao();
    setEquipe(null);
    setSessao(null);
  }

  if (verificando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#14A5C4" />
      </View>
    );
  }

  if (!sessao) {
    return <TelaLogin aoEntrar={entrou} />;
  }

  if (!equipe) {
    return (
      <View style={styles.centro}>
        {erro ? (
          <>
            <Text style={styles.erro}>{erro}</Text>
            <Botao rotulo="Sair" variante="secundario" aoTocar={sair} />
          </>
        ) : (
          <ActivityIndicator size="large" color="#14A5C4" />
        )}
      </View>
    );
  }

  return (
    <View style={styles.tela}>
      <CabecalhoEquipe nome={sessao.nome} equipe={equipe} aoSair={sair} />
      <TelaAtletas sessao={sessao} equipe={equipe} />
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  centro: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    gap: 12,
    backgroundColor: '#F1F5F9',
  },
  tela: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  erro: {
    color: '#DC2626',
    textAlign: 'center',
  },
});