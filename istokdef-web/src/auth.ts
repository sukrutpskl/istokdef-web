import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
import { compareSync } from 'bcryptjs';
import { prisma } from '@/lib/prisma';

export const { auth, signIn, signOut, handlers } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = z
          .object({ email: z.string().email(), password: z.string().min(6) })
          .safeParse(credentials);

        if (parsedCredentials.success) {
          const { email, password } = parsedCredentials.data;
          
          const user = await prisma.user.findUnique({
            where: { email },
          });
          
          if (!user || !user.isActive) return null;
          
          const passwordsMatch = compareSync(password, user.passwordHash);
          if (passwordsMatch) {
            return {
              id: user.id.toString(),
              email: user.email,
              name: user.name,
              roleId: user.roleId
            };
          }
        }

        return null;
      },
    }),
  ],
});
