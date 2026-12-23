export interface Talk {
  title: string;
  description: string;
  event: string;
  date: string;
  url?: string;
  /** Base path of a 4:5 photo, saved as <photo>-640.webp and <photo>-1280.webp. */
  photo?: { src: string; alt: string };
}

// Newest first. The first talk is featured above the router demo, which is
// built from that talk, so update the demo too when the first talk changes.
export const talks: Talk[] = [
  {
    title:
      "AI Routers Explained (and Built): The Gateway Between You and the Model",
    description:
      "Most AI apps wire people straight to a model, which is expensive, fragile, and leaky. In this talk I build the missing layer live in TypeScript: a router that works out what you’re asking, strips out private details, and picks the right model for the job.",
    event: "DevFest Ajah",
    date: "December 2025",
    url: "https://sessionize.com/s/divinne/ai-routers-explained-and-built-the-gateway-between/154911",
    photo: {
      src: "/talks/devfest-ajah",
      alt: "Divinne on stage at DevFest Ajah 2025, speaking into a microphone and pointing a slide clicker",
    },
  },
];
