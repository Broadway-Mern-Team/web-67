export const AppConfig = {
  socketUrl: process.env.NEXT_PUBLIC_SOCKET_URL,
  apiUrl: process.env.NEXT_PUBLIC_BASE_URL,
  environment: process.env.NEXT_PUBLIC_ENVIRONMENT || 'dev',
};