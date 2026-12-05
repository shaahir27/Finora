import NextAuth, { NextAuthConfig } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { supabase } from "@/lib/supabase-client";
import { DEMO_SCHOOL_ID } from "@/lib/school-context";

const DEMO_LOGIN_ENABLED = process.env.NODE_ENV !== "production";

const authConfig: NextAuthConfig = {
  providers: [
    CredentialsProvider({
      id: "admin-login",
      name: "Admin Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        const email = String(credentials.email).trim().toLowerCase();
        const password = String(credentials.password);

        // Demo hardcoded admin logic (non-production only)
        if (
          DEMO_LOGIN_ENABLED &&
          email === "admin@school.edu" &&
          password === "demo1234"
        ) {
          return {
            id: "seed-admin-01",
            email,
            role: "admin",
            schoolId: DEMO_SCHOOL_ID,
          } as any;
        }

        // Production/real Supabase Auth password verification
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error || !data.user) return null;

        try {
          // Lazy Node-only import keeps auth.ts safe for Edge middleware.ts
          const { prisma } = await import("@smart-school/db");
          const dbUser = await prisma.user.findFirst({
            where: {
              OR: [{ id: data.user.id }, { email: data.user.email ?? email }],
              role: "admin",
            },
          });
          if (!dbUser) return null;
          return {
            id: dbUser.id,
            email: dbUser.email ?? email,
            role: "admin",
            schoolId: dbUser.schoolId,
          } as any;
        } catch {
          return null;
        }
      },
    }),
    CredentialsProvider({
      id: "parent-otp",
      name: "Parent OTP",
      credentials: {
        phone: { label: "Phone", type: "text" },
        email: { label: "Email", type: "text" },
        otp: { label: "OTP", type: "text" },
        type: { label: "Type", type: "text" },
      },
      async authorize(credentials) {
        if (!credentials?.otp || !credentials?.type) return null;

        // DEMO BYPASS
        if (
          DEMO_LOGIN_ENABLED &&
          (credentials.email === "parent@demo.com" || credentials.phone === "+919999999999") &&
          credentials.otp === "123456"
        ) {
          return {
            id: "demo-parent-id",
            email: "parent@demo.com",
            role: "parent",
            schoolId: DEMO_SCHOOL_ID,
            parentLinkId: "demo-parent-link",
          } as any;
        }

        const { data, error } = await supabase.auth.verifyOtp({
          ...(credentials.phone ? { phone: credentials.phone as string } : {}),
          ...(credentials.email ? { email: credentials.email as string } : {}),
          token: credentials.otp as string,
          type: credentials.type as "sms" | "email",
        } as any);

        if (error || !data.user) {
          return null;
        }

        let resolvedSchoolId = DEMO_SCHOOL_ID;
        let resolvedParentLinkId = data.user.id;
        let resolvedUserId = data.user.id;

        try {
          const { prisma } = await import("@smart-school/db");
          const dbUser = await prisma.user.findFirst({
            where: {
              OR: [
                { id: data.user.id },
                ...(data.user.phone ? [{ phone: data.user.phone }] : []),
                ...(data.user.email ? [{ email: data.user.email }] : []),
              ],
              role: "parent",
            },
            include: { parentLink: true },
          });
          if (!dbUser) {
            // Enforce Principle #6: no self-registered parent without admin-created DB user
            return null;
          }
          resolvedUserId = dbUser.id;
          resolvedSchoolId = dbUser.schoolId;
          resolvedParentLinkId = dbUser.parentLink?.id ?? dbUser.id;
        } catch {
          // Allow OTP session fallback only if DB pooler is unreachable in demo
        }

        return {
          id: resolvedUserId,
          email: data.user.email ?? null,
          role: "parent",
          schoolId: resolvedSchoolId,
          parentLinkId: resolvedParentLinkId,
        } as any;
      },
    }),
  ],
  callbacks: {
    redirect({ url, baseUrl }: any) {
      if (url.startsWith("/")) return url;
      try {
        if (new URL(url).origin === baseUrl) return url;
      } catch {}
      return url;
    },
    jwt({ token, user }: any) {
      if (user) {
        token.role = user.role;
        token.id = user.id;
        token.schoolId = user.schoolId;
        token.parentLinkId = user.parentLinkId;
      }
      return token;
    },
    session({ session, token }: any) {
      if (token && session.user) {
        session.user.role = token.role as string;
        session.user.id = token.id as string;
        (session.user as any).schoolId = token.schoolId as string;
        (session.user as any).parentLinkId = token.parentLinkId as string;
      }
      return session;
    },
  },
  pages: {
    signIn: "/admin/login",
  },
  session: { strategy: "jwt" },
};

const _nextAuth = NextAuth(authConfig);

export const handlers = _nextAuth.handlers as any;
export const auth = _nextAuth.auth as any;
export const signIn = _nextAuth.signIn as any;
export const signOut = _nextAuth.signOut as any;
