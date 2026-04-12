import NextAuth from 'next-auth';
import { authConfig } from './auth.config';

export default NextAuth(authConfig).auth;

export const config = {
  // Buraları Next.js middleware için es geçiyoruz (gereksiz yere tetiklenmesin)
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$|.*\\.jpg$|.*\\.webp$).*)'],
};
