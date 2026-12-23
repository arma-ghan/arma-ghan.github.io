export const siteUrl = "https://arma-ghan.github.io";

export const siteConfig = {
  name: "Armaghan Hasan",
  fullName: "Syed Armaghan Hasan",
  intro:
    "Designer and B.Des student in Delhi, working across apps, objects and characters.",
  timezone: "Asia/Kolkata",
  email: "armaghanhasan2005@gmail.com",
  phone: "+91 96433 48550",
  phoneHref: "tel:+919643348550",
  /** The same résumé as a file, for the download button on /resume/. */
  resumePdf: "/resume.pdf",
  instagram: { label: "@ar.ma.ghan", href: "https://instagram.com/ar.ma.ghan" },
  linkedin: {
    label: "armaghan-hasan",
    href: "https://www.linkedin.com/in/armaghan-hasan-1745a7281/",
  },
} as const;

export type ProjectSlug =
  | "furugiya"
  | "reflect"
  | "cridget"
  | "mesut"
  | "ergoflow-station";

export interface Picture {
  src: string;
  alt: string;
  caption?: string;
  w: number;
  h: number;
}

export interface StorySection {
  heading: string;
  text: string[];
  /** What was wrong, and what the design does about it. */
  pairs?: { from: string; to: string }[];
  /** Ideas scored out of five. */
  scores?: { by: string[]; rows: { idea: string; marks: number[]; chosen?: boolean }[] };
  pictures?: Picture[];
  video?: { src: string; poster: string; label: string; caption: string };
}

export interface Project {
  slug: ProjectSlug;
  title: string;
  category: string;
  role: string;
  year: string;
  /** How the project was researched, and what came out of it. */
  research: string;
  made: string;
  /** One line that says what the thing is. */
  line: string;
  /** The project’s own colours: its field, the ink on it, one accent. */
  field: string;
  ink: string;
  accent: string;
  /** Its thumbnail: one simple mark on the field. */
  mark: { src: string; w: number; h: number };
  hero: Picture;
  /** Small crop shown inside the glasses on the home page. */
  lens: string;
  story: StorySection[];
  /** Heading and line above the project’s hands-on piece. */
  live: { heading: string; text: string };
  /** The story section the hands-on piece follows. */
  liveAfter: number;
  prototype?: string;
}

const pic = (
  src: string,
  alt: string,
  caption?: string,
  w = 1024,
  h = 576,
): Picture => ({ src: `/projects/${src}`, alt, caption, w, h });

