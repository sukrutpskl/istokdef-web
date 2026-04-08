'use server';

import { signIn } from '@/auth';
import { AuthError } from 'next-auth';

export async function authenticate(credentials: Record<string, string>) {
  try {
    await signIn('credentials', {
      ...credentials,
      redirect: false,
    });
    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return { error: 'Girdiğiniz e-posta veya şifre hatalı!' };
        case 'CallbackRouteError':
          return { error: 'Girdiğiniz e-posta veya şifre hatalı!' };
        default:
          return { error: 'Giriş yaparken bir hata oluştu.' };
      }
    }
    throw error;
  }
}
