import { NextAuthOptions } from 'next-auth'

export function getServerSession(): NextAuthOptions {
  return {
    providers: [],
    callbacks: {
      session: ({ session, token }) => ({
        ...session,
        user: {
          ...session.user,
          id: token.sub,
        },
      }),
    },
  }
}