export const projects: Project[] = [
  {
    slug: "furugiya",
    title: "Furugiya",
    category: "App design",
    role: "Interaction designer",
    year: "2024",
    research: "A survey of people who thrift",
    made: "Branding, type, colour and the full mobile flow",
    line: "A thrift app for buying, selling and bidding on pre-owned branded clothes.",
    field: "#f6e27a",
    ink: "#1b1712",
    accent: "#ee5f7f",
    mark: { src: "/marks/furugiya.svg", w: 1004, h: 696 },
    hero: pic(
      "furugiya/01-welcome-home.webp",
      "Two phones floating over a yellow and pink sky, showing Furugiya’s welcome screen and home feed",
      undefined,
      2000,
      1125,
    ),
    lens: "/lens/furugiya.webp",
    prototype:
      "https://www.figma.com/proto/b4d3ww6n7UUygmV6BFyFgj/Untitled?node-id=41-54&p=f&t=rh8w5Gb8bvlJatTl-1&scaling=scale-down&content-scaling=fixed&page-id=41%3A49&starting-point-node-id=41%3A54",
    story: [
      {
        heading: "Finding good thrift is hard",
        text: [
          "Millions of tons of clothing are thrown away each year. Thrifting keeps clothes in use, but buying pre-owned designer pieces means worrying about authenticity, condition and whether the brand you want will turn up at all.",
          "Furugiya puts that whole experience on a phone: menswear, womenswear, bags, shoes and accessories from a curated set of labels.",
        ],
        pictures: [
          pic(
            "furugiya/05-home-browse.webp",
            "Furugiya home screen on a tilted phone, with a deal of the day banner above a grid of listings",
            "Home leads with one deal, then opens into the feed.",
            2000,
            1125,
          ),
        ],
      },
      {
        heading: "Shaped by people who thrift",
        text: [
          "A survey asked the people the app is for how they thrift now and how they would like it to feel. Their answers set the flows, the categories and the filters.",
        ],
        pairs: [
          { from: "Is it really the brand?", to: "The concept only lists authenticated pieces, from a curated set of labels." },
          { from: "What is the quality like?", to: "The product page gives fabric, weave and fit, and puts Message Seller right beside Bid Now." },
          { from: "Will I find anything I want?", to: "Search, filters and a category menu with its own shortcut to brands." },
        ],
        pictures: [
          pic(
            "furugiya/04-product-detail.webp",
            "Product page for a Mast & Harbour shirt with price, size and product details",
            "Current bid, time left and fabric details on one screen.",
            2000,
            1125,
          ),
          pic(
            "furugiya/03-product-grid.webp",
            "A thumb scrolling through a grid of listings, each with a price and a bid button",
            "Every listing can be bid on from the grid.",
            2000,
            1125,
          ),
        ],
      },
      {
        heading: "One app, from browse to message",
        text: [
          "The concept covers the brand, colour, type, product categories and the full mobile flow. Buyers find a piece, bid on it and talk to the seller without leaving the app.",
        ],
        pictures: [
          pic(
            "furugiya/07-bidding-messages.webp",
            "Three phones showing search, a list of the latest bids and a message inbox",
            "Search, live bids and seller messages.",
            2000,
            1125,
          ),
          pic(
            "furugiya/06-categories-messages.webp",
            "Two phones showing the category menu and a chat with a seller",
            "Categories and a conversation with a seller.",
            2048,
            1152,
          ),
        ],
      },
    ],
    live: {
      heading: "Place a bid",
      text: "The deal of the day stands at ₹25,000. Try to win the jacket.",
    },
    liveAfter: 1,
  },
  {
    slug: "reflect",
    title: "Reflect",
    category: "UX and UI design",
    role: "UX designer",
    year: "2025",
    research: "What sets off emotional spending",
    made: "Interface, visual language and a prototype",
    line: "An expense tracker that asks why you spent, as well as how much.",
    field: "#0a0a0b",
    ink: "#f3f3f0",
    accent: "#d6f43c",
    mark: { src: "/marks/reflect.svg", w: 920, h: 860 },
    hero: pic(
      "reflect/03-emotion-tagging.webp",
      "Reflect on a phone in a dark landscape, asking what best describes why you spent",
      undefined,
      1500,
      1125,
    ),
    lens: "/lens/reflect.webp",
    prototype:
      "https://www.figma.com/proto/0GSkAqYTV9gu2SgEFb5uyw/Untitled?node-id=1-3&starting-point-node-id=1%3A3&t=6ozW1YCzhUn3ZhWO-1",
    story: [
      {
        heading: "Budgets miss the reason",
        text: [
          "Most trackers record amounts, categories and budgets. They leave out stress purchases, impulse and social pressure, so people can’t see the pattern behind their own spending.",
        ],
        pairs: [
          { from: "People noticed emotional spending only after paying", to: "A check-in 24 hours later asks how the purchase feels now." },
          { from: "Stress and boredom were the biggest triggers", to: "Triggers are ranked on the dashboard, right under the total." },
          { from: "They wanted awareness, not guilt", to: "The copy says no judgement, and “forgot about it” is an answer." },
          { from: "Finance apps felt corporate and robotic", to: "Dark, rounded and playful, with neon accents and a cat at the front door." },
        ],
        pictures: [
          pic(
            "reflect/02-hand-dashboard.webp",
            "A hand holding Reflect’s dashboard, showing 18,450 rupees spent, an emotional balance bar and top spending triggers",
            "The dashboard, with triggers under the monthly total.",
            1920,
            1334,
          ),
        ],
      },
      {
        heading: "A feeling for every expense",
        text: [
          "Each purchase is tagged with a reason when it is logged. A day later the app asks how it feels now. Those two answers feed the insights, a journal, a money personality and some light gamification.",
        ],
        pictures: [
          pic(
            "reflect/06-reflection-insights.webp",
            "Two phones: a 24-hour check-in on a purchase, and a ranked list of spending triggers led by stress",
            "The 24-hour check-in, and the triggers it reveals.",
            2048,
            1152,
          ),
          pic(
            "reflect/05-money-personality.webp",
            "A money personality screen that reads You are a Reward Buyer, with three traits",
            "A money personality drawn from your patterns.",
            2048,
            1152,
          ),
        ],
      },
      {
        heading: "Made to feel nothing like a bank",
        text: [
          "The look is aimed at Gen Z. The app is meant for students on a budget, young professionals, impulsive spenders and families who want to understand money better.",
        ],
        pictures: [
          pic(
            "reflect/01-onboarding.webp",
            "Onboarding screen with a cat sitting on cash and the line small steps today, stronger you tomorrow",
            "Onboarding starts with a cat and some cash.",
            1500,
            1125,
          ),
          pic(
            "reflect/04-journal.webp",
            "A journal entry screen asking why did you buy this, with five mood options",
            "The journal asks why, then how you feel now.",
            2048,
            1152,
          ),
        ],
      },
    ],
    live: {
      heading: "Tag your last purchase",
      text: "Think of the last thing you bought. There is no right or wrong answer.",
    },
    liveAfter: 0,
  },
  {
    slug: "cridget",
    title: "Cridget",
    category: "Product design",
    role: "Product designer, in a team of five",
    year: "2024",
    research: "A survey on fidgeting, talks with an NGO, empathy maps",
    made: "Patterns, kit, pouch and a stitched prototype",
    line: "A pocket cross-stitch kit that turns fidgeting into slow breathing.",
    field: "#f6f1eb",
    ink: "#241713",
    accent: "#3f9a2f",
    mark: { src: "/marks/cridget.webp", w: 900, h: 832 },
    hero: pic(
      "cridget/hero.webp",
      "Illustration of a brown satchel with cross-stitched bear, star and egg charms hanging from it",
      undefined,
      2000,
      1125,
    ),
    lens: "/lens/cridget.webp",
    story: [
      {
        heading: "Restless hands need a better job",
        text: [
          "Scrolling makes overstimulation worse, and many calming tools are too noisy or awkward for a classroom or a commute. Cridget is for people with ADHD, autism or anxiety who need to fidget and want something tactile, discreet and grown-up.",
        ],
        pairs: [
          { from: "People fidget with whatever is near", to: "The whole kit fits in a pouch, so it can be the thing that is near." },
          { from: "Fidget toys distract, then wear off", to: "Counted stitches are paired with box breathing, and leave something finished behind." },
          { from: "Calming tools feel childish or clinical", to: "A real craft, with gender-neutral motifs." },
        ],
        pictures: [
          pic(
            "cridget/kit.webp",
            "A green dinosaur stitched on white cloth, with green, yellow and black thread, scissors, a needle and a woven pouch",
            "The finished kit: cloth, thread, needle, scissors and a pouch.",
            800,
            800,
          ),
          pic(
            "cridget/first-stitch.webp",
            "Hands trimming a thread on a small brown bear stitched onto white cloth",
            "Finishing the first bear by hand.",
            640,
            640,
          ),
        ],
      },
      {
        heading: "Off the screen, into the hand",
        text: [
          "We sketched storybooks, wearable fidgets and an app. Our jury pushed us towards something physical, so we scored three ideas out of five and the cross-stitch kit came out ahead.",
        ],
        scores: {
          by: ["Desirable", "Feasible", "Viable"],
          rows: [
            { idea: "Portable cross-stitch kit", marks: [5, 5, 4], chosen: true },
            { idea: "Acupuncture jewellery", marks: [4, 3, 4] },
            { idea: "Interactive storybook", marks: [2, 5, 3] },
          ],
        },
        pictures: [
          pic(
            "cridget/shortlist.webp",
            "Ink sketches of a folding book, a sticker scene and a pop-up book",
            "Storybook ideas we left behind.",
            800,
            450,
          ),
          pic(
            "cridget/concepts.webp",
            "Brown line sketches of a blind box, pouch, stitch grid, scissors, thread, phone charm, bag pins and keychain",
            "The kit, and the things you could stitch with it.",
            800,
            565,
          ),
        ],
      },
      {
        heading: "One cross at a time",
        text: [
          "Box breathing is four counts in, hold, out, hold. Counted stitching already has that rhythm, so each cross takes a beat, and what is left at the end is visible proof of having calmed down.",
        ],
        pictures: [
          pic(
            "cridget/storyboard.webp",
            "Storyboard of a stressed man in a meeting who takes out his kit, stitches while breathing in, holding and breathing out, and ends up calm",
            "Overwhelmed in a meeting, he takes out the kit and stitches until he feels calm.",
            1965,
            1190,
          ),
        ],
      },
      {
        heading: "Patterns for anyone",
        text: [
          "We kept the motifs gender-neutral and easy to follow, with an arrow where each colour starts. Blind-box sets give people something to collect, and matching pairs can be stitched by two.",
        ],
        pictures: [
          ["egg", "Spotted egg"],
          ["bear", "Bear"],
          ["star", "Star"],
          ["chick", "Chick"],
          ["sweet", "Wrapped sweet"],
          ["cats", "Pair of cats, one black and one white,"],
        ].map(([name, what]) =>
          pic(`cridget/pattern-${name}.webp`, `${what} drawn as a cross-stitch pattern on a grid`, undefined, 640, 640),
        ),
      },
      {
        heading: "Small enough to carry",
        text: [
          "Everything goes in one zipped pouch, with no charging, no Wi-Fi and nothing noisy. It is quiet enough for a classroom, a commute or a desk.",
        ],
        pictures: [
          pic(
            "cridget/kit-drawing.webp",
            "Drawing of a stitched caterpillar, four skeins of thread, scissors, a needle and a yellow pouch",
            "What goes in the kit.",
            800,
            565,
          ),
          pic(
            "cridget/pouches.webp",
            "Two hands holding pouches, one flat and red, one boxy and blue",
            "Two pouch ideas.",
            800,
            565,
          ),
        ],
      },
      {
        heading: "What we made",
        text: [
          "We stitched the patterns ourselves and presented the working kit: a dinosaur, a bear, keychains and the pouch.",
          "We also planned how an NGO could use it in therapy sessions, with blunt needles, reusable kits and simple notes for facilitators.",
          "The lesson was that design does not have to be complex to help. Small, repeated actions can make real calm.",
        ],
        pictures: [
          pic(
            "cridget/kit-table.webp",
            "A table with the stitched bear, dinosaur pieces, a keychain, green thread and fabric pouches",
            "The finished pieces, on the day we presented them.",
            600,
            800,
          ),
        ],
      },
    ],
    live: {
      heading: "Stitch one yourself",
      text: "Drag across the cloth, or let box breathing set the pace: one cross a second.",
    },
    liveAfter: 2,
  },
  {
    slug: "mesut",
    title: "Mesüt",
    category: "Character design",
    role: "Character designer",
    year: "2023",
    research: "Pose, hat, cloak and staff studies",
    made: "Sketches, palette and final character",
    line: "A mage with a hidden face who wanders between dying worlds.",
    field: "#b85614",
    ink: "#ffffff",
    accent: "#ffffff",
    mark: { src: "/marks/mesut.svg", w: 750, h: 850 },
    hero: pic(
      "mesut/mesut-cutout.webp",
      "Mesüt, a tall mage in a pointed hood and torn pale cloak, holding a wooden staff with a small bell",
      undefined,
      724,
      1024,
    ),
    lens: "/lens/mesut.webp",
    story: [
      {
        heading: "Last of the Keepers",
        text: [
          "Mesüt belonged to the Keepers of the Veil, mages who held the balance between connected worlds. When the barriers fell and civilisations vanished, he survived by crossing into the void between realms.",
          "Now he travels alone, carrying fragments of forbidden knowledge and searching for the force that is consuming reality. Some realms worship him as a prophet. Others fear him as a sign of ruin.",
        ],
        pictures: [
          pic(
            "mesut/04-environment.jpg",
            "Mesüt standing small in an orange desert below a ruined stone archway",
            "Mesüt in one of the dying worlds.",
            682,
            1024,
          ),
        ],
      },
      {
        heading: "A backstory without a face",
        text: [
          "The brief I set was to tell his history without a visible face or heavy detail, so the silhouette does the talking.",
        ],
        pairs: [
          { from: "Mystery and caution", to: "A triangular hood, with nothing visible inside it." },
          { from: "Long journeys", to: "A flowing cloak, torn along the edge." },
          { from: "Loneliness", to: "A thin, fragile frame under all that cloth." },
          { from: "Older magic", to: "A wooden staff, with a bell for guidance and ritual." },
        ],
        pictures: [
          pic(
            "mesut/02-design-process-web.jpg",
            "A red pen sketch of the mage with handwritten notes, beside three pages of pencil studies",
            "From the first rough sketch to pose studies.",
          ),
        ],
      },
      {
        heading: "Colours of a dead desert",
        text: [
          "The neutrals come from a world with nothing left growing in it. The white of the cloak stands for fading purity and a history nobody remembers.",
        ],
        pictures: [
          pic(
            "mesut/03-colour-palette.jpg",
            "Palette of white, greys, browns and golds next to details of the hood and staff",
            "Eight colours, taken into the cloak and staff.",
          ),
        ],
      },
    ],
    live: {
      heading: "Ring the bell",
      text: "The bell on the Zenith Staff is said to ring whenever a world nears collapse.",
    },
    liveAfter: 1,
  },
  {
    slug: "ergoflow-station",
    title: "Ergoflow Station",
    category: "Product design",
    role: "Product designer, 3D modelling",
    year: "2025",
    research: "Survey, five interviews, empathy mapping, competitor review",
    made: "Concept sketches and a 3D model",
    line: "A drafting table with height, tilt, storage and light built in.",
    field: "#141414",
    ink: "#f4efe8",
    accent: "#e79a45",
    mark: { src: "/marks/ergoflow-station.svg", w: 824, h: 1040 },
    hero: pic(
      "ergoflow-station/01-hero-render.jpg",
      "3D render of the Ergoflow Station, a wooden drafting desk with shelves, a drawer and a lamp",
    ),
    lens: "/lens/ergoflow-station.webp",
    story: [
      {
        heading: "Desks that fight the work",
        text: [
          "Designers, architects and artists spend long sessions at drafting tables that wobble, don’t adjust and have nowhere to put things. In interviews, many described neck, back and shoulder strain.",
          "So the question became: how might we design a workspace that reduces strain, organises tools and adapts to the way designers work? In my survey, 84% wanted more from their table than it gave them.",
        ],
        pairs: [
          { from: "61% were unhappy with their storage", to: "Shelves, a drawer and supply trays you can move." },
          { from: "72% needed to change the angle", to: "A drafting surface that tilts from flat to 45°." },
          { from: "Only 23% were happy with stability and storage", to: "Levelling feet, so it stands steady on uneven floors." },
          { from: "Necks, backs and shoulders hurt", to: "Adjustable height, so the table meets your posture." },
        ],
      },
      {
        heading: "Everything within reach",
        text: [
          "Version two of the sketch sets the layout: shelves behind, drawer below, drafting surface in front, and a lamp above for true colour and less eye strain. Cable management keeps the back tidy.",
        ],
        video: {
          src: "/projects/ergoflow-station/03-demo.mp4",
          poster: "/projects/ergoflow-station/01-hero-render.jpg",
          label: "The 3D model of the Ergoflow Station in motion, in plain grey",
          caption: "The model in motion, before materials.",
        },
        pictures: [
          pic(
            "ergoflow-station/02-solution-slide.jpg",
            "Presentation slide pairing an annotated ink sketch of the table with the final 3D render",
            "The annotated sketch beside the final model.",
          ),
        ],
      },
      {
        heading: "Who it is for",
        text: [
          "Freelance designers, design students and people working from home. Against generic drafting desks it offers storage planned around a designer’s workflow, pen trays and modular accessories, at a price between budget and luxury.",
        ],
      },
    ],
    live: {
      heading: "Set the table",
      text: "Tilt the board on the 3D model to find your own drafting angle.",
    },
    liveAfter: 1,
  },
];

