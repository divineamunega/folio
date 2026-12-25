/**
 * Gallery photos, in the order they hang on the wall.
 * Files are `public/gallery/<slug>-{sm,lg}.webp`, with metadata removed.
 */

export interface Photo {
  slug: string;
  alt: string;
  /** Size of the large file. The small one is 800px on its long side. */
  width: number;
  height: number;
  /** Slug of the photo on the other side, shown on hover. */
  back?: string;
}

export const gallery: Photo[] = [
  {
    slug: "golden-hour",
    alt: "Divine in a black cap and dark glasses outside an orange building in low sun",
    width: 1200,
    height: 1600,
  },
  {
    slug: "good-seats",
    alt: "A row of friends in an auditorium lit pink and orange, Divine giving a thumbs up in front",
    width: 1080,
    height: 810,
  },
  {
    slug: "hover-front",
    alt: "Divine and three friends in PhishCore shirts at DevFest Lagos. Turned over, two of them show the back of the shirt, which reads: Hover before you click",
    width: 1200,
    height: 1600,
    back: "hover-back",
  },
  {
    slug: "printed-shirt",
    alt: "Divine smiling and holding up three fingers in a teal and pink floral shirt",
    width: 1200,
    height: 1600,
  },
  {
    slug: "phishcore-shirts",
    alt: "Divine taking a selfie with three friends at Moonshot, two of them in white PhishCore shirts",
    width: 1600,
    height: 1200,
  },
  {
    slug: "steepled",
    alt: "Divine in an orange patterned shirt, hands together like a gun, beside a friend in glasses",
    width: 1125,
    height: 1340,
  },
  {
    slug: "devfest-stage",
    alt: "Divine walking the stage with a microphone beside a slide titled AI Routers",
    width: 1205,
    height: 1600,
  },
  {
    slug: "dressed-up",
    alt: "Divine and two friends in white and patterned native wear in front of a red Moonshot wall",
    width: 1200,
    height: 1600,
  },
  {
    slug: "kaftan",
    alt: "Divine in dark glasses and a purple kaftan with a white embroidered placket",
    width: 1200,
    height: 1600,
  },
  {
    slug: "thumbs-up",
    alt: "Divine and a friend in a green T-shirt giving a thumbs up in bright sun",
    width: 1600,
    height: 1200,
  },
  {
    slug: "beyond-borders",
    alt: "Divine in a denim jacket pointing at a lit sign that reads Beyond Borders",
    width: 1205,
    height: 1600,
  },
  {
    slug: "the-bow",
    alt: "Divine laughing while a friend in a pink striped shirt bows to shake hands",
    width: 810,
    height: 1080,
  },
  {
    slug: "mid-laugh",
    alt: "Divine laughing in a green shirt in front of a red window",
    width: 1200,
    height: 1600,
  },
  {
    slug: "moonshot",
    alt: "Divine and a friend standing small in front of a stadium under giant white letters spelling Moonshot",
    width: 1500,
    height: 900,
  },
  {
    slug: "two-shirts",
    alt: "Divine and a friend in caps and PhishCore shirts, one black and one white",
    width: 1200,
    height: 1600,
  },
  {
    slug: "purple-light",
    alt: "Divine and a friend standing in strong purple light",
    width: 1205,
    height: 1600,
  },
  {
    slug: "smile-shirt",
    alt: "Two friends side by side in a dark auditorium, one grinning at the camera in a black jacket, the other in glasses, earphones and a Smile T-shirt",
    width: 1600,
    height: 1064,
  },
  {
    slug: "on-a-call",
    alt: "Four friends in a conference hall, one masked and holding a phone to one ear",
    width: 1600,
    height: 1200,
  },
  {
    slug: "same-memo",
    alt: "A mirror selfie of Divine and a friend, both dressed in cream",
    width: 1200,
    height: 1600,
  },
  {
    slug: "window-mono",
    alt: "Black and white photo of Divine laughing and looking down beside a window",
    width: 720,
    height: 960,
  },
  {
    slug: "stage-lights",
    alt: "Divine and two friends smiling in front of bright stage lights",
    width: 1600,
    height: 1200,
  },
  {
    slug: "jersey",
    alt: "Divine giving a thumbs up beside a friend in a cream football jersey at Moonshot",
    width: 1200,
    height: 900,
  },
  {
    slug: "few-tries",
    alt: "Divine with arms folded beside a friend in a pink and blue tie-dye shirt, both smiling",
    width: 1200,
    height: 1600,
  },
  {
    slug: "two-fingers",
    alt: "Divine holding up two fingers in a red theatre seat",
    width: 1200,
    height: 1600,
  },
  {
    slug: "devfest-crowd",
    alt: "Divine clapping in a packed audience, in a blue striped jumper",
    width: 1600,
    height: 1066,
  },
  {
    slug: "black-gate",
    alt: "Divine and a friend in blue native wear in front of a black gate",
    width: 1200,
    height: 1600,
  },
  {
    slug: "red-bench",
    alt: "Divine and a friend sitting on a red bench under purple neon",
    width: 1205,
    height: 1600,
  },
  {
    slug: "tote-bag",
    alt: "Divine making peace signs beside a friend, wearing a Moonshot tote bag around the neck",
    width: 1600,
    height: 1200,
  },
  {
    slug: "pink-stripes",
    alt: "Divine and a friend in a pink striped shirt with arms folded in front of a sponsor wall",
    width: 810,
    height: 1080,
  },
  {
    slug: "under-trees",
    alt: "Divine in a camouflage cap and Moonshot lanyard in front of trees",
    width: 1200,
    height: 1600,
  },
  {
    slug: "both-hands",
    alt: "Black and white photo of Divine making peace signs with both hands beside a smiling friend",
    width: 1200,
    height: 1600,
  },
  {
    slug: "thinking",
    alt: "Divine and a friend in caps, both gazing past the camera",
    width: 1600,
    height: 1200,
  },
  {
    slug: "three-faces",
    alt: "A mirror selfie of a wide-eyed friend, with Divine standing behind",
    width: 810,
    height: 1080,
  },
  {
    slug: "mic",
    alt: "Divine speaking into a microphone on stage",
    width: 900,
    height: 1600,
  },
  {
    slug: "working-lunch",
    alt: "Three people around a small restaurant table with laptops open",
    width: 1500,
    height: 1200,
  },
  {
    slug: "denim-pair",
    alt: "Divine and a friend with headphones, both in denim, in a conference hall",
    width: 1205,
    height: 1600,
  },
  {
    slug: "grey-sky",
    alt: "Divine and a bearded friend smiling under a cloudy sky",
    width: 1200,
    height: 1600,
  },
  {
    slug: "devfest-ajah",
    alt: "Divine and a friend with arms folded in front of the DevFest Ajah 2025 banner",
    width: 1205,
    height: 1600,
  },
  {
    slug: "side-eye",
    alt: "Divine and a friend in light blue holding up fingers for a selfie at Moonshot",
    width: 900,
    height: 1200,
  },
  {
    slug: "office-lunch",
    alt: "Divine and a friend talking at a long table in a busy office",
    width: 1600,
    height: 900,
  },
  {
    slug: "big-laugh",
    alt: "Divine laughing in a cream shirt",
    width: 900,
    height: 1600,
  },
  {
    slug: "on-the-phone",
    alt: "Divine beside a friend on the phone, under the Moonshot sign",
    width: 1200,
    height: 1600,
  },
  {
    slug: "sunglasses-indoors",
    alt: "Divine in black sunglasses and a plaid shirt in an office",
    width: 1364,
    height: 1600,
  },
  {
    slug: "devfest-arrival",
    alt: "Divine in a striped jumper queueing outside DevFest 2024",
    width: 1600,
    height: 1066,
  },
  {
    slug: "bench-three",
    alt: "Divine and two friends around a red bench under purple neon",
    width: 1205,
    height: 1600,
  },
  {
    slug: "evening-light",
    alt: "Divine in a purple striped polo in evening light",
    width: 1200,
    height: 1600,
  },
  {
    slug: "red-seats",
    alt: "Divine and a friend in dark glasses in an auditorium lit pink",
    width: 810,
    height: 1080,
  },
  {
    slug: "headphones",
    alt: "Divine and a friend in headphones grinning with arms folded",
    width: 810,
    height: 864,
  },
  {
    slug: "palm-caps",
    alt: "Divine and a friend in caps beside a palm in a bright hall",
    width: 1080,
    height: 608,
  },
  {
    slug: "plaza",
    alt: "Divine and a friend in a green T-shirt standing in a sunny plaza",
    width: 1200,
    height: 1600,
  },
  {
    slug: "three-up",
    alt: "Divine and two friends standing in a conference hall",
    width: 1205,
    height: 1600,
  },
  {
    slug: "ceiling-lines",
    alt: "Divine and a friend under a ceiling striped with light",
    width: 1200,
    height: 1600,
  },
  {
    slug: "oldest",
    alt: "Divine in glasses taking a selfie with a friend who is holding up two fingers",
    width: 810,
    height: 1080,
  },
  {
    slug: "still-up",
    alt: "A dark, blue-tinted close-up of Divine with the time 23:35 written across it",
    width: 720,
    height: 1280,
  },
];
