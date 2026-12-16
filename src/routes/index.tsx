import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  Utensils,
  BedDouble,
  ShoppingBasket,
  Palmtree,
  Ticket,
  Instagram,
  Linkedin,
  Music2,
} from "lucide-react";

import appPhones from "@/assets/ingida-wallet-navy.jpg";
import main3Video from "@/assets/main3-fast.mp4.asset.json";
const membershipLoop = { ...main3Video, url: "/main3-fast.mp4" };
import membershipPoster from "@/assets/membership-poster.jpg.asset.json";
import { IngidaLogo } from "@/components/brand/ingida-logo";
import { StoreMarks } from "@/components/brand/store-marks";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { waitlistSchema } from "@/lib/waitlist-schema";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ingida — Ethiopian Hospitality & Rewards Wallet" },
      { name: "description", content: "Explore Addis Ababa and Ethiopia with ingida’s hospitality rewards network. Discover dining, stays, tourism and local merchants. Join the rewards wallet waitlist and start exploring more of Ethiopia." },
      { property: "og:title", content: "ingida — Ethiopian Hospitality & Rewards Wallet" },
      { property: "og:description", content: "Discover Ethiopia’s cities, dining, stays and local merchants with ingida. A hospitality network and rewards wallet, made in Addis Ababa." },
      { name: "twitter:title", content: "ingida — Ethiopian Hospitality & Rewards Wallet" },
      { name: "twitter:description", content: "Explore Ethiopia’s hospitality, tourism and local merchants. Join ingida’s rewards wallet waitlist." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Lang = "en" | "am";
type Role = "member" | "merchant";

const copy = {
  en: {
    tagline: "Guest",
    heroHeadline: null,
    ctaJoin: "Request Invitation",
    howEyebrow: "Capture this #MyingidaMoment",
    howTitle: "With Every Rewarded Experiance.",
    howLead: "Honoring Ethiopian Hospitality ",
    howBody: "",
    steps: [
      { n: "01", t: "Spend", d: "Verify with Fayda ID and Spend." },
      { n: "02", t: "Earn", d: "ingida Points on Eligible Bills." },
      { n: "03", t: "Redeem", d: "Rewards across ingida's Addis Ababa Partners." },
    ],
    portals: [
      {
        tag: "Rewards App",
        name: "ingida Member",
        desc: "Your Wallet, Your Network, Your Welcome",
        href: "https://reward-rhythm.lovable.app",
      },
      {
        tag: "Loyalty Dashboard",
        name: "ingida Merchant",
        desc: "Honor Your Business.",
        href: "#",
      },
    ],
    networkEyebrow: "The Network",
    networkTitle: "Loyalty-Network Rewards Wallet",
    cats: [
      { icon: Utensils, name: "Dine", note: "Restaurants & Cafés" },
      { icon: BedDouble, name: "Stay", note: "Boutique hotels & lodges" },
      { icon: ShoppingBasket, name: "Shop", note: "Ateliers & concept stores" },
      { icon: Palmtree, name: "Travel", note: "Tours & transport" },
      { icon: Ticket, name: "Access", note: "Private moments & experiences" },
    ],
    waitlistEyebrow: "Early Access",
    waitlistTitle: "Becoming ingida",
    waitlistSub: "",
    namePh: "Full name",
    emailPh: "Email",
    phonePh: "Phone · +251 9XX XXX XXX",
    businessPh: "Name of business",
    alertsQ: "Receive alerts?",
    yes: "Yes",
    no: "No",
    roleMember: "Member",
    roleMerchant: "Merchant",
    submit: "Request invite",
    submitted: "Your request is in. Follow us on our socials for updates as invitations open.",
    footNote: "Made in Addis Ababa",
    footAdmin: "Operators",
  },
  am: {
    tagline: "እንግዳ",
    heroHeadline: null,
    ctaJoin: "ተጋበዙ",
    howEyebrow: "አባልነት",
    howTitle: "ከእለት ወጪ ነጥብ ያግኙ።",
    howLead: "በአዲስ አበባ ይሸለሙ",
    howBody: "የኢትዮጵያ አቀባበል።",
    steps: [
      { n: "01", t: "ይመዝገቡ", d: "በስልክ ቁጥርና ፋይዳ ዲጂታል መታወቂያ አንዴ ይመዝገቡ።" },
      { n: "02", t: "ነጥብ ያግኙ", d: "በአጋር ንግድ ቤቶች ሲገዙ የእንግዳ ዋሌትዎን ይጠቀሙ። ነጥብ ያግኙ።" },
      { n: "03", t: "ተገበዙ", d: "በአንድ አጋር ቦታ ያገኙትን ሽልማት በሚቀበሉ ሌሎች የእንግዳ አጋር ቦታዎችም ይጠቀሙ።" },
    ],
    portals: [
      {
        tag: "ደንበኞች",
        name: "የደንበኞች አፕ",
        desc: "የሚወዷቸው ቦታዎች፣ ሽልማቶችዎ እና ዋሌትዎ — ሁሉም በአንድ ቦታ።",
        href: "https://reward-rhythm.lovable.app",
      },
      {
        tag: "ነጋዴዎች",
        name: "የነጋዴዎች ዳሽቦርድ",
        desc: "ቋሚ ደንበኞችዎን ይለዩ። እንዲመለሱ ምክንያት ይስጧቸው።",
        href: "#",
      },
    ],
    networkEyebrow: "መሐበር",
    networkTitle: "የእንግዳ አጋር ኔትወርክ",
    cats: [
      { icon: Utensils, name: "መአድ", note: "ሬስቶራንቶችና ካፌዎች" },
      { icon: BedDouble, name: "ማረፍያ", note: "ቡቲክ ሆቴሎችና ሎጆች" },
      { icon: ShoppingBasket, name: "ግዢ", note: "አትሌዎችና ኮንሴፕት ሱቆች" },
      { icon: Palmtree, name: "ጉዞ", note: "ጉብኝትና መጓጓዣ" },
      { icon: Ticket, name: "ዕድል", note: "ልዩ ጊዜዎችና ተሞክሮዎች" },
    ],
    waitlistEyebrow: "ቅድመ መዳረሻ",
    waitlistTitle: "የእንግዳ አካል ይሁኑ",
    waitlistSub: "",
    namePh: "ሙሉ ስም",
    emailPh: "ኢሜይል",
    phonePh: "ስልክ ቁጥር · +251 9XX XXX XXX",
    businessPh: "የንግድ ቤቱ ስም",
    alertsQ: "ማሳወቂያ ይቀበሉ?",
    yes: "አዎ",
    no: "አይ",
    roleMember: "ደንበኛ",
    roleMerchant: "ነጋዴ",
    submit: "ተጋበዙ",
    submitted: "ጥያቄዎ ደርሶናል። ግብዣዎች ሲከፈቱ መረጃ ለማግኘት በማኅበራዊ ገጾቻችን ይከተሉን።",
    footNote: "ከአዲስ አበባ የተሠራ",
    footAdmin: "ኦፕሬተሮች",
  },
};

type Copy = typeof copy.en;

function Index() {
  const [lang, setLang] = useState<Lang>("en");
  const [role, setRole] = useState<Role>("member");
  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang === "am" ? "am" : "en";
    document.documentElement.style.setProperty(
      "--font-sans",
      lang === "am"
        ? '"Noto Sans Ethiopic", "DM Sans", system-ui, sans-serif'
        : '"DM Sans", system-ui, sans-serif',
    );
  }, [lang]);

  return (
      <div className="min-h-dvh bg-background text-foreground">
        <Hero t={t} lang={lang} setLang={setLang} />
        <main className="editorial-content">
          <How t={t} />
        </main>
        <div className="membership-mobile-icons"><CategoryIconBar t={t} /></div>
        <Waitlist t={t} role={role} setRole={setRole} />

        <Portals t={t} role={role} />
        <Footer t={t} />
      </div>
  );
}

