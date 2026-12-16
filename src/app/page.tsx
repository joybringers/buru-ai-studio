"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import { CREDIT_PACKS, MODELS, creditsToGBP } from "@/config";
import RefCapture from "@/components/RefCapture";
import BuruLogo from "@/components/BuruLogo";
import LazyVideo from "@/components/LazyVideo";
import { useSignInModal } from "@/context/SignInModalContext";
import { useSession } from "next-auth/react";
import { REEL_ITEMS, reelCardWidth, type ReelCategory } from "@/data/reel-items";

const MODES = [
  { id: "film",  label: "Film",  href: "/projects" },
  { id: "image", label: "Image", href: "/create/image" },
  { id: "video", label: "Video", href: "/studio" },
  { id: "audio", label: "Audio", href: "/studio?model=stable-audio" },
] as const;

type ModeId = (typeof MODES)[number]["id"];

const SUGGESTIONS = [
  "A short film about a Lagos street musician who finds a mysterious record",
  "Cinematic brand film for a luxury perfume — golden hour, slow motion",
  "Documentary intro: deep-sea creatures, 60 seconds, narrated",
];


const FEATURE_TABS = [
  {
    id: "film",
    label: "Film",
    accent: "#6A4CFF",
    accentBg: "rgba(106,76,255,.12)",
    headline: "From idea to screen, end to end",
    sub: "AI writes your script, plans every shot, and exports a shareable client review link — all in one project.",
    cards: [
      { icon: "AI", title: "AI Script Writer",  desc: "One idea becomes a full shooting script in seconds." },
      { icon: "SB", title: "Shot Storyboard",   desc: "Auto-generate visual boards from your scenes." },
      { icon: "FB", title: "Film Bible",         desc: "Characters, world, tone — all organized in one place." },
      { icon: "CR", title: "Client Review",      desc: "Share a secure review link. No account needed for clients." },
    ],
    cta: { label: "Start a film", href: "/projects" },
  },
  {
    id: "video",
    label: "Video",
    accent: "#2F6BFF",
    accentBg: "rgba(47,107,255,.12)",
    headline: "Cinematic video in seconds",
    sub: "Text to video, image to video, 10-second pro clips — all powered by Kling Pro 2.0.",
    cards: [
      { icon: "T2", title: "Text to Video",   desc: "Describe a scene. Get a 5-second cinematic clip." },
      { icon: "I2", title: "Image to Video", desc: "Animate any photo into a smooth, motion clip." },
      { icon: "10", title: "10s Pro Video",  desc: "Longer, higher-quality video with Kling Pro." },
      { icon: "CC", title: "Camera Control", desc: "Zoom, pan, dolly — direct the virtual camera." },
    ],
    cta: { label: "Generate video", href: "/studio" },
  },
  {
    id: "image",
    label: "Image",
    accent: "#2BE4FF",
    accentBg: "rgba(43,228,255,.10)",
    headline: "Studio-quality images, any style",
    sub: "FLUX 1.1 Pro, Ideogram, and more. From 3-credit quick drafts to 4K ultra-resolution.",
    cards: [
      { icon: "FX", title: "FLUX 1.1 Pro",          desc: "Best-in-class photorealism and artistic detail." },
      { icon: "ID", title: "Ideogram v2",             desc: "AI that actually gets text and typography right." },
      { icon: "4x", title: "4x Upscale",             desc: "Sharpen and enlarge any image to print quality." },
      { icon: "BG", title: "Remove Background",      desc: "One click — perfect transparent cutout every time." },
    ],
    cta: { label: "Create image", href: "/create/image" },
  },
  {
    id: "audio",
    label: "Audio",
    accent: "#A88FFF",
    accentBg: "rgba(168,143,255,.12)",
    headline: "Voice, music, sound — all AI",
    sub: "Voiceovers, cloned voices, lip sync, and original scores. Everything your film's soundtrack needs.",
    cards: [
      { icon: "VO", title: "AI Voiceover",  desc: "50+ voices. Paste your script, get the read." },
      { icon: "VC", title: "Voice Clone",   desc: "Clone any voice from a 10-second sample." },
      { icon: "LS", title: "Lip Sync",      desc: "Match any audio track to a talking-head video." },
      { icon: "MU", title: "AI Music",      desc: "30-second original scores from a text description." },
    ],
    cta: { label: "Make audio", href: "/tools/voiceover" },
  },
  {
    id: "tools",
    label: "Tools",
    accent: "#7B84B5",
    accentBg: "rgba(123,132,181,.12)",
    headline: "Transform anything you've already made",
    sub: "Edit, relight, inpaint, face swap — powerful post-production tools, AI-accelerated.",
    cards: [
      { icon: "RL", title: "AI Relight",  desc: "Change the lighting of any photo in one prompt." },
      { icon: "FS", title: "Face Swap",   desc: "Swap faces between images or video frames." },
      { icon: "IP", title: "Inpaint",     desc: "Edit any region of an image with a mask + prompt." },
      { icon: "VE", title: "Video Edit",  desc: "Restyle footage with AI prompts and effects." },
    ],
    cta: { label: "Explore tools", href: "/tools/relight" },
  },
] as const;

const FAQ_COLORS = ["#A88FFF", "#2BE4FF", "#7FFF6B", "#FFD447", "#FF9BFF", "#FF7B6B"];