export function getProject(slug?: string) {
  return projects.find((p) => p.slug === slug);
}

/** Nothing follows the last project: graphic design comes after it. */
export function getNextProject(slug: ProjectSlug): Project | undefined {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[i + 1];
}

export const about = {
  statement:
    "I care about how things look, feel and work, from the overall structure down to the small details that often go unnoticed.",
  bio: [
    "I’m a Bachelor of Design student at Delhi Technological University, graduating in 2027. I’ve worked on a student marketplace at Requesto and on branding at Krafthaus.",
    "I believe good design should feel effortless, intentional and human, while still having a personality of its own.",
    "Alongside my studies I’m always trying new mediums and building things that challenge me, teach me something or simply make me curious.",
  ],
  history: [
    {
      when: "2023 to 2027",
      what: "Bachelor of Design",
      where: "Delhi Technological University",
      note: "Studying in Rohini, Delhi.",
    },
    {
      when: "Oct to Dec 2024",
      what: "UI/UX designer",
      where: "Requesto",
      note: "Wireframes, prototypes and a design system for a student marketplace, built with its developers.",
    },
    {
      when: "June to Aug 2024",
      what: "Graphic and brand design intern",
      where: "Krafthaus Design Studio",
      note: "Branding, social media and campaign layouts alongside the senior designers.",
    },
  ],
  tools: [
    "Figma",
    "Photoshop",
    "Illustrator",
    "InDesign",
    "After Effects",
    "Blender",
    "Autodesk Fusion",
  ],
};

