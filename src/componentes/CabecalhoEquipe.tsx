import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ContextoEquipe, nomeDaEquipe } from '../api/equipe';

interface CabecalhoEquipeProps {
  nome: string;
  equipe: ContextoEquipe;
  aoSair: () => void;
}

export function CabecalhoEquipe({ nome, equipe, aoSair }: CabecalhoEquipeProps) {
  return (
    <View style={styles.cabecalho}>
      <View style={styles.linha}>
        <Text style={styles.ola} numberOfLines={1}>
          Ola, {nome}
        </Text>
        <Pressable onPress={aoSair}>
          <Text style={styles.link}>Sair</Text>
        </Pressable>
      </View>
      <Text style={styles.academia}>{equipe.academia}</Text>
      <Text style={styles.equipe}>{nomeDaEquipe(equipe)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  cabecalho: {
    backgroundColor: '#0F1B33',
    paddingTop: 52,
    paddingHorizontal: 16,
    paddingBottom: 14,
    gap: 4,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  ola: {
    flex: 1,
    color: '#CBD5E1',
    fontSize: 14,
  },
  academia: {
    color: '#61DAFB',
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 6,
  },
  equipe: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  link: {
    color: '#61DAFB',
    fontSize: 14,
    fontWeight: 'bold',
  },
});