const TESTIMONIALS = [
  {
    quote: "I built a 3-minute short film from scratch — script, storyboard, visuals, voiceover — in one weekend. BuruStudio is the first tool that actually closes the gap between idea and finished film.",
    name: "Tariq B.",
    role: "Independent Filmmaker",
    location: "Lagos",
    initials: "TB",
    color: "#A88FFF",
  },
  {
    quote: "Our agency generates client concept videos in hours, not weeks. The quality is production-ready. We've cut pre-production costs by over 60%.",
    name: "Sofia M.",
    role: "Creative Director",
    location: "London",
    initials: "SM",
    color: "#2BE4FF",
  },
  {
    quote: "The lip sync and AI music tools are something else. I launched a full music video campaign with zero production budget and thousands of views on day one.",
    name: "Amara J.",
    role: "Music Artist & Creator",
    location: "Accra",
    initials: "AJ",
    color: "#7FFF6B",
  },
  {
    quote: "BuruStudio is the first AI tool that makes our brand actually look premium. The relight and face swap tools are now part of every campaign we deliver.",
    name: "Daniel K.",
    role: "Head of Marketing",
    location: "Dubai",
    initials: "DK",
    color: "#FFD447",
  },
  {
    quote: "The Kokoro voice is indistinguishable from a studio narrator. I replaced my entire audio production pipeline and my listeners haven't noticed the difference.",
    name: "Priya S.",
    role: "Podcast Creator",
    location: "Manchester",
    initials: "PS",
    color: "#FF9BFF",
  },
  {
    quote: "4x upscale and background removal are in every client delivery now. Fast, precise, professional. It has completely changed how I handle post-production.",
    name: "Chris A.",
    role: "Commercial Photographer",
    location: "Toronto",
    initials: "CA",
    color: "#FF7B6B",
  },
];

const FAQ_ITEMS = [
  {
    q: "How does the credit system work?",
    a: "Every generation costs credits based on the model and output type. A quick draft image is 3 credits, a pro image up to 25, a 5-second video 60–150. Credits never expire and stack with every purchase.",
  },
  {
    q: "Can I use BuruStudio for commercial projects?",
    a: "Yes. Maker pack and above include commercial rights. Film Pack covers unlimited projects. Free trial is personal use only. Full details on the Pricing page.",
  },
  {
    q: "What is the Film workflow?",
    a: "Film guides you from idea to screen: AI Script Writer → Shot Storyboard → Film Bible → Render via Studio → Client Review link. Everything lives in one project, organized by scene.",
  },
  {
    q: "Which AI models are available?",
    a: "FLUX Schnell, FLUX Dev, FLUX 1.1 Pro, Ideogram v2, Kling v1.6, Kling Pro 2.0, Kling Animate, MiniMax T2V, Stable Audio — plus voice, lip sync, face swap, relight, and more tools.",
  },
  {
    q: "Is there a subscription or monthly fee?",
    a: "No. BuruStudio is fully pay-as-you-go. Buy credits once, use them whenever you like. No auto-renewal, no monthly commitments, no surprises.",
  },
  {
    q: "Can I pay in Nigerian Naira?",
    a: "Yes — select Paystack at checkout to pay in NGN with any Nigerian debit or credit card. Credits are added to your account instantly after payment.",
  },
  {
    q: "How do I sign in?",
    a: "We use passwordless sign-in — enter your email and we send you a magic link. No password to remember, no data to leak. Works in any browser, on any device.",
  },
  {
    q: "What file formats can I download?",
    a: "Videos export as MP4, images as JPG or PNG (with optional transparent background), and audio as MP3. All files are yours to use immediately — no watermark on paid plans.",
  },
  {
    q: "How long does generation take?",
    a: "Image generation is typically 5–20 seconds. Standard video (5s) takes 20–60 seconds. Pro video (10s) up to 2 minutes. Voice and audio are usually under 10 seconds.",
  },
  {
    q: "What if a generation fails?",
    a: "If a generation fails or produces an error, your credits are automatically refunded in full. You will never be charged for a failed output.",
  },
  {
    q: "Can I use my own images or footage as input?",
    a: "Yes. Image-to-Video, Inpaint, Remove Background, Relight, Upscale, and Face Swap all accept your own uploaded images. Lip Sync accepts any video file you provide.",
  },
  {
    q: "Is there an API for developers?",
    a: "An API is on the roadmap. If you need programmatic access for your studio or workflow, contact us and we can discuss early access options.",
  },
];


const BRAND_NAMES = [
  "Ogilvy", "Disney", "L'Oreal", "Dentsu", "Publicis", "Wieden+Kennedy",
  "Universal", "McCann", "Grey", "Sony", "Leo Burnett", "A24",
  "TBWA", "Unilever", "Samsung", "BBDO",
];

const MARQUEE_ROW_1 = [
  "Kling Pro 2.0", "FLUX 1.1 Pro", "Ideogram 2.0", "Stable Video",
  "Kokoro TTS", "Stable Audio", "Face Swap Pro", "4× AI Upscale",
  "Lip Sync AI", "Background Remove", "AI Relight", "Kling Standard",
];
const MARQUEE_ROW_2 = [
  "AI Director", "Story Bible", "Continuity Check", "Script Writer",
  "Shot Manager", "Storyboard AI", "Export Review", "Scene Planner",
  "Voice Clone", "Cinematic Grade", "AI Narration", "Film Export",
];

const TAB_CARD_PREVIEWS: Record<string, string[]> = {
  film:  ["/previews/v2.mp4",           "/previews/buruaivid2.mp4",      "/previews/buru22.mp4",          "/previews/890.mp4"],
  video: ["/previews/buruai2.mp4",      "/previews/v4.mp4",               "/previews/907.mp4",             "/previews/986.mp4"],
  image: ["/previews/2e.jpg",           "/previews/4e.jpg",               "/previews/3e.jpg",              "/previews/buruai4.mp4"],
  audio: ["/previews/buruai1.mp4",      "/previews/buruaivid3.mp4",       "/previews/horo.mp4",            "/previews/buruiaw.mp4"],
  tools: ["/previews/cinematic-scene.mp4", "/previews/burtu.mp4",         "/previews/buru2.mp4",           "/previews/87.mp4"],
};

const MODEL_PREVIEWS: Record<string, string> = {
  "minimax-video":   "/previews/buru2.mp4",
  "kling-t2v":       "/previews/cinematic-scene.mp4",
  "kling-t2v-pro":   "/previews/buruai2.mp4",
  "flux-schnell":    "/previews/4e.jpg",
  "flux-dev":        "/previews/3e.jpg",
  "flux-pro":        "/previews/2e.jpg",
  "nano-banana-pro": "/previews/buruai4.mp4",
};


