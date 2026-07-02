import type { NextAuthConfig } from "next-auth";

/**
 * Edge-safe auth config used by middleware. No providers with DB/bcrypt
 * calls live here — those require the Node.js runtime and are added in
 * auth.ts, which is only imported by API routes and server components.
 */
export const authConfig = {
  pages: { signIn: "/admin/login" },
  providers: [],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        (session.user as { id?: string }).id = token.id as string;
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