const print = (name: string, alt: string, w: number, h: number): Picture => ({
  src: `/graphic/${name}.webp`,
  alt,
  w,
  h,
});

/** The résumé page. Keep it in step with public/resume.pdf. */
export const resume = {
  education: [
    { what: "Bachelor of Design (B.Des)", where: "Delhi Technological University, Rohini, Delhi", when: "2023 to 2027", did: [] },
    { what: "School", where: "Air Force Bal Bharati School, Lodi Road, Delhi", when: "Graduated 2023", did: [] },
  ],
  experience: [
    {
      what: "UI/UX designer",
      where: "Requesto, Rohini, Delhi",
      when: "Oct to Dec 2024",
      did: [
        "Designed user-centred mobile and web interfaces using Figma.",
        "Developed wireframes, prototypes and design systems for a student marketplace platform.",
        "Improved usability through structured layouts, consistent components and clean visual hierarchy.",
        "Collaborated with developers to ensure smooth design implementation.",
      ],
    },
    {
      what: "Graphic and brand design intern",
      where: "Krafthaus Design Studio, Delhi",
      when: "June to Aug 2024",
      did: [
        "Assisted in branding projects, social media creatives and visual identity development.",
        "Created marketing assets and digital designs aligned with client goals.",
        "Collaborated with senior designers to deliver polished, client-ready design work.",
        "Supported ideation, typography exploration and layout design for campaigns.",
      ],
    },
  ],
  skills: [
    { name: "Software", list: "Figma, Photoshop, Illustrator, InDesign, After Effects, Blender, Autodesk Fusion" },
    { name: "Interface", list: "UI/UX design, interaction design, wireframing, prototyping, user research, usability testing, design systems" },
    { name: "Visual and 3D", list: "Visual design, typography, branding, layout, motion graphics, 3D modelling, product visualisation, concept rendering" },
    { name: "Languages", list: "English, Hindi" },
    { name: "Interests", list: "Product design innovation, sneaker and footwear aesthetics, visual identity systems, typography exploration, digital experience design, design research, creative technology, contemporary sports culture" },
  ],
};