function MarqueeStrip({ items, direction }: { items: string[]; direction: "left" | "right" }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden">
      <div
        className="flex gap-3 w-max"
        style={{
          animation: `marquee-${direction} ${direction === "left" ? 32 : 38}s linear infinite`,
          willChange: "transform",
        }}
      >
        {doubled.map((name, i) => (
          <span
            key={i}
            className="shrink-0 px-4 py-1.5 rounded-pill text-xs font-semibold text-mist whitespace-nowrap"
            style={{
              background: "rgba(106,76,255,.10)",
              border: "1px solid rgba(106,76,255,.18)",
            }}
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}


export default function Home() {
  const router = useRouter();
  const { data: session } = useSession();
  const { open: openSignIn } = useSignInModal();
  const [mode, setMode] = useState<ModeId>("film");
  const [prompt, setPrompt] = useState("");
  const [featureTab, setFeatureTab] = useState<string>("film");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [reelCat, setReelCat] = useState<ReelCategory | "All">("All");

  const submit = () => {
    const m = MODES.find((x) => x.id === mode);
    if (!m) return;
    if (!session?.user?.id) { openSignIn(); return; }
    const href =
      prompt && mode !== "film"
        ? `${m.href}${m.href.includes("?") ? "&" : "?"}prompt=${encodeURIComponent(prompt)}`
        : m.href;
    router.push(href);
  };

  const VIDEO_MODELS = MODELS.filter((m) => m.type === "video" && !m.inputType);
  const IMAGE_MODELS = MODELS.filter((m) => m.type === "image");

  return (
    <div className="pb-24 bg-night min-h-screen">
      <Suspense fallback={null}><RefCapture /></Suspense>

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="breakout -mt-8 relative flex flex-col items-center justify-center min-h-screen px-4 overflow-hidden bg-night">

        {/* Animated floating blobs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div style={{
            position: "absolute", top: "12%", left: "8%",
            width: 380, height: 380, borderRadius: "50%",
            background: "rgba(106,76,255,.13)", filter: "blur(90px)",
            animation: "float-blob 9s ease-in-out infinite",
          }} />
          <div style={{
            position: "absolute", top: "25%", right: "6%",
            width: 300, height: 300, borderRadius: "50%",
            background: "rgba(47,107,255,.10)", filter: "blur(80px)",
            animation: "float-blob 12s ease-in-out infinite reverse",
          }} />
          <div style={{
            position: "absolute", bottom: "18%", left: "28%",
            width: 240, height: 240, borderRadius: "50%",
            background: "rgba(43,228,255,.06)", filter: "blur(70px)",
            animation: "float-blob 15s ease-in-out infinite",
            animationDelay: "3s",
          }} />
        </div>

        {/* Volt-wash radial glow at top */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(100% 90% at 50% 0%, rgba(106,76,255,.5) 0%, rgba(106,76,255,0) 68%)" }}
        />
        {/* Arc accent bottom-right */}
        <div
          className="pointer-events-none absolute bottom-0 right-0 w-96 h-96 opacity-15"
          style={{ background: "radial-gradient(circle at 100% 100%, #2F6BFF 0%, transparent 60%)" }}
        />

        <div className="relative z-10 w-full max-w-2xl mx-auto text-center space-y-6">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase px-5 py-2 rounded-pill text-mist"
            style={{ border: "1px solid rgba(106,76,255,.35)", background: "rgba(106,76,255,.08)", backdropFilter: "blur(8px)" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-volt inline-block"
              style={{ boxShadow: "0 0 8px #6A4CFF" }} />
            AI Film &amp; Media Studio
          </div>

          {/* Headline */}
          <h1 className="font-display font-bold text-white-hot leading-tight tracking-tight"
            style={{ fontSize: "clamp(2.8rem, 7vw, 4.8rem)", lineHeight: 1.1 }}>
            Make anything.{" "}
            <span style={{
              background: "linear-gradient(100deg, #6A4CFF, #2F6BFF 55%, #A88FFF)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              AI-powered.
            </span>
          </h1>

          <p className="text-mist text-lg max-w-md mx-auto leading-relaxed">
            Films. Images. Videos. Voice. One platform, pay per creation.
          </p>

          {/* Mode tabs */}
          <div className="v-tabs !inline-flex">
            {MODES.map((m) => (
              <button key={m.id} role="tab" className="v-tab"
                aria-selected={mode === m.id} onClick={() => setMode(m.id)}>
                {m.label}
              </button>
            ))}
          </div>

          {/* Glowing prompt bar */}
          <div className="v-prompt text-left">
            <textarea
              rows={2}
              className="w-full bg-transparent border-0 outline-none resize-none text-white-hot placeholder:text-edge text-sm leading-relaxed"
              placeholder={
                mode === "film"  ? "Describe your film idea — genre, story, mood..." :
                mode === "image" ? "Describe the image you want to create..." :
                mode === "video" ? "What do you want to animate or generate as video?" :
                                   "Describe the audio or voiceover you need..."
              }
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); } }}
            />
            <div className="flex items-center justify-between mt-3">
              <span className="text-xs text-edge">
                {mode === "film" ? "Start a guided film workflow →" : "Shift+Enter for new line"}
              </span>
              <button className="v-btn v-btn-primary" onClick={submit} style={{ minWidth: 120 }}>
                {mode === "film" ? "Start film →" : "Generate →"}
              </button>
            </div>
          </div>

          {/* Suggestion chips */}
          <div className="flex flex-wrap gap-2 justify-center">
            {SUGGESTIONS.map((s) => (
              <button key={s} className="v-chip text-left cursor-pointer"
                style={{ fontSize: 11, maxWidth: 220, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
                onClick={() => { setPrompt(s); setMode("film"); }}>
                {s}
              </button>
            ))}
          </div>

          <p className="text-xs text-edge tracking-widest uppercase">
            50 free credits on sign up · No credit card needed
          </p>
        </div>

        {/* Hero reel strip — peeks above the bottom fade */}
        <div className="absolute bottom-24 left-0 right-0 overflow-hidden pointer-events-none" style={{ maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)" }}>
          <div className="flex gap-3 w-max" style={{ animation: "marquee-left 40s linear infinite" }}>
            {[...REEL_ITEMS, ...REEL_ITEMS].map((item, i) => (
              <div key={i} className="relative shrink-0 rounded-lg overflow-hidden"
                style={{ width: 160, height: 100, background: item.bg, opacity: 0.65 }}>
                {item.src.match(/\.(mp4|webm|mov)$/i) ? (
                  <LazyVideo src={item.src} autoPlay muted loop playsInline
                    className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.src} alt={item.label}
                    className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                )}
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(9,11,26,.55), transparent)" }} />
                <p className="absolute bottom-1.5 left-2 right-2 text-white text-[9px] font-medium truncate">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
          style={{ background: "linear-gradient(to top, #090B1A, transparent)" }} />

        {/* ── FLOATING SIDE CARDS (xl+ only) ──────────────────────────── */}
        {[
          { side: "left",  indices: [1,3,8,11,15,23],  dir: "up",   dur: 32, pos: "left-3 2xl:left-8"  },
          { side: "right", indices: [9,4,13,17,21,19], dir: "down", dur: 26, pos: "right-3 2xl:right-8" },
        ].map(({ side, indices, dir, dur, pos }) => (
          <div key={side}
            className={`hidden xl:block absolute ${pos} top-0 bottom-0 overflow-hidden pointer-events-none z-0`}
            style={{ width: 210, maskImage: "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)" }}>
            <div style={{ animation: `hero-scroll-${dir} ${dur}s linear infinite` }}>
              {[...indices, ...indices].map((idx, i) => {
                const item = REEL_ITEMS[idx];
                const isVid = /\.(mp4|webm|mov)$/i.test(item.src);
                return (
                  <div key={i} className="rounded-2xl overflow-hidden relative mb-3"
                    style={{ aspectRatio: "4/3", background: item.bg }}>
                    {isVid ? (
                      <LazyVideo src={item.src} autoPlay muted loop playsInline
                        className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={item.src} alt={item.label}
                        className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                    )}
                    <div className="absolute inset-0"
                      style={{ background: "linear-gradient(to top, rgba(0,0,0,.6) 0%, transparent 55%)" }} />
                    <p className="absolute bottom-2 left-2.5 right-2.5 text-white text-[9px] font-semibold truncate">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      {/* ── VIDEO REEL ─────────────────────────────────────────────────── */}
      <div className="breakout py-10" style={{ background: "#090B1A", borderTop: "1px solid #1E2140" }}>
        {/* Header + category tabs */}
        <div className="max-w-7xl mx-auto px-6 mb-6 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="shrink-0">
            <p className="text-xs font-bold tracking-[0.18em] text-edge uppercase">Made with BuruStudio</p>
            <p className="text-mist text-sm mt-0.5">Real AI-generated content — click any card to try that style</p>
          </div>
          <div className="sm:ml-auto flex flex-wrap gap-1.5">
            {(["All", "Film", "Portrait", "Product", "Creative", "Image"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setReelCat(cat)}
                className="px-3 py-1 rounded-full text-xs font-semibold transition-all"
                style={reelCat === cat ? {
                  background: "linear-gradient(100deg, #6A4CFF, #2F6BFF)",
                  color: "#fff",
                } : {
                  background: "rgba(106,76,255,.08)",
                  border: "1px solid rgba(106,76,255,.2)",
                  color: "#4A5280",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Cards — horizontal scroll, aspect-aware widths */}
        <div
          className="flex gap-4 overflow-x-auto px-6"
          style={{ scrollbarWidth: "none" }}
        >
          {REEL_ITEMS
            .filter((item) => reelCat === "All" || item.category === reelCat)
            .map((item, i) => {
              const h = 280;
              const w = reelCardWidth(item.aspect, h);
              return (
                <div
                  key={i}
                  className="relative shrink-0 rounded-2xl overflow-hidden group cursor-pointer"
                  style={{ width: w, height: h, background: item.bg }}
                  onClick={() => router.push(`/studio?prompt=${encodeURIComponent(item.prompt)}`)}
                >
                  {item.src.match(/\.(mp4|webm|mov)$/i) ? (
                    <LazyVideo src={item.src} autoPlay muted loop playsInline
                      className="absolute inset-0 w-full h-full object-cover" />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.src} alt={item.label}
                      className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                  )}
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,.8) 0%, transparent 50%)" }} />
                  {/* Category chip */}
                  <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
                    style={{ background: "rgba(106,76,255,.75)", color: "#fff", backdropFilter: "blur(4px)" }}>
                    {item.category}
                  </div>
                  {/* Recording dot */}
                  <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-red-500"
                    style={{ animation: "v-blink 1.8s step-start infinite", animationDelay: `${(i % 5) * 0.4}s` }} />
                  {/* Bottom label */}
                  <div className="absolute bottom-0 left-0 right-0 px-4 py-3">
                    <p className="text-white text-sm font-semibold leading-tight truncate">{item.label}</p>
                    <p className="text-xs leading-tight mt-0.5" style={{ color: "rgba(255,255,255,0.5)" }}>{item.model}</p>
                  </div>
                  {/* Try style button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="px-4 py-2 rounded-full text-xs font-bold text-white"
                      style={{ background: "rgba(106,76,255,.85)", backdropFilter: "blur(6px)" }}>
                      Try this style →
                    </span>
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* ── SOCIAL PROOF STRIP ─────────────────────────────────────────── */}
      <div className="breakout py-10 px-6" style={{ borderTop: "1px solid #1E2140", background: "#090B1A" }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { stat: "10+",    label: "AI models in one place" },
            { stat: "4",      label: "Creative formats" },
            { stat: "£0",     label: "No subscription needed" },
            { stat: "∞",      label: "Credits never expire" },
          ].map(({ stat, label }) => (
            <div key={label} className="text-center space-y-2">
              <p className="font-bold leading-none"
                style={{
                  fontFamily: "var(--font-poppins)",
                  fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
                  background: "linear-gradient(135deg, #fff 0%, #A88FFF 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>{stat}</p>
              <p className="text-sm font-medium" style={{ color: "#6B7399" }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── BRAND STRIP ────────────────────────────────────────────────── */}
      <div className="breakout py-10 overflow-hidden"
        style={{ background: "#060810", borderTop: "1px solid #1E2140" }}>
        <p className="text-center font-bold tracking-[0.18em] uppercase mb-10"
          style={{
            fontSize: "clamp(1rem, 2vw, 1.4rem)",
            background: "linear-gradient(90deg, #A88FFF 0%, #2BE4FF 50%, #7FFF6B 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            letterSpacing: "0.18em",
          }}>
          Loved by 10M+ creators, brands, and studios worldwide
        </p>
        <div className="relative overflow-hidden"
          style={{ maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
                   WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)" }}>
          <div className="flex items-center w-max"
            style={{ gap: "clamp(2.5rem, 5vw, 4.5rem)", animation: "marquee-left 30s linear infinite", willChange: "transform" }}>
            {[...BRAND_NAMES, ...BRAND_NAMES].map((name, i) => (
              <span key={i} className="shrink-0 font-display font-bold whitespace-nowrap select-none"
                style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.4rem)", color: "rgba(255,255,255,0.40)", letterSpacing: "-0.025em" }}>
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── MODEL MARQUEE ──────────────────────────────────────────────── */}
      <div className="breakout py-5 overflow-hidden"
        style={{ background: "#0D0F20", borderTop: "1px solid #1E2140", borderBottom: "1px solid #1E2140" }}>
        <div className="space-y-3">
          <MarqueeStrip items={MARQUEE_ROW_1} direction="left" />
          <MarqueeStrip items={MARQUEE_ROW_2} direction="right" />
        </div>
      </div>

      {/* ── SHOWCASE GRID ──────────────────────────────────────────────── */}
      <section className="pt-20 pb-10">
        <div className="text-center mb-10 px-4">
          <p className="text-xs font-bold tracking-[0.18em] text-edge uppercase mb-3">Showcase</p>
          <h2 className="font-display font-bold text-white-hot tracking-tight"
            style={{ fontSize: "clamp(1.6rem, 4vw, 2.2rem)" }}>
            See what creators make
          </h2>
        </div>

        <div>
          {/* Grid — 2 cols mobile, 3 cols tablet, 4 cols desktop */}
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2 px-2" style={{ alignItems: "start" }}>
            {REEL_ITEMS.map((item, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden relative group cursor-pointer"
                style={{
                  aspectRatio: "16 / 9",
                  background: item.bg,
                }}
                onClick={() => router.push(`/studio?prompt=${encodeURIComponent(item.prompt)}`)}
              >
                {item.src.match(/\.(mp4|webm|mov)$/i) ? (
                  <LazyVideo
                    src={item.src}
                    autoPlay muted loop playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.src}
                    alt={item.label}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
                {/* Gradient scrim */}
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,.75) 0%, transparent 50%)" }} />
                {/* Category chip */}
                <div className="absolute top-2 left-2 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                  style={{ background: "rgba(106,76,255,.75)", color: "#fff", backdropFilter: "blur(4px)" }}>
                  {item.category}
                </div>
                {/* Recording dot */}
                <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-red-500"
                  style={{ animation: "v-blink 1.8s step-start infinite", animationDelay: `${(i % 5) * 0.4}s` }} />
                {/* Label */}
                <div className="absolute bottom-0 left-0 right-0 px-3 py-2">
                  <p className="text-white text-xs font-semibold leading-tight truncate">{item.label}</p>
                  <p className="text-[10px] leading-tight" style={{ color: "rgba(255,255,255,.45)" }}>{item.model}</p>
                </div>
                {/* Hover CTA */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="px-3 py-1.5 rounded-full text-xs font-bold text-white"
                    style={{ background: "rgba(106,76,255,.85)", backdropFilter: "blur(6px)" }}>
                    Try this style →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURE TABS ───────────────────────────────────────────────── */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-bold tracking-[0.18em] text-edge uppercase mb-3">What you can make</p>
            <h2 className="font-display font-bold text-white-hot tracking-tight"
              style={{ fontSize: "clamp(1.6rem, 4vw, 2.2rem)" }}>
              One platform for every format
            </h2>
          </div>

          {/* Tab row */}
          <div className="flex gap-1 p-1 rounded-xl mb-8 overflow-x-auto"
            style={{ background: "#0D0F20", border: "1px solid #1E2140" }}>
            {FEATURE_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFeatureTab(tab.id)}
                className="flex-1 min-w-[72px] py-2 px-3 rounded-lg text-xs font-semibold whitespace-nowrap transition-all"
                style={featureTab === tab.id ? {
                  background: tab.accentBg,
                  color: tab.accent,
                  border: `1px solid ${tab.accent}44`,
                } : {
                  color: "#4A5280",
                  border: "1px solid transparent",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content — conditional render so inactive tab videos never load */}
          {FEATURE_TABS.map((tab) => featureTab !== tab.id ? null : (
            <div
              key={tab.id}
            >
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display font-bold text-white-hot text-xl mb-2">{tab.headline}</h3>
                  <p className="text-mist text-sm max-w-lg leading-relaxed">{tab.sub}</p>
                </div>
                <Link
                  href={tab.cta.href}
                  className="shrink-0 inline-block px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
                  style={{
                    background: `linear-gradient(100deg, ${tab.accent}, ${tab.accent}cc)`,
                    color: "#F2F6FF",
                    textDecoration: "none",
                    boxShadow: `0 6px 24px ${tab.accent}33`,
                  }}
                >
                  {tab.cta.label}
                </Link>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {tab.cards.map((card, ci) => {
                  const preview = TAB_CARD_PREVIEWS[tab.id]?.[ci];
                  const isVid = preview && /\.(mp4|webm|mov)$/i.test(preview);
                  return (
                    <Link
                      key={card.title}
                      href={tab.cta.href}
                      className="v-card group overflow-hidden !p-0"
                      style={{ textDecoration: "none" }}
                    >
                      {preview && (
                        <div className="relative w-full overflow-hidden" style={{ aspectRatio: "16/9" }}>
                          {isVid ? (
                            <LazyVideo src={preview} autoPlay muted loop playsInline
                              className="absolute inset-0 w-full h-full object-cover" />
                          ) : (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={preview} alt={card.title}
                              className="absolute inset-0 w-full h-full object-cover" />
                          )}
                          <div className="absolute inset-0"
                            style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(13,15,32,.8) 100%)" }} />
                        </div>
                      )}
                      <div className="flex flex-col gap-3 p-4 flex-1">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0"
                          style={{ background: tab.accentBg, color: tab.accent, border: `1px solid ${tab.accent}33` }}>
                          {card.icon}
                        </div>
                        <div className="flex-1">
                          <p className="font-display font-semibold text-white-hot text-sm mb-1">{card.title}</p>
                          <p className="text-mist text-xs leading-relaxed">{card.desc}</p>
                        </div>
                        <span className="text-xs transition-colors mt-auto"
                          style={{ color: tab.accent, opacity: 0.7 }}>
                          Try it →
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── MODELS ─────────────────────────────────────────────────────── */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.18em] text-edge uppercase mb-3">AI Models</p>
            <h2 className="font-display font-bold text-white-hot tracking-tight"
              style={{ fontSize: "clamp(1.6rem, 4vw, 2.2rem)" }}>
              The best models, one platform
            </h2>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-bold text-edge uppercase tracking-[0.15em]">Text to Video</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {VIDEO_MODELS.map((m) => {
                const preview = MODEL_PREVIEWS[m.id];
                return (
                  <div key={m.id} className="v-card overflow-hidden !p-0 flex flex-col">
                    {preview && (
                      <div className="relative w-full overflow-hidden" style={{ aspectRatio: "16/9" }}>
                        <LazyVideo src={preview} autoPlay muted loop playsInline
                          className="absolute inset-0 w-full h-full object-cover" />
                        <div className="absolute inset-0"
                          style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(13,15,32,.85) 100%)" }} />
                      </div>
                    )}
                    <div className="p-4 flex items-center justify-between gap-4 flex-1">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-white-hot text-sm">{m.name}</p>
                        <p className="text-mist text-xs mt-0.5">{m.description}</p>
                      </div>
                      <div className="text-right flex-shrink-0 space-y-1.5">
                        <p className="font-bold text-white-hot text-sm">{m.credits} cr</p>
                        <p className="text-edge text-xs">{creditsToGBP(m.credits)}</p>
                        <Link href={`/studio?model=${m.id}`}
                          className="block text-xs font-semibold px-2.5 py-1 rounded-lg transition-all"
                          style={{ background: "rgba(106,76,255,.15)", color: "#A88FFF", border: "1px solid rgba(106,76,255,.25)", textDecoration: "none" }}>
                          Create →
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-bold text-edge uppercase tracking-[0.15em]">Image Generation</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {IMAGE_MODELS.map((m) => {
                const preview = MODEL_PREVIEWS[m.id];
                const isVid = preview && /\.(mp4|webm|mov)$/i.test(preview);
                return (
                  <div key={m.id} className="v-card overflow-hidden !p-0 flex flex-col">
                    {preview && (
                      <div className="relative w-full overflow-hidden" style={{ aspectRatio: "4/3" }}>
                        {isVid ? (
                          <LazyVideo src={preview} autoPlay muted loop playsInline
                            className="absolute inset-0 w-full h-full object-cover" />
                        ) : (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={preview} alt={m.name}
                            className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                        )}
                        <div className="absolute inset-0"
                          style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(13,15,32,.85) 100%)" }} />
                      </div>
                    )}
                    <div className="p-3 space-y-1 flex flex-col flex-1">
                      <p className="font-semibold text-white-hot text-sm">{m.name}</p>
                      <p className="text-mist text-xs flex-1">{m.description}</p>
                      <p className="font-bold text-white-hot text-xs pt-1">
                        {m.credits} cr{" "}
                        <span className="text-edge font-normal">{creditsToGBP(m.credits)}</span>
                      </p>
                      <Link href={`/create/image?model=${m.id}`}
                        className="block text-center text-xs font-semibold px-2 py-1.5 rounded-lg mt-2 transition-all"
                        style={{ background: "rgba(43,228,255,.08)", color: "#2BE4FF", border: "1px solid rgba(43,228,255,.2)", textDecoration: "none" }}>
                        Create →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ───────────────────────────────────────────────── */}
      <section className="py-20 overflow-hidden" style={{ borderTop: "1px solid #1E2140" }}>
        <div className="text-center mb-14 px-6">
          <p className="text-xs font-bold tracking-[0.18em] text-edge uppercase mb-3">Creators</p>
          <h2 className="font-display font-bold tracking-tight"
            style={{ fontSize: "clamp(2rem, 5vw, 3rem)", color: "#fff" }}>
            Loved by Creators<br />Worldwide
          </h2>
          <p className="text-mist mt-4 max-w-xl mx-auto text-base">
            Solo creators and global brand teams ship from BURUStudio every day.
          </p>
        </div>

        {[
          { items: TESTIMONIALS.slice(0, 3), dir: "left",  speed: 36 },
          { items: TESTIMONIALS.slice(3),    dir: "right", speed: 42 },
        ].map(({ items, dir, speed }, ri) => (
          <div key={ri} className="relative mb-4 last:mb-0"
            style={{
              maskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            }}>
            <div className="flex gap-4 w-max"
              style={{ animation: `marquee-${dir} ${speed}s linear infinite`, willChange: "transform" }}>
              {[...items, ...items, ...items].map((t, i) => (
                <div key={i} className="v-card p-6 flex flex-col gap-4 shrink-0"
                  style={{ width: 380, borderLeft: `3px solid ${t.color}50` }}>
                  <div className="flex gap-1">
                    {[0,1,2,3,4].map(s => (
                      <span key={s} className="text-sm" style={{ color: t.color }}>&#9733;</span>
                    ))}
                  </div>
                  <p className="text-sm text-mist leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>
                  <div className="flex items-center gap-3 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,.05)" }}>
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                      style={{ background: `${t.color}18`, color: t.color, border: `1px solid ${t.color}35` }}>
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: t.color }}>{t.name}</p>
                      <p className="text-xs text-edge">{t.role} &middot; {t.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────────── */}
      <section className="py-20 px-6" style={{ borderTop: "1px solid #1E2140" }}>
        <div className="max-w-6xl mx-auto">

          {/* Inline header: "FAQ ——— Common questions" */}
          <div className="flex items-center gap-6 mb-14 flex-wrap">
            <span className="text-xs font-bold tracking-[0.25em] uppercase shrink-0"
              style={{ color: "#4A5280" }}>FAQ</span>
            <div className="flex-1 h-px" style={{ background: "#1E2140", minWidth: 24 }} />
            <h2 style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
              fontStyle: "italic",
              fontWeight: 700,
              lineHeight: 1.1,
              background: "linear-gradient(135deg, #A88FFF 0%, #2BE4FF 55%, #7FFF6B 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              letterSpacing: "-0.02em",
            }}>
              Common questions
            </h2>
          </div>

          {/* 2-column accordion grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
            {FAQ_ITEMS.map((item, i) => {
              const accent = FAQ_COLORS[i % FAQ_COLORS.length];
              const isOpen = openFaq === i;
              return (
                <div key={i} style={{ borderBottom: "1px solid #1E2140" }}>
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full flex items-start justify-between gap-6 text-left py-7"
                  >
                    <span className="font-bold leading-tight transition-all"
                      style={{
                        fontFamily: "var(--font-playfair)",
                        fontSize: "clamp(1.1rem, 2vw, 1.55rem)",
                        color: accent,
                        letterSpacing: "-0.015em",
                      }}>{item.q}</span>
                    <span className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all font-bold text-base mt-1"
                      style={{
                        background: isOpen ? `${accent}20` : "rgba(255,255,255,.04)",
                        color: isOpen ? accent : "#4A5280",
                        transform: isOpen ? "rotate(45deg)" : "none",
                        border: `1px solid ${isOpen ? accent + "40" : "#1E2140"}`,
                      }}>
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-7">
                      <p className="text-sm text-mist leading-relaxed">{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── PRICING ────────────────────────────────────────────────────── */}
      <section className="py-16 px-6" id="pricing"
        style={{ borderTop: "1px solid #1E2140" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold tracking-[0.18em] text-edge uppercase mb-3">Pricing</p>
            <h2 className="font-display font-bold text-white-hot tracking-tight"
              style={{ fontSize: "clamp(1.6rem, 4vw, 2.2rem)" }}>
              Pay once. Create forever.
            </h2>
            <p className="text-mist text-sm mt-2">Credits never expire. No subscriptions, no hidden fees.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Free Trial */}
            <div className="v-card p-6 relative flex flex-col">
              <p className="text-mist text-xs mb-2">Free Trial</p>
              <p className="font-display font-bold text-white-hot tracking-tight text-3xl">Free</p>
              <p className="text-edge text-xs mt-1 mb-4">no card needed</p>
              <ul className="mb-5 space-y-2 flex-1">
                {["50 credits, one-time", "Image generation", "Personal use only"].map((item) => (
                  <li key={item} className="flex gap-2 items-start text-xs text-mist">
                    <span className="text-volt font-bold flex-shrink-0 mt-px">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <button onClick={openSignIn} className="v-btn v-btn-ghost"
                style={{ display: "block", width: "100%", textAlign: "center", cursor: "pointer" }}>
                Start for free
              </button>
            </div>

            {CREDIT_PACKS.map((pack) => {
              const isPopular = pack.id === "pack-500";
              const features: Record<string, string[]> = {
                "pack-200":  ["Image generation", "5s video generation", "No watermarks", "Commercial (1 project)"],
                "pack-500":  ["Image generation", "5s & 10s pro video", "Voice & audio tools", "Commercial (unlimited)"],
                "pack-1500": ["Image generation", "5s & 10s pro video", "Voice clone", "Full commercial + licensing"],
              };
              return (
                <div key={pack.id} className="v-card p-6 relative flex flex-col"
                  style={isPopular ? {
                    border: "1px solid rgba(106,76,255,.5)",
                    boxShadow: "0 0 0 1px rgba(106,76,255,.12), 0 20px 60px rgba(106,76,255,.12)",
                  } : {}}>
                  {isPopular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-white-hot text-[10px] font-bold px-3 py-0.5 rounded-pill tracking-widest uppercase"
                      style={{ background: "linear-gradient(100deg, #6A4CFF, #2F6BFF)" }}>
                      Most popular
                    </div>
                  )}
                  <p className="text-mist text-xs mb-2">{pack.label}</p>
                  <p className="font-display font-bold text-white-hot tracking-tight text-3xl">
                    £{pack.priceGBP.toFixed(0)}
                  </p>
                  <p className="text-edge text-xs mt-1 mb-4">{pack.credits} credits</p>
                  <ul className="mb-5 space-y-2 flex-1">
                    {(features[pack.id] ?? []).map((item) => (
                      <li key={item} className="flex gap-2 items-start text-xs text-mist">
                        <span className="text-volt font-bold flex-shrink-0 mt-px">✓</span>
                        {item}
                      </li>
                    ))}
                    <li className="flex gap-2 items-start text-xs text-mist">
                      <span className="text-volt font-bold flex-shrink-0 mt-px">✓</span>
                      Credits never expire
                    </li>
                  </ul>
                  <button onClick={openSignIn}
                    className={isPopular ? "v-btn v-btn-primary" : "v-btn v-btn-ghost"}
                    style={{ display: "block", width: "100%", textAlign: "center", cursor: "pointer" }}>
                    {isPopular ? "Get Film Pack" : `Get ${pack.label}`}
                  </button>
                </div>
              );
            })}
          </div>

          <p className="text-center text-xs text-edge mt-6 tracking-widest uppercase">
            Secure payments via Stripe &amp; Paystack
          </p>
        </div>
      </section>

      {/* ── FINAL CTA ──────────────────────────────────────────────────── */}
      <section className="pt-0 pb-10 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="v-card relative overflow-hidden text-center py-20 px-8"
            style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(106,76,255,.2) 0%, #121530 65%)" }}>
            {/* Top gradient rule */}
            <div className="absolute top-0 left-0 right-0 h-px"
              style={{ background: "linear-gradient(90deg, transparent, rgba(106,76,255,.55), transparent)" }} />

            {/* Background blobs */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div style={{ position: "absolute", top: "30%", left: "15%", width: 200, height: 200, borderRadius: "50%", background: "rgba(106,76,255,.08)", filter: "blur(60px)", animation: "float-blob 10s ease-in-out infinite" }} />
              <div style={{ position: "absolute", top: "20%", right: "15%", width: 180, height: 180, borderRadius: "50%", background: "rgba(47,107,255,.07)", filter: "blur(55px)", animation: "float-blob 13s ease-in-out infinite reverse" }} />
            </div>

            <h2 className="relative font-display font-bold text-white-hot tracking-tight mb-4"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", lineHeight: 1.2 }}>
              Ready to create<br />
              <span style={{
                background: "linear-gradient(100deg, #6A4CFF, #2F6BFF 55%, #A88FFF)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>
                something extraordinary?
              </span>
            </h2>

            <p className="relative text-mist text-sm max-w-sm mx-auto leading-relaxed mb-8">
              Sign in with your email — no password, no card required.
              Get 50 free credits instantly.
            </p>

            <button onClick={openSignIn} className="v-btn v-btn-primary relative"
              style={{ fontSize: 15, padding: "14px 40px", cursor: "pointer" }}>
              Start creating free →
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────────── */}
      <footer className="breakout px-6 pt-16 pb-8"
        style={{ background: "#060810", borderTop: "1px solid #1E2140" }}>
        <div className="max-w-7xl mx-auto">

          {/* Top grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-12"
            style={{ borderBottom: "1px solid #1E2140" }}>

            {/* Brand col */}
            <div className="col-span-2 md:col-span-1 space-y-4">
              <BuruLogo className="text-lg" />
              <p className="text-xs text-mist leading-relaxed max-w-[200px]">
                One platform for every creative format — film, image, video, audio, and tools.
              </p>
              <div className="flex gap-3 pt-1">
                {[
                  { href: "https://www.facebook.com/cosenglimited", label: "Facebook",
                    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
                  { href: "https://www.instagram.com/cosenglimited/", label: "Instagram",
                    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" },
                  { href: "https://www.linkedin.com/company/coseng-limited", label: "LinkedIn",
                    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
                  { href: "https://x.com/CosengLimited", label: "X / Twitter",
                    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
                ].map(({ href, label, path }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    aria-label={label}
                    className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
                    style={{ background: "rgba(255,255,255,.05)", color: "#4A5280" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(106,76,255,.2)"; (e.currentTarget as HTMLElement).style.color = "#A88FFF"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.05)"; (e.currentTarget as HTMLElement).style.color = "#4A5280"; }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d={path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Product col */}
            <div className="space-y-3">
              <p className="text-xs font-bold tracking-[0.15em] uppercase" style={{ color: "#4A5280" }}>Product</p>
              {[
                { label: "Studio",          href: "/studio" },
                { label: "Film Projects",   href: "/projects" },
                { label: "Create Image",    href: "/create/image" },
                { label: "Create Audio",    href: "/tools/voiceover" },
                { label: "Inspirations",    href: "/inspire" },
                { label: "Gallery",         href: "/gallery" },
                { label: "Pricing",         href: "/pricing" },
              ].map(({ label, href }) => (
                <Link key={label} href={href}
                  className="block text-sm transition-colors"
                  style={{ textDecoration: "none", color: "#6B7399" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#E8E8F0"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "#6B7399"}>
                  {label}
                </Link>
              ))}
            </div>

            {/* Tools col */}
            <div className="space-y-3">
              <p className="text-xs font-bold tracking-[0.15em] uppercase" style={{ color: "#4A5280" }}>AI Tools</p>
              {[
                { label: "4x Upscale",          href: "/tools/upscale" },
                { label: "Remove Background",    href: "/tools/background" },
                { label: "AI Relight",           href: "/tools/relight" },
                { label: "Lip Sync",             href: "/tools/lipsync" },
                { label: "Face Swap",            href: "/tools/faceswap" },
                { label: "AI Voiceover",         href: "/tools/voiceover" },
                { label: "Voice Clone",          href: "/tools/voice-clone" },
                { label: "Inpaint",              href: "/tools/inpaint" },
              ].map(({ label, href }) => (
                <Link key={label} href={href}
                  className="block text-sm transition-colors"
                  style={{ textDecoration: "none", color: "#6B7399" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#E8E8F0"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "#6B7399"}>
                  {label}
                </Link>
              ))}
            </div>

            {/* Company col */}
            <div className="space-y-3">
              <p className="text-xs font-bold tracking-[0.15em] uppercase" style={{ color: "#4A5280" }}>Company</p>
              {[
                { label: "Contact Us",       href: "mailto:hello@buruai.elmorilx.com" },
                { label: "Privacy Policy",   href: "/privacy" },
                { label: "Terms of Service", href: "/terms" },
              ].map(({ label, href }) => (
                <Link key={label} href={href}
                  className="block text-sm transition-colors"
                  style={{ textDecoration: "none", color: "#6B7399" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#E8E8F0"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "#6B7399"}>
                  {label}
                </Link>
              ))}
              <div className="pt-3">
                <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full"
                  style={{ background: "rgba(106,76,255,.12)", color: "#A88FFF", border: "1px solid rgba(106,76,255,.2)" }}>
                  50 free credits on sign up
                </span>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 text-xs"
            style={{ color: "#6B7399" }}>
            <p>
              &copy; {new Date().getFullYear()} BuruStudio by{" "}
              <a href="https://elmoril.com" target="_blank" rel="noopener noreferrer"
                className="transition-colors" style={{ color: "#A88FFF", textDecoration: "none" }}>
                ELMORIL LTD
              </a>. All rights reserved.
            </p>
            <div className="flex gap-5">
              {[
                { label: "Privacy", href: "/privacy" },
                { label: "Terms",   href: "/terms" },
                { label: "Pricing", href: "/pricing" },
              ].map(({ label, href }) => (
                <Link key={label} href={href}
                  className="transition-colors" style={{ color: "#6B7399", textDecoration: "none" }}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
