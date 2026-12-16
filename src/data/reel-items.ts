export type ReelCategory = "Film" | "Portrait" | "Product" | "Creative" | "Image";
export type ReelAspect = "16:9" | "9:16" | "4:3" | "1:1";

export const REEL_ITEMS = [
  { label: "Portrait Film",    model: "Kling Pro 2.0",  category: "Portrait"  as ReelCategory, aspect: "9:16"  as ReelAspect, src: "/previews/v1.mp4",             prompt: "Cinematic portrait film, golden hour lighting, shallow depth of field",                   bg: "linear-gradient(135deg, #1a0533 0%, #4f1d96 50%, #6A4CFF 100%)" },
  { label: "Cinematic Scene",  model: "Kling v1.6",     category: "Film"      as ReelCategory, aspect: "16:9"  as ReelAspect, src: "/previews/buru2.mp4",          prompt: "Cinematic scene, dramatic lighting, atmospheric fog, wide angle lens",                    bg: "linear-gradient(135deg, #042f2e 0%, #065f46 50%, #0d9488 100%)" },
  { label: "AI Portrait",      model: "FLUX 1.1 Pro",   category: "Portrait"  as ReelCategory, aspect: "9:16"  as ReelAspect, src: "/previews/2e.jpg",             prompt: "High-resolution AI portrait, studio lighting, photorealistic skin detail",               bg: "linear-gradient(135deg, #1c1917 0%, #92400e 50%, #ca8a04 100%)" },
  { label: "Director Scene",   model: "AI Director",    category: "Film"      as ReelCategory, aspect: "16:9"  as ReelAspect, src: "/previews/cinematic-scene.mp4",prompt: "Film director shot, establishing scene, cinematic colour grade, 24fps",                   bg: "linear-gradient(135deg, #030712 0%, #1e3a8a 50%, #38bdf8 100%)" },
  { label: "Luxury Short",     model: "Kling Pro 2.0",  category: "Product"   as ReelCategory, aspect: "16:9"  as ReelAspect, src: "/previews/buru22.mp4",         prompt: "Luxury brand short film, slow motion product reveal, elegant aesthetic",                  bg: "linear-gradient(135deg, #1e1b4b 0%, #3730a3 50%, #818cf8 100%)" },
  { label: "Family Story",     model: "Kling v1.6",     category: "Film"      as ReelCategory, aspect: "16:9"  as ReelAspect, src: "/previews/v2.mp4",             prompt: "Warm family story, natural sunlight, handheld camera feel, emotional close-ups",         bg: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #2F6BFF 100%)" },
  { label: "Brand Story",      model: "Kling Pro 2.0",  category: "Product"   as ReelCategory, aspect: "9:16"  as ReelAspect, src: "/previews/buruai1.mp4",        prompt: "Brand story video, modern aesthetic, clean transitions, professional voice-over",         bg: "linear-gradient(135deg, #2d1b69 0%, #7c3aed 50%, #A88FFF 100%)" },
  { label: "Product Shot",     model: "FLUX 1.1 Pro",   category: "Product"   as ReelCategory, aspect: "4:3"   as ReelAspect, src: "/previews/3e.jpg",             prompt: "Professional product photography, white studio background, sharp macro detail",          bg: "linear-gradient(135deg, #1c1917 0%, #78350f 50%, #ca8a04 100%)" },
  { label: "Cinematic Short",  model: "Kling Pro 2.0",  category: "Film"      as ReelCategory, aspect: "16:9"  as ReelAspect, src: "/previews/v3.mp4",             prompt: "Short cinematic clip, anamorphic lens flare, desaturated colour grade, wide shot",      bg: "linear-gradient(135deg, #042f2e 0%, #065f46 50%, #0d9488 100%)" },
  { label: "Creative Film",    model: "AI Director",    category: "Creative"  as ReelCategory, aspect: "16:9"  as ReelAspect, src: "/previews/buruai2.mp4",        prompt: "Creative experimental film, bold colours, abstract motion, artistic composition",        bg: "linear-gradient(135deg, #030712 0%, #312e81 50%, #4f46e5 100%)" },
  { label: "Golden Hour",      model: "FLUX 1.1 Pro",   category: "Image"     as ReelCategory, aspect: "16:9"  as ReelAspect, src: "/previews/4e.jpg",             prompt: "Golden hour landscape portrait, warm tones, lens flare, soft bokeh background",         bg: "linear-gradient(135deg, #1c1917 0%, #92400e 50%, #ca8a04 100%)" },
  { label: "Visual Story",     model: "Kling Pro 2.0",  category: "Creative"  as ReelCategory, aspect: "16:9"  as ReelAspect, src: "/previews/buruai4.mp4",        prompt: "Visual storytelling short, montage cuts, emotive score, cinematic close-ups",           bg: "linear-gradient(135deg, #1a0533 0%, #6d1a56 50%, #be185d 100%)" },
  { label: "Close-up Scene",   model: "Kling v1.6",     category: "Film"      as ReelCategory, aspect: "9:16"  as ReelAspect, src: "/previews/v4.mp4",             prompt: "Extreme close-up scene, shallow focus, texture and detail, dramatic shadow",             bg: "linear-gradient(135deg, #1e1b4b 0%, #3730a3 50%, #818cf8 100%)" },
  { label: "Cinematic Reel",   model: "Kling v1.6",     category: "Film"      as ReelCategory, aspect: "16:9"  as ReelAspect, src: "/previews/buruaivid2.mp4",     prompt: "Highlight reel, fast cuts, dynamic motion, professional colour grade",                   bg: "linear-gradient(135deg, #042f2e 0%, #065f46 50%, #10b981 100%)" },
  { label: "Portrait Scene",   model: "Kling Pro 2.0",  category: "Portrait"  as ReelCategory, aspect: "9:16"  as ReelAspect, src: "/previews/buruaivid3.mp4",     prompt: "Studio portrait scene, rim lighting, smooth camera movement, 4K resolution",             bg: "linear-gradient(135deg, #030712 0%, #1e3a8a 50%, #2F6BFF 100%)" },
  { label: "Film Scene",       model: "Kling Pro 2.0",  category: "Film"      as ReelCategory, aspect: "16:9"  as ReelAspect, src: "/previews/buruai.mp4",         prompt: "Feature film scene, anamorphic widescreen, natural dialogue lighting",                   bg: "linear-gradient(135deg, #2d1b69 0%, #7c3aed 50%, #A88FFF 100%)" },
  { label: "Creative Scene",   model: "AI Director",    category: "Creative"  as ReelCategory, aspect: "16:9"  as ReelAspect, src: "/previews/buruaivid6.mp4",     prompt: "Creative director scene, stylised colour, bold composition, editorial aesthetic",        bg: "linear-gradient(135deg, #1a0533 0%, #4f1d96 50%, #6A4CFF 100%)" },
] as const;

export type ReelItem = typeof REEL_ITEMS[number];

// Card height is fixed; width is derived from aspect ratio
export function reelCardWidth(aspect: ReelAspect, height: number): number {
  const ratios: Record<ReelAspect, number> = {
    "16:9": 16 / 9,
    "9:16": 9 / 16,
    "4:3":  4 / 3,
    "1:1":  1,
  };
  return Math.round(height * ratios[aspect]);
}
