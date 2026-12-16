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

export const Route = createFileRoute("/api/bloom-signup")({
  server: {
    handlers: {
      POST: async ({ request }) => {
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