function Nav({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <header className="language-nav relative z-40 w-full">
      <div className="mx-auto flex max-w-6xl items-center justify-end px-6 py-6 md:px-10 md:py-7">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            type="button"
            onClick={() => setLang("en")}
            className={`h-7 rounded-none px-1 text-[11px] hover:bg-transparent hover:text-gold ${
              lang === "en" ? "border-b border-gold text-gold" : "text-primary-foreground/70"
            }`}
            aria-pressed={lang === "en"}
          >
            EN
          </Button>
          <span className="text-primary-foreground/30" aria-hidden>/</span>
          <Button
            variant="ghost"
            type="button"
            onClick={() => setLang("am")}
            className={`h-7 rounded-none px-1 text-[11px] hover:bg-transparent hover:text-gold ${
              lang === "am" ? "border-b border-gold text-gold" : "text-primary-foreground/70"
            }`}
            aria-pressed={lang === "am"}
          >
            አማርኛ
          </Button>
        </div>
      </div>
    </header>
  );
}

function Hero({ t, lang, setLang }: { t: Copy; lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <section
      id="top"
      className="hospitality-hero relative flex flex-col items-center overflow-hidden bg-navy-deep text-primary-foreground"
    >
      <Nav lang={lang} setLang={setLang} />
      <ImageStrip t={t} />
    </section>
  );
}

