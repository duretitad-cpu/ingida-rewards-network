import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const signupSchema = z.object({
  name: z.string().trim().min(1).max(100),
  phone: z
    .string()
    .trim()
    .min(7)
    .max(30)
    .regex(/^\+?[0-9 ()-]+$/),
});

async function tokenMatches(expectedToken: string, providedToken: string) {
  const encoder = new TextEncoder();
  const [expectedHash, providedHash] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(expectedToken)),
    crypto.subtle.digest("SHA-256", encoder.encode(providedToken)),
  ]);
  const expectedBytes = new Uint8Array(expectedHash);
  const providedBytes = new Uint8Array(providedHash);
  let mismatch = expectedToken.length ^ providedToken.length;
  for (let i = 0; i < expectedBytes.length; i++) {
    mismatch |= expectedBytes[i]! ^ providedBytes[i]!;
  }
  return mismatch === 0;
}

export const Route = createFileRoute("/api/bloom-signup")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const expectedToken = process.env.BLOOM_CRM_SYNC_TOKEN;
        const authorization = request.headers.get("authorization") ?? "";
        const providedToken = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";

        if (!expectedToken || expectedToken.length < 32) {
          console.error("Bloom CRM sync is not configured");
          return Response.json({ error: "Signup capture is unavailable." }, { status: 503 });
        }

        if (!(await tokenMatches(expectedToken, providedToken))) {
          return Response.json({ error: "Unauthorized." }, { status: 401 });
        }

        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Invalid request." }, { status: 400 });
        }

        const parsed = signupSchema.safeParse(body);
        if (!parsed.success) {
          return Response.json({ error: "Invalid signup details." }, { status: 400 });
        }

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const entry = {
          name: parsed.data.name,
          email: "",
          phone: parsed.data.phone.replace(/[ ()-]/g, ""),
          role: "member" as const,
          source: "bloom",
          wants_alerts: null,
          notes: "",
        };
        const { data: existing, error: lookupError } = await supabaseAdmin
          .from("waitlist_submissions")
          .select("id")
          .eq("source", "bloom")
          .eq("phone", entry.phone)
          .maybeSingle();

        if (lookupError) {
          console.error("Bloom CRM lookup failed", lookupError.code);
          return Response.json({ error: "Signup could not be saved." }, { status: 500 });
        }

        const { error } = existing
          ? await supabaseAdmin.from("waitlist_submissions").update(entry).eq("id", existing.id)
          : await supabaseAdmin.from("waitlist_submissions").insert(entry);

        if (error) {
          console.error("Bloom CRM storage failed", error.code);
          return Response.json({ error: "Signup could not be saved." }, { status: 500 });
        }

        return Response.json({ saved: true });
      },
    },
  },
});
