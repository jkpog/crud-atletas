# CRUD Atletas (Adaptação do Laboratório crud-condlink)

Aplicação mobile e web desenvolvida com **Expo, React Native e TypeScript** que implementa todos os requisitos técnicos e arquiteturais do laboratório crud-condlink, adaptados para o gerenciamento de atletas de uma unidade esportiva (**CT Titan Performance — Bloco/Setor A, Unidade/Sala 1103**).

## Principais Implementações e Regras de Negócio

1. **Adaptação de Domínio:** CRUD completo de atletas vinculados à unidade, preservando a estrutura de endpoints, payloads e regras do laboratório.
2. **Bloqueio de Telefone na Edição:** cadastro e edição via modal, mantendo o campo de telefone bloqueado (editable={false}) durante a edição de um registro existente.
3. **Inativação Lógica com Confirmação:** inativação de registros antecedida por modal explícito de confirmação.
4. **Autenticação e Sessão:** login com extração de claims JWT, armazenamento seguro de sessão (com fallback para Web) e cabeçalho fixo com identificação da unidade e usuário.
5. **Configuração de Ambiente e Modo Local:** variáveis geradas via .env (com .env.example versionado) e suporte a EXPO_PUBLIC_MODO_LOCAL=true para testes de interface independentes de disponibilidade ou bloqueio temporário (401/429) da API externa.

## Estrutura do Projeto

- src/api/ — integração com endpoints de autenticação, listagem, cadastro, edição, inativação e armazenamento local de fallback
- src/servicos/ — cliente HTTP, decodificação de JWT e persistência segura
- src/componentes/ — cabeçalho fixo da unidade, inputs, botões, modal de formulário e modal de confirmação de inativação
- src/telas/ — telas de login e gestão de atletas
- src/utils/ — formatação e máscaras de dados

## Como Executar

npm install
cp .env.example .env
npx expo start -c