/** The Graphic design page, part of Work. Each picture also has an 800px copy ending in -800.webp. */
export const graphic = {
  title: "Graphic design",
  to: "/projects/graphic-design/",
  lens: "/lens/graphic-design.webp",
  line: "Posters, album art and a label for a bottle of wine.",
  axar: {
    title: "Axar Patel",
    field: "#c4203f",
    ink: "#ffffff",
    text: "A torn-edge cut-out on a postage stamp, with his bowling figures set around him in condensed type.",
    picture: print("axar", "Cricket poster shaped like a postage stamp: Axar Patel in black and white, fist raised, on navy, surrounded by his bowling figures", 1600, 2300),
  },
  rahul: {
    title: "KL Rahul",
    field: "#292522",
    ink: "#e8e0cf",
    text: "Half the portrait dissolves as if behind ribbed glass. One red bar carries the score, 77 not out.",
    picture: print("kl-rahul", "Cricket poster titled Crisis Man: KL Rahul in profile with a finger to his lips and his bat raised, a red bar reading 77 not out across his eyes", 1600, 2420),
  },
  overthinking: {
    title: "Overthinking",
    field: "#2c4649",
    ink: "#e4e4e0",
    text: "The word can’t sit still, so the letters don’t either. A poster about the anxiety we don’t talk about.",
    picture: print("overthinking", "Poster with the word Overthinking in large warped pale letters over crumpled teal paper, with a scribbled speech bubble and a barcode", 1600, 1518),
  },
  rayRiley: {
    title: "For the Ride Home",
    field: "#000000",
    ink: "#f1f1f1",
    text: "Ray Riley’s track list, set in two columns around the hole of the disc, with one song picked out in the pink of the title.",
    picture: print("ray-riley", "A blue and pink CD in a clear plastic case, printed with the title For the Ride Home by Ray Riley and its ten tracks", 1600, 1600),
  },
  zara: {
    title: "Zara",
    field: "#dedede",
    ink: "#19191c",
    text: "One jacquard jacket, one full figure and three crops. The rules and the type take their blue from the jacket.",
    picture: print("zara", "Fashion poster for a Zara jacquard padded jacket: one full-length figure on the right and three cropped views down the left", 1600, 1996),
  },
  rasa: {
    title: "Rasa",
    field: "#2d3026",
    ink: "#e3d3bd",
    text: [
      "Packaging for a Sulu Vineyard zinfandel from Nashik, made for a typography assignment.",
      "The label borrows its view from Hiroshi Yoshida, the Japanese printmaker who drew India in woodblock. His arch frames the lettering, and a sun hangs over the name.",
    ],
    picture: print("rasa-label", "Wine label with a rounded base: a woodblock view of a lake palace through an arch, lettered Rasa, 2022, Zinfandel, Nashik, India", 1800, 2826),
    pictures: [
      { ...print("rasa-bottle-1", "The label on a clear bottle standing in striped window light", 1400, 1400), caption: "On the bottle" },
      { ...print("rasa-bottle-2", "The labelled bottle on a round white plinth", 1400, 1400), caption: "On a plinth" },
      { ...print("rasa-moodboard", "Moodboard of Hiroshi Yoshida’s prints, sketches and portraits with lettering samples", 1600, 2262), caption: "Yoshida moodboard" },
    ],
  },
};

