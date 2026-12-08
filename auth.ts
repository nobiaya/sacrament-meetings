
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { compare } from 'bcryptjs';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: {
    strategy: 'jwt',
  },

  pages: {
    signIn: '/login',
  },

  providers: [
    Credentials({
      credentials: {
        email: {
          label: 'Email',
          type: 'email',
        },
        password: {
          label: 'Password',
          type: 'password',
        },
      },
async authorize(credentials) {
  const parsedCredentials =
    loginSchema.safeParse(credentials);

  console.log(
    '[AUTH DEBUG] Credentials valid:',
    parsedCredentials.success
  );

  if (!parsedCredentials.success) {
    return null;
  }

  const { email, password } = parsedCredentials.data;

  const adminEmail = process.env.AUTH_ADMIN_EMAIL;
  const adminPasswordHash =
    process.env.AUTH_ADMIN_PASSWORD_HASH;

  console.log(
    '[AUTH DEBUG] Admin configuration present:',
    Boolean(adminEmail && adminPasswordHash)
  );

  console.log(
    '[AUTH DEBUG] Email matches:',
    email.trim().toLowerCase() ===
      adminEmail?.trim().toLowerCase()
  );

  console.log(
    '[AUTH DEBUG] Password hash format valid:',
    adminPasswordHash?.startsWith('$2')
  );

  if (!adminEmail || !adminPasswordHash) {
    return null;
  }

  if (
    email.trim().toLowerCase() !==
    adminEmail.trim().toLowerCase()
  ) {
    return null;
  }

  const passwordMatches = await compare(
    password,
    adminPasswordHash
  );

  console.log(
    '[AUTH DEBUG] Password matches:',
    passwordMatches
  );

  if (!passwordMatches) {
    return null;
  }

  return {
    id: email,
    name: 'Bishopric Admin',
    email,
  };
},
      
    }),
  ],

  callbacks: {
    authorized({ auth }) {
      return !!auth;
    },
  },
});