function ImageStrip({ t }: { t: Copy }) {
  const showcaseRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const element = showcaseRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setRevealed(true);
        observer.disconnect();
      }
    }, { threshold: 0.18 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={showcaseRef} className={`wallet-feature ${revealed ? "is-revealed" : ""}`} aria-label="ingida rewards app preview">
      <div className="wallet-feature-inner">
        <div className="wallet-feature-copy">
          <h1 aria-label="ingida"><IngidaLogo className="hero-logo" /></h1>
          <div className="wallet-feature-labels">
            {t === copy.en ? <><span>Loyalty Network.</span><span>Rewards Wallet.</span></> : <span>እንግዳ ቆይታ እና ኔትወርክ</span>}
          </div>
          <h2>{t === copy.en ? <>More than a Wallet.<br /><em>A Lifestyle.</em></> : <span className="am-hero-title">እንግዳ ዋሌት</span>}</h2>
          <Network t={t} />
          <div className="hero-cta">
            <Button asChild variant="outline" className="h-11 rounded-none border border-gold bg-transparent px-7 text-xs font-medium uppercase tracking-[0.16em] text-gold transition-all hover:bg-gold hover:text-navy-deep">
              <a href="#waitlist">{t.ctaJoin}</a>
            </Button>
          </div>
        </div>
        <figure className="app-showcase">
          <img src={appPhones} alt="ingida hospitality home screen and rewards wallet on two phones" className="app-showcase-phones" fetchPriority="high" />
        </figure>
      </div>
    </section>
  );
}

