import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { QRCodeSVG } from "qrcode.react";
import { SocialLinks } from "@/components/brand/social-links";
import socks from "@/assets/ingida-socks.png.asset.json";

export type MerchResult = { code: string | null; item: string | null; already: boolean; pending?: boolean; description?: string | null; image?: string | null };

export function Reward({ result }: { result: MerchResult }) {
  // Merch Drop always reflects the live inventory Quest prize.
  const [drop, setDrop] = useState<{ item: string; description: string; image: string } | null>(null);
  useEffect(() => {
    supabase.rpc("quest_prize_preview").then(({ data }) => {
      const row = Array.isArray(data) ? data[0] : data;
      if (row) setDrop({ item: row.item, description: row.description, image: row.image });
    });
  }, []);
  const item = result.item || drop?.item || "INGIDA Merch";
  const description = result.description || drop?.description || "";
  const image = result.image || drop?.image || socks.url;

  return (
    <section className="flex flex-1 flex-col gap-5 py-7 text-center animate-in fade-in duration-300">
      <div>
        <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Your INGIDA Moment</p>
        <h2 className="mt-2 font-serif text-4xl font-normal text-primary">Capture this #ingidaMoment</h2>
        <p className="mt-1 text-sm text-muted-foreground">{result.pending ? "We're checking your reward inventory…" : result.code ? `Your ${item}. Your welcome.` : "You're on the list — today's drop is all claimed."}</p>
      </div>
      {result.code ? (
        <div className="flex flex-col items-center gap-2 border-y border-border py-5" aria-label="Redemption code">
          <div className="bg-background p-1 text-primary">
            <QRCodeSVG value={result.code} size={160} fgColor="currentColor" bgColor="var(--background)" level="M" title="Redemption QR code — show this to an INGIDA host" />
          </div>
          <p className="break-all font-mono text-xl font-bold text-primary">{result.code}</p>
          <p className="text-[10px] text-muted-foreground">Show this QR or code to an INGIDA host to collect{result.item ? ` your ${result.item}` : ""}.</p>
        </div>
      ) : (
        <div className="border-y border-border py-5" role="status" aria-live="polite">
          <p className="font-semibold text-primary">{result.pending ? "Your redemption code is being prepared." : "No redemption code is available right now."}</p>
          <p className="mt-1 text-sm text-muted-foreground">{result.pending ? "Keep this page open while we check the reward inventory." : "Today's codes may be fully claimed. Please check with an INGIDA host."}</p>
        </div>
      )}
      <div className="merch-stage flex items-center gap-4 p-4 text-left">
        <img src={image} alt={item} className="h-28 w-28 shrink-0 object-contain" />
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Merch Drop</p>
          <p className="mt-1 font-serif text-xl font-normal text-primary">{item}</p>
          {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
          <p className="mt-1 break-all text-sm font-bold text-primary">#MyingidaMoment</p>
          <p className="mt-1 text-xs text-muted-foreground">{result.code ? "Show your code to an INGIDA host." : "Watch for the next drop."}</p>
        </div>
      </div>
      <div className="border-t border-border pt-5">
        <SocialLinks />
      </div>
    </section>
  );
}
