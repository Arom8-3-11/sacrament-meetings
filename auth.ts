import { createHash, timingSafeEqual } from "node:crypto";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";

const credentialsSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

function matchesConfiguredValue(value: string, configuredValue: string): boolean {
  const hash = (input: string) => createHash("sha256").update(input).digest();
  return timingSafeEqual(hash(value), hash(configuredValue));
}

export const { auth, handlers, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const username = process.env.AUTH_USERNAME;
        const password = process.env.AUTH_PASSWORD;
        if (!username || !password) {
          throw new Error("AUTH_USERNAME and AUTH_PASSWORD must be configured.");
        }

        const parsed = credentialsSchema.safeParse(credentials);
        if (
          !parsed.success ||
          !matchesConfiguredValue(parsed.data.username, username) ||
          !matchesConfiguredValue(parsed.data.password, password)
        ) {
          return null;
        }

        return { id: username, name: "Bishopric" };
      },
    }),
  ],
  secret: process.env.AUTH_SECRET,
  session: { strategy: "jwt" },
  trustHost: true,
});
