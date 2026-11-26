import { Atleta } from './listarAtletas';

let listaLocal: Atleta[] = [
  {
    id: 'atl-101',
    nome: 'Lucas Almeida',
    cpf: '12345678901',
    email: 'lucas.almeida@exemplo.com',
    telefone: '16991234567',
  },
  {
    id: 'atl-102',
    nome: 'Rafael Costa',
    cpf: '98765432109',
    email: 'rafael.costa@exemplo.com',
    telefone: '16998765432',
  },
];

export function listarLocal(): Atleta[] {
  return [...listaLocal];
}

export function cadastrarLocal(item: Omit<Atleta, 'id'>): string {
  const id = `atl-${Date.now()}`;
  listaLocal = [{ id, ...item }, ...listaLocal];
  return id;
}

export function editarLocal(id: string, atualizacao: Partial<Atleta>): void {
  listaLocal = listaLocal.map((a) => (a.id === id ? { ...a, ...atualizacao } : a));
}

export function inativarLocal(id: string): void {
  listaLocal = listaLocal.filter((a) => a.id !== id);
}