function Network({ t }: { t: Copy }) {
  return (
    <section id="network" className="network-ribbon" aria-label={t.networkEyebrow}>
      <ul className="hero-categories">
        {t.cats.map(({ icon: Icon, name }) => (
          <li key={name}>
            <Icon strokeWidth={1.5} aria-hidden="true" />
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function How({ t }: { t: Copy }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Explicitly set the properties browsers require for muted inline autoplay.
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const tryPlay = () => {
      if (!reducedMotion.matches) {
        void video.play().catch(() => {
          // Autoplay can still be blocked by browser or device-level settings.
          // The video remains muted, looped and without visible player controls.
        });
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) section.classList.add("membership-visible");
      },
      { threshold: 0.05 },
    );

    observer.observe(section);
    video.addEventListener("canplay", tryPlay);
    video.addEventListener("loadeddata", tryPlay);
    tryPlay();

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") tryPlay();
      else video.pause();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const onMotionChange = () => {
      if (reducedMotion.matches) video.pause();
      else tryPlay();
    };
    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      observer.disconnect();
      video.removeEventListener("canplay", tryPlay);
      video.removeEventListener("loadeddata", tryPlay);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotion.removeEventListener("change", onMotionChange);
      video.pause();
    };
  }, []);

  return (
    <section ref={sectionRef} id="how" className="membership-section">
      <div className="membership-film" aria-hidden="true">
        <video
          ref={videoRef}
          poster={membershipPoster.url}
          autoPlay
          muted
          loop
          playsInline
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
          preload="auto"
          aria-hidden="true"
        >
          <source src={membershipLoop.url} type="video/mp4" />
        </video>
        <div className="membership-wash" aria-hidden="true" />
      </div>
      <div className="membership-content">
        <div className="membership-lead">
          <p className="eyebrow">{t.howEyebrow}</p>
          <h2>{t.howLead}</h2>
          <p className="membership-subtitle">{t.howTitle}</p>
          <CategoryIconBar t={t} />
        </div>
        <ol className="membership-steps">
          {t.steps.map((step) => (
            <li key={step.n}>
              <span className="membership-number">{step.n}</span>
              <div>
                <h3>{step.t}</h3>
                <p>{step.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function CategoryIconBar({ t }: { t: Copy }) {
  return (
    <div className="category-icon-bar">
      {t.cats.map(({ icon: Icon, name }) => (
        <div key={name} role="img" aria-label={name}>
          <Icon strokeWidth={1.4} aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}

function Portals({ t, role }: { t: Copy; role: Role }) {
  const portal = role === "member" ? t.portals[0] : t.portals[1];
  return (
    <section id="portals" className="bg-background py-10 text-navy-deep md:py-14">
      <div className="mx-auto grid max-w-5xl gap-6 px-5 md:grid-cols-1 md:gap-10 md:px-8">
        <PortalRow p={portal} t={t} />
      </div>
    </section>
  );
}

function PortalRow({ p, t }: { p: Copy["portals"][number]; t: Copy }) {
  const isMemberApp = p.tag === "Rewards App" || p.tag === "ደንበኞች";
  return (
    <div className="portal-row group block pt-5 text-center md:pt-6">
      <div className="flex flex-col items-center gap-1.5">
        <p className="text-[9.5px] font-medium tracking-[0.28em] uppercase text-gold">{p.tag}</p>
        <a href={p.href} target={p.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"><h3 className="font-serif text-[22px] italic leading-tight text-navy-deep md:text-[28px]">
          {(() => {
            const parts = p.name.split(" ");
            const last = parts.pop() ?? "";
            const rest = parts.join(" ");
            return (
              <>
                {rest ? <>{rest} </> : null}
                <span className="text-gold">{last}</span>
              </>
            );
          })()}
        </h3></a>

        <p className="max-w-md text-[12.5px] leading-relaxed text-muted-foreground">
          {p.desc}
        </p>

        {isMemberApp ? (
          <StoreMarks />
        ) : null}
      </div>
    </div>
  );
}

function renderWaitlistTitle(title: string) {
  const tokens = ["ingida", "እንግዳ"];
  for (const tok of tokens) {
    const idx = title.indexOf(tok);
    if (idx !== -1) {
      return (
        <>
          {title.slice(0, idx)}
          <span className="font-serif italic text-gold">{tok}</span>
          {title.slice(idx + tok.length)}
        </>
      );
    }
  }
  return title;
}

function Waitlist({ t, role, setRole }: { t: Copy; role: Role; setRole: (role: Role) => void }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "sending") return;
    const form = new FormData(e.currentTarget);
    const raw = Object.fromEntries(form.entries());
    const result = waitlistSchema.safeParse(raw);
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    setState("sending");
    setError("");
    try {
      const d = result.data;
      const { error: rpcError } = await supabase.rpc("submit_early_access", {
        _name: d.name, _email: d.email, _phone: d.phone, _role: d.role,
        _business_name: d.business_name, _wants_alerts: d.wants_alerts ?? false,
      });
      if (rpcError) throw rpcError;
      setState("done");
    } catch {
      setState("idle");
      setError(t === copy.en ? "Your request could not be saved. Please try again." : "ጥያቄዎ አልተቀመጠም። እንደገና ይሞክሩ።");
    }
  };

  return (
    <section
      id="waitlist"
      className="early-access relative overflow-hidden bg-navy-deep text-primary-foreground"
    >
      <div className="early-access-content reveal-up relative mx-auto flex max-w-2xl flex-col items-center gap-6 px-5 text-center md:px-8">
        <div className="flex flex-col items-center">
          <p className="text-[9.5px] font-medium tracking-[0.3em] uppercase text-gold">
            {t.waitlistEyebrow}
          </p>
          <h2 className="mt-3 font-serif text-[24px] leading-[1.1] md:text-[34px]">
            {role === "member"
              ? (t === copy.en ? <>Your Digital Wallet.<br /><em className="text-gold">Rewarded.</em></> : <>የእርስዎ ዲጂታል ዋሌት።<br /><span className="text-gold">በሽልማት የተገነባ</span></> )
              : renderWaitlistTitle(t.waitlistTitle)}
          </h2>
          {t.waitlistSub ? (
            <p className="mt-3 max-w-md text-[12.5px] leading-relaxed text-primary-foreground/70 md:text-[13.5px]">
              {t.waitlistSub}
            </p>
          ) : null}
        </div>
        <div className="w-full max-w-md">
          {state === "done" ? (
            <div role="status" className="flex min-h-[140px] flex-col items-center justify-center border-t border-primary-foreground/20 pt-4">
              <div className="mb-3 h-px w-8 bg-gold" aria-hidden />
              <p className="font-serif text-lg italic text-gold md:text-xl">{t === copy.en ? "Thank you for your interest." : "ስለፍላጎትዎ እናመሰግናለን።"}</p>
              <p className="mt-2 text-sm text-primary-foreground/80">{t.submitted}</p>
              <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-primary-foreground/70">{t === copy.en ? "Follow us on our socials" : "በማኅበራዊ ገጾቻችን ይከተሉን"}</p>
              <div className="mt-2 flex gap-4 text-sm text-gold">
                <a href="https://www.instagram.com/ingida.bet" target="_blank" rel="noopener noreferrer" aria-label="INGIDA on Instagram (opens in a new tab)" className="underline-offset-4 hover:underline">Instagram</a>
                <a href="https://www.tiktok.com/@ingidabet" target="_blank" rel="noopener noreferrer" aria-label="INGIDA on TikTok (opens in a new tab)" className="underline-offset-4 hover:underline">TikTok</a>
                <a href="https://www.linkedin.com/company/ingida/" target="_blank" rel="noopener noreferrer" aria-label="INGIDA on LinkedIn (opens in a new tab)" className="underline-offset-4 hover:underline">LinkedIn</a>
              </div>
            </div>
          ) : (
           <form onSubmit={onSubmit} className="space-y-3 text-left">
  <div className="hidden" aria-hidden="true">
    <input name="website" tabIndex={-1} autoComplete="off" />
  </div>

  {/* 1. Member / Merchant selector as first item */}
  <div
    className="flex gap-2 pb-2"
    onChangeCapture={(event) => {
      const input = event.target;
      if (input instanceof HTMLInputElement && input.name === "role") {
        setRole(input.value as Role);
      }
    }}
  >
    <RoleChip name="role" value="member" label={t.roleMember} defaultChecked={role === "member"} />
    <RoleChip name="role" value="merchant" label={t.roleMerchant} defaultChecked={role === "merchant"} />
  </div>

  {/* 2. Contact fields */}
  <Field name="name" placeholder={t.namePh} required />
  <Field name="phone" type="tel" placeholder={t.phonePh} required />
  <Field name="email" type="email" placeholder={t.emailPh} required />

  {/* 3. Conditional business name or alerts preference */}
  {role === "merchant" ? (
    <Field name="business_name" placeholder={t.businessPh} required />
  ) : (
    <fieldset className="flex items-center gap-4 border-b border-primary-foreground/30 py-3">
      <legend className="sr-only">{t.alertsQ}</legend>
      <span aria-hidden className="flex-1 text-base text-primary-foreground/70">{t.alertsQ}</span>
      <AlertChip value="yes" label={t.yes} />
      <AlertChip value="no" label={t.no} />
    </fieldset>
  )}

  <div className="flex justify-center pt-2">
    <Button
      type="submit"
      variant="ghost"
      disabled={state === "sending"}
      className="invite-submit group text-gold hover:bg-gold hover:text-navy-deep"
    >
      {state === "sending" ? (t === copy.en ? "Sending…" : "በመላክ ላይ…") : t.submit} <span aria-hidden>→</span>
    </Button>
  </div>
  {error && <p role="alert" className="text-center text-sm text-gold-soft">{error}</p>}
</form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  placeholder,
  type = "text",
  required,
}: {
  name: string;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="sr-only">{placeholder}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        maxLength={name === "email" ? 255 : name === "phone" ? 30 : 100}
        autoComplete={name === "name" ? "name" : name === "email" ? "email" : name === "phone" ? "tel" : "organization"}
        className="w-full border-b border-primary-foreground/30 bg-transparent py-3 text-base text-primary-foreground placeholder:text-primary-foreground/70 outline-none transition-colors focus:border-gold"
      />
    </label>
  );
}

function AlertChip({ value, label }: { value: string; label: string }) {
  return (
    <label className="cursor-pointer">
      <input type="radio" name="alerts" value={value} className="peer sr-only" />
      <span className="block border-b border-transparent px-2 py-1 text-xs text-primary-foreground/80 peer-checked:border-gold peer-checked:text-gold peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold">
        {label}
      </span>
    </label>
  );
}

function RoleChip({
  name,
  value,
  label,
  defaultChecked,
}: {
  name: string;
  value: string;
  label: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex-1 cursor-pointer">
      <input type="radio" name={name} value={value} defaultChecked={defaultChecked} className="peer sr-only" />
      <span className="block border-b border-primary-foreground/30 px-1 py-3 text-center text-xs text-primary-foreground/80 peer-checked:border-gold peer-checked:text-gold peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold">
        {label}
      </span>
    </label>
  );
}

function Footer({ t }: { t: Copy }) {
  const year = useMemo(() => new Date().getFullYear(), []);
  return (
    <footer className="border-t border-border/60 bg-background py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-5 text-center md:px-8">
        <div className="flex items-center justify-center gap-4">
          <a href="https://www.instagram.com/ingida.bet?utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted-foreground transition-colors hover:text-gold">
            <Instagram className="h-4 w-4" strokeWidth={1.5} />
          </a>
          <a href="https://www.tiktok.com/@ingidabet?_r=1&_t=ZS-9BN5QCSMkBY" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="text-muted-foreground transition-colors hover:text-gold">
            <Music2 className="h-4 w-4" strokeWidth={1.5} />
          </a>
          <a href="https://www.linkedin.com/company/ingida/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground transition-colors hover:text-gold">
            <Linkedin className="h-4 w-4" strokeWidth={1.5} />
          </a>
        </div>
        <div className="flex w-full flex-col items-center justify-center gap-3 border-t border-border/60 pt-4 text-[9.5px] tracking-[0.22em] uppercase text-muted-foreground">
          <p>© {year} · {t.footNote}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <a href="mailto:home@ingida.com" className="hover:text-foreground">home@ingida.com</a>
            <span aria-hidden className="opacity-40">·</span>
            <Link to="/terms" className="hover:text-foreground">{t === copy.en ? "Terms of Use" : "የአጠቃቀም ውሎች"}</Link>
            <span aria-hidden className="opacity-40">·</span>
            <Link to="/privacy" className="hover:text-foreground">{t === copy.en ? "Privacy Policy" : "የግላዊነት ፖሊሲ"}</Link>
            <span aria-hidden className="opacity-40">·</span>
            <Link to="/cookies" className="hover:text-foreground">{t === copy.en ? "Cookies" : "ኩኪዎች"}</Link>
            <span aria-hidden className="opacity-40">·</span>
            <a href="https://bloom.ingida.com" className="hover:text-foreground">Bloom</a>
            <span aria-hidden className="opacity-40">·</span>
            <Link to="/quest" search={{ lang: t === copy.en ? "en" : "am" }} className="hover:text-foreground">{t === copy.en ? "Unfold Your Welcome" : "እንኳን ደህና መጡ"}</Link>
            <span aria-hidden className="opacity-40">·</span>
            <Link to="/operators" className="hover:text-foreground">{t.footAdmin}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
