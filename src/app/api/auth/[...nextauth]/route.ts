import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { publicDemoMode } from "@/lib/liveAudits";

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async redirect({ baseUrl }) {
      return `${baseUrl}/dashboard`;
    },
  },
});

type RouteHandler = (req: Request, ctx: { params: Promise<{ nextauth: string[] }> }) => Promise<Response>;

// Google sign-in is closed while the site runs as a public demo.
const guarded: RouteHandler = async (req, ctx) => {
  if (publicDemoMode()) {
    return Response.json({ error: "Not available on the public demo." }, { status: 404 });
  }
  return (handler as unknown as RouteHandler)(req, ctx);
};

export { guarded as GET, guarded as POST };
