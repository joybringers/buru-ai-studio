import ToolPage from "@/components/ToolPage";
export const metadata = { title: "Voice Over — BuruStudio" };

const ALL_VOICES = [
  // American English
  { value: "af_heart",    label: "Heart (Female)" },
  { value: "af_bella",    label: "Bella (Female)" },
  { value: "af_sarah",    label: "Sarah (Female)" },
  { value: "af_nicole",   label: "Nicole (Female)" },
  { value: "am_adam",     label: "Adam (Male)" },
  { value: "am_michael",  label: "Michael (Male)" },
  { value: "am_echo",     label: "Echo (Male)" },
  { value: "am_eric",     label: "Eric (Male)" },
  // British English
  { value: "bf_emma",     label: "Emma (Female)" },
  { value: "bf_isabella", label: "Isabella (Female)" },
  { value: "bm_george",   label: "George (Male)" },
  { value: "bm_lewis",    label: "Lewis (Male)" },
  // Spanish
  { value: "ef_dora",     label: "Dora (Female)" },
  { value: "ef_maria",    label: "Maria (Female)" },
  { value: "em_alex",     label: "Alex (Male)" },
  { value: "em_santa",    label: "Santa (Male)" },
  // French
  { value: "ff_siwis",    label: "Siwis (Female)" },
  // Hindi
  { value: "hf_alpha",    label: "Alpha (Female)" },
  { value: "hf_sneha",    label: "Sneha (Female)" },
  { value: "hm_omega",    label: "Omega (Male)" },
  { value: "hm_prabhat",  label: "Prabhat (Male)" },
  // Italian
  { value: "if_sara",     label: "Sara (Female)" },
  { value: "im_nicola",   label: "Nicola (Male)" },
  // Japanese
  { value: "jf_alpha",    label: "Alpha (Female)" },
  { value: "jf_gongitsune", label: "Gongitsune (Female)" },
  { value: "jm_kumo",     label: "Kumo (Male)" },
  // Portuguese (Brazilian)
  { value: "pf_dora",     label: "Dora (Female)" },
  { value: "pf_eloisa",   label: "Eloisa (Female)" },
  { value: "pm_alex",     label: "Alex (Male)" },
  { value: "pm_santa",    label: "Santa (Male)" },
  // Chinese (Mandarin)
  { value: "zf_xiaobei",  label: "Xiaobei (Female)" },
  { value: "zf_xiaoni",   label: "Xiaoni (Female)" },
  { value: "zm_yunjian",  label: "Yunjian (Male)" },
  { value: "zm_yunxi",    label: "Yunxi (Male)" },
];

const LANGUAGE_GROUPS = [
  {
    value: "en-us",
    label: "English (US)",
    voices: ["af_heart", "af_bella", "af_sarah", "af_nicole", "am_adam", "am_michael", "am_echo", "am_eric"],
  },
  {
    value: "en-gb",
    label: "English (UK)",
    voices: ["bf_emma", "bf_isabella", "bm_george", "bm_lewis"],
  },
  {
    value: "es",
    label: "Spanish",
    voices: ["ef_dora", "ef_maria", "em_alex", "em_santa"],
  },
  {
    value: "fr",
    label: "French",
    voices: ["ff_siwis"],
  },
  {
    value: "hi",
    label: "Hindi",
    voices: ["hf_alpha", "hf_sneha", "hm_omega", "hm_prabhat"],
  },
  {
    value: "it",
    label: "Italian",
    voices: ["if_sara", "im_nicola"],
  },
  {
    value: "ja",
    label: "Japanese",
    voices: ["jf_alpha", "jf_gongitsune", "jm_kumo"],
  },
  {
    value: "pt-br",
    label: "Portuguese (Brazilian)",
    voices: ["pf_dora", "pf_eloisa", "pm_alex", "pm_santa"],
  },
  {
    value: "zh",
    label: "Chinese (Mandarin)",
    voices: ["zf_xiaobei", "zf_xiaoni", "zm_yunjian", "zm_yunxi"],
  },
];

export default function VoiceoverPage() {
  return (
    <ToolPage config={{
      modelId: "tool-voiceover",
      title: "Voice Over",
      description: "Convert any text into natural-sounding speech. Great for ads, explainers, and social videos.",
      apiRoute: "/api/tools/voiceover",
      textOnlyInput: true,
      outputIsAudio: true,
      promptLabel: "Script",
      promptPlaceholder: "Type your script here — up to a minute of speech…",
      filterSelectField: {
        label: "Language",
        options: LANGUAGE_GROUPS,
      },
      selectField: {
        label: "Voice",
        name: "voice",
        options: ALL_VOICES,
      },
      badge: "NEW",
    }} />
  );
}