/** Everything listed under Work on the home page, graphic design last. */
export const works = [
  ...projects.map((p) => ({ title: p.title, to: `/projects/${p.slug}/`, lens: p.lens })),
  { title: graphic.title, to: graphic.to, lens: graphic.lens },
];

/** Title, description and share image for every page, used by the prerenderer. */
export function pageMeta(path: string) {
  const slug = path.match(/^\/projects\/([^/]+)/)?.[1];
  const project = getProject(slug);
  if (project)
    return {
      title: `${project.title}, ${project.category.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())} by ${siteConfig.name}`,
      description: project.line,
      image: `/og/${project.slug}.jpg`,
    };
  if (path.startsWith("/about"))
    return {
      title: `About ${siteConfig.name}`,
      description:
        "Armaghan Hasan is a designer and Bachelor of Design student at Delhi Technological University.",
      image: "/og/home.jpg",
    };
  if (path.startsWith("/resume"))
    return {
      title: `Résumé of ${siteConfig.name}`,
      description: "Education, experience and skills of Armaghan Hasan, a designer and B.Des student in Delhi.",
      image: "/og/home.jpg",
    };
  if (path.startsWith("/projects/graphic-design"))
    return {
      title: `Graphic design by ${siteConfig.name}`,
      description: graphic.line,
      image: "/og/graphic-design.jpg",
    };
  return {
    title: `${siteConfig.name}, designer in Delhi`,
    description: siteConfig.intro,
    image: "/og/home.jpg",
  };
}
