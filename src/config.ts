export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? '';
export const MODO_LOCAL = process.env.EXPO_PUBLIC_MODO_LOCAL === 'true';

export const ROTAS = {
  login: '/app-login/v1/login',
  unidade: '/app-pessoa-me/v1/pessoa/me',
  atletas: '/app-residente-manage/v1/residente/',
};